import { NextRequest } from "next/server";
import { unlink } from "fs/promises";
import { join } from "path";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// DELETE /api/media/[id] - Delete media
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const media = await prisma.media.findUnique({
      where: { id },
    });

    if (!media) {
      return notFoundResponse("Media not found");
    }

    // Delete file from filesystem
    try {
      const filePath = join(process.cwd(), "public", media.url);
      await unlink(filePath);
    } catch {
      // File might not exist, continue with database deletion
      console.warn("Could not delete file:", media.url);
    }

    // Delete from database
    await prisma.media.delete({
      where: { id },
    });

    return successResponse({ message: "Media deleted successfully" });
  } catch (error) {
    console.error("Delete media error:", error);
    return serverErrorResponse();
  }
}
