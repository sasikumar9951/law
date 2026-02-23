import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

/**
 * GET /api/meetings/details?link=<meetingLink>
 * Fetches meeting details by meeting link for client-side enforcement of meeting type restrictions
 * This endpoint allows clients to determine what UI controls to show based on the meeting type
 */
export const GET = async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const meetingLink = searchParams.get("link");

    if (!meetingLink) {
      return NextResponse.json(
        { success: false, message: "Meeting link is required" },
        { status: 400 }
      );
    }

    // Find the meeting by link
    const meeting = await prisma.caseMeeting.findFirst({
      where: {
        linkOrNumber: meetingLink,
      },
      select: {
        id: true,
        meetingName: true,
        startTime: true,
        endTime: true,
        duration: true,
        case: {
          select: {
            id: true,
            customerName: true,
          },
        },
      },
    });

    if (!meeting) {
      return NextResponse.json(
        { success: false, message: "Meeting not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          id: meeting.id,
          meetingName: meeting.meetingName,
          startTime: meeting.startTime,
          endTime: meeting.endTime,
          duration: meeting.duration,
          caseId: meeting.case.id,
          customerName: meeting.case.customerName,
        },
        message: "Meeting details retrieved successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching meeting details:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch meeting details" },
      { status: 500 }
    );
  }
};
