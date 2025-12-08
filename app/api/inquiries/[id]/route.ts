import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/inquiries/[id] - Get a single inquiry
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const inquiry = await prisma.inquiry.findUnique({
      where: { id },
    });

    if (!inquiry) {
      return notFoundResponse("Inquiry not found");
    }

    // Mark as read if it's new
    if (inquiry.status === "NEW") {
      await prisma.inquiry.update({
        where: { id },
        data: { status: "READ" },
      });
    }

    return successResponse({
      id: inquiry.id,
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      message: inquiry.message,
      status: inquiry.status.toLowerCase(),
      created_at: inquiry.createdAt.toISOString(),
      updated_at: inquiry.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Get inquiry error:", error);
    return serverErrorResponse();
  }
}

// PATCH /api/inquiries/[id] - Update inquiry status
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    const validStatuses = ["NEW", "READ", "REPLIED", "ARCHIVED"];
    if (!status || !validStatuses.includes(status.toUpperCase())) {
      return errorResponse(
        "Invalid status. Must be one of: new, read, replied, archived"
      );
    }

    const existingInquiry = await prisma.inquiry.findUnique({
      where: { id },
    });

    if (!existingInquiry) {
      return notFoundResponse("Inquiry not found");
    }

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status: status.toUpperCase() },
    });

    return successResponse({
      id: inquiry.id,
      status: inquiry.status.toLowerCase(),
      updated_at: inquiry.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("Update inquiry error:", error);
    return serverErrorResponse();
  }
}

// DELETE /api/inquiries/[id] - Delete an inquiry
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const existingInquiry = await prisma.inquiry.findUnique({
      where: { id },
    });

    if (!existingInquiry) {
      return notFoundResponse("Inquiry not found");
    }

    await prisma.inquiry.delete({
      where: { id },
    });

    return successResponse({ message: "Inquiry deleted successfully" });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    return serverErrorResponse();
  }
}
