import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { put } from "@vercel/blob";

// POST /api/upload - Upload a file (Vercel Blob)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const folder = (formData.get("folder") as string) || "misc";

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // 🛡️ SECURITY: Validate folder name to prevent path traversal
    // Only allow alphanumeric characters, underscores, and hyphens
    const folderRegex = /^[a-zA-Z0-9_-]+$/;
    if (!folderRegex.test(folder)) {
      return NextResponse.json({ error: "Invalid folder name" }, { status: 400 });
    }

    // 🛡️ SECURITY: Strict file extension and MIME type validation
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
    const allowedMimeTypes: Record<string, string[]> = {
      'jpg': ['image/jpeg', 'image/jpg'],
      'jpeg': ['image/jpeg', 'image/jpg'],
      'png': ['image/png'],
      'webp': ['image/webp'],
      'gif': ['image/gif'],
    };

    const ext = file.name.split(".").pop()?.toLowerCase();

    if (!ext || !allowedExtensions.includes(ext)) {
      return NextResponse.json({ error: "Invalid file extension. Allowed: jpg, jpeg, png, webp, gif" }, { status: 400 });
    }

    const validMimes = allowedMimeTypes[ext];
    if (!validMimes || !validMimes.includes(file.type)) {
      return NextResponse.json({ error: "File type does not match extension" }, { status: 400 });
    }

    // Create unique filename
    const filename = `${crypto.randomUUID()}.${ext}`;
    
    // Path structure: uploads/{folder}/{filename}
    // Note: Vercel Blob creates folders implicitly via the path
    const blob = await put(`uploads/${folder}/${filename}`, file, {
      access: 'public',
      token: process.env.BLOB_READ_WRITE_TOKEN, // Ensure this env var is set
    });

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
