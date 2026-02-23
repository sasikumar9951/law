import {
  CreateMeetingOptions,
  DailyCoCreateMeetingRequest,
  DailyCoMeetingResponse,
} from "@/types/api/meetings";

const DAILY_CO_API_KEY = process.env.MEETING_API_KEY;
const DAILY_CO_BASE_URL = "https://api.daily.co/v1";

export const createMeeting = async (
  options: CreateMeetingOptions,
): Promise<string> => {
  try {
    const {
      startTime,
      endTime,
      duration,
      timezone = "Asia/Kolkata",
      meetingName,
      meetingType = "both",
    } = options;

    const startDate = new Date(startTime);
    const endDate = new Date(endTime);
    const actualEndDate = new Date(startDate.getTime() + duration * 60 * 1000);
    const finalEndDate = actualEndDate < endDate ? actualEndDate : endDate;

    const notBeforeTime = Math.floor(startDate.getTime() / 1000);
    const expirationTime = Math.floor(finalEndDate.getTime() / 1000);
    const ejectAfterElapsedSeconds = duration * 60;

    // Determine video capability based on meeting type
    const isAudioOnly = meetingType?.toLowerCase() === "audio";
    const startVideoOff = isAudioOnly ? true : false;

    console.log("Meeting Service Debug:", {
      receivedMeetingType: meetingType,
      meetingTypeLC: meetingType?.toLowerCase(),
      isAudioOnly,
      startVideoOff,
    });

    const meetingRequest: DailyCoCreateMeetingRequest = {
      name: meetingName || `Meeting-${Date.now()}`,
      privacy: "public",
      properties: {
        start_video_off: startVideoOff,
        start_audio_off: false,
        nbf: notBeforeTime,
        exp: expirationTime,
        eject_after_elapsed: ejectAfterElapsedSeconds,
      },
    };

    

    console.log("Daily.co API Request:", {
      url: `${DAILY_CO_BASE_URL}/rooms`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DAILY_CO_API_KEY?.substring(0, 10)}...`,
      },
      body: meetingRequest,
      meetingType,
      isAudioOnly,
      startVideoOff,
    });

    const response = await fetch(`${DAILY_CO_BASE_URL}/rooms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DAILY_CO_API_KEY}`,
      },
      body: JSON.stringify(meetingRequest),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Daily.co API Error Response:", {
        status: response.status,
        statusText: response.statusText,
        errorData,
      });
      throw new Error(
        `Meeting service error: ${errorData.error || response.statusText}`,
      );
    }

    const meetingData: DailyCoMeetingResponse = await response.json();
    return meetingData.url;
  } catch (error) {
    console.error("Error creating meeting:", error);
    throw new Error(
      `Failed to create meeting: ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    );
  }
};

/**
 * Validates meeting options and returns sanitized data
 */
export const validateMeetingOptions = (
  options: CreateMeetingOptions,
): CreateMeetingOptions => {
  const {
    startTime,
    endTime,
    duration,
    timezone = "Asia/Kolkata",
    meetingName,
    meetingType = "both",
  } = options;

  if (!startTime || !endTime || !duration) {
    throw new Error("Start time, end time, and duration are required");
  }

  if (duration <= 0) {
    throw new Error("Duration must be greater than 0");
  }

  if (!["audio", "video", "both"].includes(meetingType)) {
    throw new Error('Meeting type must be "audio", "video", or "both"');
  }

  const startDate = new Date(startTime);
  const endDate = new Date(endTime);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    throw new Error("Invalid date format");
  }

  if (startDate >= endDate) {
    throw new Error("Start time must be before end time");
  }

  return {
    startTime,
    endTime,
    duration,
    timezone,
    meetingName,
    meetingType,
  };
};
