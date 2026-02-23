import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type {
  AppendLawyerRemarkRequest,
  AppendLawyerRemarkResponse,
} from "@/types/api/lawyers";

/* =========================
   ADD LAWYER REMARK
========================= */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    // ✅ Next.js 15 — await params
    const { id } = await context.params;

    const body: AppendLawyerRemarkRequest = await request.json();

    // Validate input
    if (!body.remark || !body.remark.trim()) {
      return NextResponse.json(
        { error: "Remark is required" },
        { status: 400 },
      );
    }

    // Check if lawyer exists
    const existing = await prisma.lawyer.findUnique({
      where: { id },
      select: { remarks: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Lawyer not found" }, { status: 404 });
    }

    // Append new remark safely
    const updated = await prisma.lawyer.update({
      where: { id },
      data: {
        remarks: [...(existing.remarks ?? []), body.remark.trim()],
      },
      select: { remarks: true },
    });

    const response: AppendLawyerRemarkResponse = {
      remarks: updated.remarks ?? [],
      message: "Remark added",
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("Error adding remark:", error);

    return NextResponse.json(
      { error: "Failed to add remark" },
      { status: 500 },
    );
  }
}
