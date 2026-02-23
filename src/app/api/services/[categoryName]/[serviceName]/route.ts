import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mapServiceResponse } from "@/lib/service-mappers";
import type { ApiService } from "@/types/api/services";

/*
  Proper discriminated union response type
*/
type ServiceRouteResponse =
  | { success: true; data: ApiService }
  | { success: false; message: string };

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ categoryName: string; serviceName: string }> },
): Promise<NextResponse<ServiceRouteResponse>> {
  try {
    const { categoryName, serviceName } = await context.params;

    if (!categoryName || !serviceName) {
      return NextResponse.json(
        {
          success: false,
          message: "Category name and service name are required",
        },
        { status: 400 },
      );
    }

    const service = await prisma.service.findFirst({
      where: {
        slug: serviceName,
        category: {
          slug: categoryName,
        },
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        isActive: true,
        contentJson: true,
        categoryName: true,
        formId: true,
        createdAt: true,
        updatedAt: true,
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        form: {
          select: {
            id: true,
            name: true,
            description: true,
            schemaJson: true,
          },
        },
        faqs: {
          select: {
            id: true,
            serviceId: true,
            question: true,
            answer: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        price: {
          select: {
            id: true,
            serviceId: true,
            name: true,
            price: true,
          },
        },
      },
    });

    if (!service) {
      return NextResponse.json(
        {
          success: false,
          message: "Service not found",
        },
        { status: 404 },
      );
    }

    // Fetch testimonials safely
    const tItems = await (prisma as any).serviceTestimonial.findMany({
      where: { serviceId: service.id },
      orderBy: { order: "asc" },
    });

    const tMapped = tItems.map((t: any) => ({
      id: t.id,
      serviceId: t.serviceId,
      author: t.author || null,
      role: t.role || null,
      text: t.text,
      rating: t.rating || null,
      isFeatured: t.isFeatured,
      order: t.order || null,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }));

    return NextResponse.json({
      success: true,
      data: {
        ...mapServiceResponse(service),
        testimonials: tMapped,
      },
    });
  } catch (err) {
    console.error("Service route error:", err);

    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
