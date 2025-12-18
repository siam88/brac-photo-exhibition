import { NextResponse } from "next/server";
import { readdir } from "fs/promises";
import { join } from "path";

export async function GET() {
  try {
    const uploadsDir = join(process.cwd(), "public", "uploads");
    const thumbnailsDir = join(uploadsDir, "thumbnails");
    const videosDir = join(uploadsDir, "videos");

    // Read files from both directories
    const thumbnailFiles = await readdir(thumbnailsDir).catch(() => []);
    const videoFiles = await readdir(videosDir).catch(() => []);

    // Create a map of available files
    const thumbMap = new Map();
    const videoMap = new Map();

    // Map thumbnails by serial number
    thumbnailFiles.forEach((file) => {
      const match = file.match(/^(\d+)\./);
      if (match) {
        thumbMap.set(parseInt(match[1]), `/uploads/thumbnails/${file}`);
      }
    });

    // Map videos by serial number
    videoFiles.forEach((file) => {
      const match = file.match(/^(\d+)\./);
      if (match) {
        videoMap.set(parseInt(match[1]), `/uploads/videos/${file}`);
      }
    });

    const exhibitions = [
      {
        id: 1,
        title: "Shalla Phrase 1",
        thumb: thumbMap.get(1) || "",
        link: videoMap.get(1) || "",
      },
      {
        id: 2,
        title: "Shalla Phrase 2",
        thumb: thumbMap.get(2) || "",
        link: videoMap.get(2) || "",
      },
      {
        id: 3,
        title: "Rowmari",
        thumb: thumbMap.get(3) || "",
        link: videoMap.get(3) || "",
      },
      {
        id: 4,
        title: "Jamalpur",
        thumb: thumbMap.get(4) || "",
        link: videoMap.get(4) || "",
      },
      {
        id: 5,
        title: "Shalla Phrase 3",
        thumb: thumbMap.get(5) || "",
        link: videoMap.get(5) || "",
      },
      {
        id: 6,
        title: "Manikganj 1",
        thumb: thumbMap.get(6) || "",
        link: videoMap.get(6) || "",
      },
      {
        id: 7,
        title: "Manikganj 2",
        thumb: thumbMap.get(7) || "",
        link: videoMap.get(7) || "",
      },
      {
        id: 8,
        title: "Manikganj 3",
        thumb: thumbMap.get(8) || "",
        link: videoMap.get(8) || "",
      },
    ];

    return NextResponse.json(exhibitions, { status: 200 });
  } catch (error) {
    console.error("Error fetching exhibitions:", error);
    return NextResponse.json(
      { error: "Failed to fetch exhibitions" },
      { status: 500 }
    );
  }
}
