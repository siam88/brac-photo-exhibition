import { NextResponse } from "next/server";
import { writeFile, mkdir, readdir, unlink } from "fs/promises";
import { join } from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const number = formData.get("number") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!number) {
      return NextResponse.json(
        { error: "No number provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), "public", "uploads", "thumbnails");
    await mkdir(uploadsDir, { recursive: true });

    // Get existing files to find and delete the old file at this serial number
    const existingFiles = await readdir(uploadsDir);
    const targetNumber = parseInt(number);

    // Find and delete existing file with the same serial number
    for (const file of existingFiles) {
      const match = file.match(/^(\d+)\./);
      if (match && parseInt(match[1]) === targetNumber) {
        const oldFilePath = join(uploadsDir, file);
        await unlink(oldFilePath);
        break;
      }
    }

    // Save the new file with the target number
    const fileExtension = file.name.split(".").pop() || "bin";
    const filename = `${number}.${fileExtension}`;
    const filepath = join(uploadsDir, filename);
    await writeFile(filepath, buffer);

    return NextResponse.json(
      {
        message: "Image uploaded successfully",
        filename,
        url: `/uploads/thumbnails/${filename}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
