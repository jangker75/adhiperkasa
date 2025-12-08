import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { prisma } from "@/lib/db";
import {
  authenticateRequest,
  successResponse,
  errorResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/auth/utils";

// GET /api/media - List all media
export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (type) {
      where.type = type.toUpperCase();
    }

    const media = await prisma.media.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const formattedMedia = media.map((m: typeof media[number]) => ({
      id: m.id,
      filename: m.filename,
      url: m.url,
      type: m.type.toLowerCase(),
      size: m.size,
      mime_type: m.mimeType,
      alt: m.alt,
      created_at: m.createdAt.toISOString(),
    }));

    return successResponse(formattedMedia);
  } catch (error) {
    console.error("Get media error:", error);
    return serverErrorResponse();
  }
}

// POST /api/media - Upload media
export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return unauthorizedResponse();
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const alt = formData.get("alt") as string;

    if (!file) {
      return errorResponse("No file provided");
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type)) {
      return errorResponse("File type not allowed");
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return errorResponse("File size exceeds 10MB limit");
    }

    // Generate unique filename
    const timestamp = Date.now();
    const extension = file.name.split(".").pop();
    const filename = `${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`;

    // Determine file type
    let fileType: "IMAGE" | "VIDEO" | "DOCUMENT" = "IMAGE";
    if (file.type.startsWith("video/")) {
      fileType = "VIDEO";
    } else if (file.type === "application/pdf") {
      fileType = "DOCUMENT";
    }

    // Create uploads directory if it doesn't exist
    // Use /app/public/uploads for Docker compatibility (production)
    // In development, fallback to process.cwd()
    const uploadsDir = process.env.NODE_ENV === "production" 
      ? "/app/public/uploads"
      : join(process.cwd(), "public", "uploads");
    
    await mkdir(uploadsDir, { recursive: true });

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filePath = join(uploadsDir, filename);
    await writeFile(filePath, buffer);

    // Save to database
    const media = await prisma.media.create({
      data: {
        filename: file.name,
        url: `/uploads/${filename}`,
        type: fileType,
        size: file.size,
        mimeType: file.type,
        alt,
      },
    });

    return successResponse({
      id: media.id,
      filename: media.filename,
      url: media.url,
      type: media.type.toLowerCase(),
      size: media.size,
      mime_type: media.mimeType,
      alt: media.alt,
      created_at: media.createdAt.toISOString(),
    });
  } catch (error) {
    console.error("Upload media error:", error);
    return serverErrorResponse();
  }
}
