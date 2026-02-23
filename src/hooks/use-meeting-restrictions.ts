import { useState, useEffect } from "react";

export type MeetingTypeRestriction = "audio" | "video" | "both";

export interface MeetingDetails {
  id: string;
  meetingType: MeetingTypeRestriction;
  meetingName: string;
  startTime: string | null;
  endTime: string | null;
  duration: number | null;
  caseId: string;
  customerName: string;
}

interface UseMeetingRestrictionsOptions {
  meetingLink?: string;
  auto?: boolean;
}

const getDefaultMeetingRestrictionsOptions = (): UseMeetingRestrictionsOptions => ({
  auto: true,
});

/**
 * Custom hook to fetch meeting details and apply UI restrictions based on meetingType
 * @param options Optional settings: `{ meetingLink, auto }`
 */
export const useMeetingRestrictions = (options?: UseMeetingRestrictionsOptions) => {
  const { meetingLink, auto = true } = options ?? getDefaultMeetingRestrictionsOptions();
  const [meetingDetails, setMeetingDetails] = useState<MeetingDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMeetingDetails = async (link: string) => {
    if (!link) {
      setError("Meeting link is required");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Extract link from various formats (URL or just the room name)
      let queryLink = link;
      if (link.includes("daily.co")) {
        queryLink = link.split("daily.co/")[1]?.split("?")[0] || link;
      }

      const response = await fetch(`/api/meetings/details?link=${encodeURIComponent(queryLink)}`);

      if (!response.ok) {
        const err = await response.json().catch(() => null);
        throw new Error((err && err.message) || "Failed to fetch meeting details");
      }

      const data = await response.json();
      setMeetingDetails(data.data || null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
      console.error("Error fetching meeting details:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (auto && meetingLink) {
      fetchMeetingDetails(meetingLink);
    }
  }, [meetingLink, auto]);

  // Helper functions to check restrictions
  const canUseVideo = () => {
    return (
      meetingDetails?.meetingType === "video" ||
      meetingDetails?.meetingType === "both"
    );
  };

  const canUseAudio = () => {
    return (
      meetingDetails?.meetingType === "audio" ||
      meetingDetails?.meetingType === "both"
    );
  };

  const isAudioOnly = () => meetingDetails?.meetingType === "audio";
  const isVideoOnly = () => meetingDetails?.meetingType === "video";

  return {
    meetingDetails,
    isLoading,
    error,
    fetchMeetingDetails,
    // Helper functions
    canUseVideo,
    canUseAudio,
    isAudioOnly,
    isVideoOnly,
  };
};
