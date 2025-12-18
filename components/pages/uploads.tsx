"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type Props = {};

interface Toast {
  id: string;
  message: string;
  type: "success" | "error";
}

interface ThumbnailUpload {
  id: number;
  title: string;
  file: File | null;
  preview: string | null;
  uploading: boolean;
  uploaded: boolean;
  error: string | null;
  progress: number;
  fileName: string | null;
}

interface VideoUpload {
  id: number;
  title: string;
  file: File | null;
  preview: string | null;
  uploading: boolean;
  uploaded: boolean;
  error: string | null;
  progress: number;
  fileName: string | null;
  duration: number | null;
  size: number | null;
}

const UploadsPage = (props: Props) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"thumbnails" | "videos">(
    "thumbnails"
  );
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [thumbnails, setThumbnails] = useState<ThumbnailUpload[]>([
    {
      id: 1,
      title: "1",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 2,
      title: "2",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 3,
      title: "3",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 4,
      title: "4",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 5,
      title: "5",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 6,
      title: "6",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 7,
      title: "7",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
    {
      id: 8,
      title: "8",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
    },
  ]);

  const [videos, setVideos] = useState<VideoUpload[]>([
    {
      id: 1,
      title: "1",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 2,
      title: "2",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 3,
      title: "3",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 4,
      title: "4",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 5,
      title: "5",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 6,
      title: "6",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 7,
      title: "7",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
    {
      id: 8,
      title: "8",
      file: null,
      preview: null,
      uploading: false,
      uploaded: false,
      error: null,
      progress: 0,
      fileName: null,
      duration: null,
      size: null,
    },
  ]);

  // Fetch previously uploaded files from API
  useEffect(() => {
    const fetchExhibitions = async () => {
      try {
        const response = await fetch("/api/info");
        if (!response.ok) throw new Error("Failed to fetch exhibitions");

        const data = await response.json();

        // Update thumbnails with existing URLs
        setThumbnails((prev) =>
          prev.map((thumb) => {
            const exhibition = data.find((e: any) => e.id === thumb.id);
            const fileName = exhibition?.thumb
              ? exhibition.thumb.split("/").pop() || null
              : null;
            const previewUrl = exhibition?.thumb
              ? `${exhibition.thumb}?t=${Date.now()}`
              : null;
            return {
              ...thumb,
              preview: previewUrl,
              fileName: fileName,
              uploaded: !!exhibition?.thumb,
            };
          })
        );

        // Update videos with existing URLs
        setVideos((prev) =>
          prev.map((video) => {
            const exhibition = data.find((e: any) => e.id === video.id);
            const fileName = exhibition?.link
              ? exhibition.link.split("/").pop() || null
              : null;
            const previewUrl = exhibition?.link
              ? `${exhibition.link}?t=${Date.now()}`
              : null;
            return {
              ...video,
              preview: previewUrl,
              fileName: fileName,
              uploaded: !!exhibition?.link,
            };
          })
        );
      } catch (error) {
        console.error("Error fetching exhibitions:", error);
      }
    };

    fetchExhibitions();
  }, []);

  // Toast helper function
  const showToast = (message: string, type: "success" | "error") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  // Thumbnail handlers
  const handleThumbnailFileChange = (id: number, file: File | null) => {
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }
    }

    setThumbnails((prev) =>
      prev.map((thumb) => {
        if (thumb.id === id) {
          const preview = file ? URL.createObjectURL(file) : null;
          const fileName = file ? `${id}.${file.name.split(".").pop()}` : null;
          return {
            ...thumb,
            file,
            preview,
            fileName,
            error: null,
            progress: 0,
            uploaded: false,
          };
        }
        return thumb;
      })
    );
  };

  const handleThumbnailUpload = async (id: number) => {
    const thumbnail = thumbnails.find((t) => t.id === id);
    if (!thumbnail || !thumbnail.file) {
      alert("Please select a file first");
      return;
    }

    setThumbnails((prev) =>
      prev.map((thumb) =>
        thumb.id === id
          ? { ...thumb, uploading: true, error: null, progress: 0 }
          : thumb
      )
    );

    try {
      const formData = new FormData();
      formData.append("file", thumbnail.file);
      formData.append("number", id.toString());

      const xhr = new XMLHttpRequest();

      // Progress tracking
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          setThumbnails((prev) =>
            prev.map((thumb) =>
              thumb.id === id ? { ...thumb, progress } : thumb
            )
          );
        }
      });

      // Handle completion
      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          setThumbnails((prev) =>
            prev.map((thumb) =>
              thumb.id === id
                ? {
                    ...thumb,
                    uploading: false,
                    uploaded: true,
                    file: null,
                    progress: 100,
                  }
                : thumb
            )
          );
          showToast(`Thumbnail #${id} uploaded successfully`, "success");
        } else {
          const errorData = JSON.parse(xhr.responseText);
          throw new Error(errorData.error || "Upload failed");
        }
      });

      // Handle errors
      xhr.addEventListener("error", () => {
        throw new Error("Network error during upload");
      });

      xhr.open("POST", "/api/upload/thumbnail");
      xhr.send(formData);
    } catch (error) {
      setThumbnails((prev) =>
        prev.map((thumb) =>
          thumb.id === id
            ? {
                ...thumb,
                uploading: false,
                error: error instanceof Error ? error.message : "Upload failed",
                progress: 0,
              }
            : thumb
        )
      );
      showToast(
        `Failed to upload thumbnail #${id}: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
        "error"
      );
    }
  };

  const handleThumbnailUploadAll = async () => {
    const filesToUpload = thumbnails.filter((t) => t.file && !t.uploaded);
    if (filesToUpload.length === 0) {
      alert("Please select at least one file to upload");
      return;
    }

    for (const thumbnail of filesToUpload) {
      await handleThumbnailUpload(thumbnail.id);
    }
  };

  // Video handlers
  const handleVideoFileChange = (id: number, file: File | null) => {
    if (file) {
      // Validate file type
      if (!file.type.startsWith("video/")) {
        alert("Please select a valid video file");
        return;
      }
      // Validate file size (max 500MB)
      if (file.size > 500 * 1024 * 1024) {
        alert("File size must be less than 500MB");
        return;
      }

      // Extract video duration
      const video = document.createElement("video");
      video.onloadedmetadata = () => {
        setVideos((prev) =>
          prev.map((v) => {
            if (v.id === id) {
              return {
                ...v,
                duration: video.duration,
              };
            }
            return v;
          })
        );
      };
      video.src = URL.createObjectURL(file);
    }

    setVideos((prev) =>
      prev.map((video) => {
        if (video.id === id) {
          const preview = file ? URL.createObjectURL(file) : null;
          const fileName = file ? `${id}.${file.name.split(".").pop()}` : null;
          const size = file ? file.size : null;
          return {
            ...video,
            file,
            preview,
            fileName,
            size,
            error: null,
            progress: 0,
            uploaded: false,
          };
        }
        return video;
      })
    );
  };

  const handleVideoUpload = async (id: number) => {
    const video = videos.find((v) => v.id === id);
    if (!video || !video.file) {
      alert("Please select a file first");
      return;
    }

    setVideos((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, uploading: true, error: null, progress: 0 } : v
      )
    );

    try {
      const formData = new FormData();
      formData.append("file", video.file);
      formData.append("number", id.toString());

      const xhr = new XMLHttpRequest();

      // Progress tracking
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          setVideos((prev) =>
            prev.map((v) => (v.id === id ? { ...v, progress } : v))
          );
        }
      });

      // Handle completion
      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          setVideos((prev) =>
            prev.map((v) =>
              v.id === id
                ? {
                    ...v,
                    uploading: false,
                    uploaded: true,
                    file: null,
                    progress: 100,
                  }
                : v
            )
          );
          showToast(`Video #${id} uploaded successfully`, "success");
        } else {
          const errorData = JSON.parse(xhr.responseText);
          throw new Error(errorData.error || "Upload failed");
        }
      });

      // Handle errors
      xhr.addEventListener("error", () => {
        throw new Error("Network error during upload");
      });

      xhr.open("POST", "/api/upload/video");
      xhr.send(formData);
    } catch (error) {
      setVideos((prev) =>
        prev.map((v) =>
          v.id === id
            ? {
                ...v,
                uploading: false,
                error: error instanceof Error ? error.message : "Upload failed",
                progress: 0,
              }
            : v
        )
      );
      showToast(
        `Failed to upload video #${id}: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
        "error"
      );
    }
  };

  const handleVideoUploadAll = async () => {
    const filesToUpload = videos.filter((v) => v.file && !v.uploaded);
    if (filesToUpload.length === 0) {
      alert("Please select at least one file to upload");
      return;
    }

    for (const video of filesToUpload) {
      await handleVideoUpload(video.id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Upload Exhibition Media
            </h1>
            <p className="text-slate-400">
              Upload images and videos for all 8 exhibitions
            </p>
          </div>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 rounded-lg font-semibold bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors h-fit"
          >
            ← Go to Home
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("thumbnails")}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === "thumbnails"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            📷 Thumbnails
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === "videos"
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            🎬 Videos
          </button>
        </div>

        {/* Thumbnails Tab */}
        {activeTab === "thumbnails" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {thumbnails.map((thumbnail) => (
                <div
                  key={thumbnail.id}
                  className="bg-slate-700 rounded-lg overflow-hidden hover:bg-slate-600 transition-colors"
                >
                  {/* Preview Area */}
                  <div className="relative w-full aspect-video bg-slate-800 flex items-center justify-center overflow-hidden group">
                    {thumbnail.preview ? (
                      <div className="relative w-full h-full">
                        <img
                          src={thumbnail.preview}
                          alt={thumbnail.title}
                          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                        />
                      </div>
                    ) : (
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-slate-500 mx-auto mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <p className="text-slate-400 text-sm">
                          Click to upload
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleThumbnailFileChange(
                          thumbnail.id,
                          e.target.files?.[0] || null
                        )
                      }
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-semibold text-sm">
                        {thumbnail.fileName || `${thumbnail.id}.jpg`}
                      </h3>
                      <span className="text-xs bg-slate-600 text-slate-300 px-2 py-1 rounded">
                        #{thumbnail.id}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {thumbnail.uploading && (
                      <div className="mb-3">
                        <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-blue-500 h-full transition-all duration-300"
                            style={{ width: `${thumbnail.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-blue-400 mt-1">
                          {Math.round(thumbnail.progress)}%
                        </p>
                      </div>
                    )}

                    {/* Status */}
                    <div className="mb-3">
                      {thumbnail.uploaded && (
                        <div className="flex items-center text-green-400 text-xs">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Uploaded
                        </div>
                      )}
                      {thumbnail.error && (
                        <div className="text-red-400 text-xs">
                          {thumbnail.error}
                        </div>
                      )}
                      {thumbnail.file &&
                        !thumbnail.uploaded &&
                        !thumbnail.uploading && (
                          <div className="text-blue-400 text-xs">
                            Ready to upload
                          </div>
                        )}
                    </div>

                    {/* Upload Button */}
                    <button
                      onClick={() => handleThumbnailUpload(thumbnail.id)}
                      disabled={
                        !thumbnail.file ||
                        thumbnail.uploading ||
                        thumbnail.uploaded
                      }
                      className={`w-full py-2 px-3 rounded text-sm font-medium transition-colors ${
                        thumbnail.uploaded
                          ? "bg-green-600 text-white cursor-default"
                          : thumbnail.uploading
                          ? "bg-slate-500 text-slate-300 cursor-wait"
                          : thumbnail.file
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-slate-600 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      {thumbnail.uploading
                        ? "Uploading..."
                        : thumbnail.uploaded
                        ? "Done"
                        : "Upload"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload All Button */}
            <div className="flex justify-center">
              <button
                onClick={handleThumbnailUploadAll}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all hover:shadow-lg"
              >
                Upload All Selected Thumbnails
              </button>
            </div>
          </div>
        )}

        {/* Videos Tab */}
        {activeTab === "videos" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="bg-slate-700 rounded-lg overflow-hidden hover:bg-slate-600 transition-colors p-6"
                >
                  {/* File Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      {video.file ? (
                        <svg
                          className="w-12 h-12 text-blue-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                        </svg>
                      ) : (
                        <svg
                          className="w-12 h-12 text-slate-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      )}
                      <div>
                        <h3 className="text-white font-semibold">
                          {video.fileName || `${video.id}.mp4`}
                        </h3>
                        <span className="text-xs bg-slate-600 text-slate-300 px-2 py-1 rounded">
                          #{video.id}
                        </span>
                        {video.size && (
                          <p className="text-xs text-slate-400 mt-1">
                            Size: {(video.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        )}
                        {video.duration && (
                          <p className="text-xs text-slate-400">
                            Duration: {Math.floor(video.duration / 60)}m{" "}
                            {Math.floor(video.duration % 60)}s
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Video Preview or File Input */}
                  {video.preview ? (
                    <div className="mb-4 relative rounded-lg overflow-hidden bg-slate-800 aspect-video flex items-center justify-center group">
                      <video
                        src={video.preview}
                        className="w-full h-full object-cover"
                        controls
                      />
                      <button
                        onClick={() =>
                          document
                            .getElementById(`video-input-${video.id}`)
                            ?.click()
                        }
                        className="absolute top-4 right-4 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors z-10"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </button>
                      <input
                        id={`video-input-${video.id}`}
                        type="file"
                        accept="video/*"
                        onChange={(e) =>
                          handleVideoFileChange(
                            video.id,
                            e.target.files?.[0] || null
                          )
                        }
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="mb-4 p-4 border-2 border-dashed border-slate-500 rounded-lg hover:border-slate-400 transition-colors cursor-pointer relative group">
                      <div className="text-center">
                        <svg
                          className="w-8 h-8 text-slate-500 mx-auto mb-2 group-hover:text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        <p className="text-slate-400 text-sm">
                          {video.file
                            ? video.file.name
                            : "Click to select video"}
                        </p>
                        {video.file && (
                          <p className="text-slate-500 text-xs mt-1">
                            {(video.file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) =>
                          handleVideoFileChange(
                            video.id,
                            e.target.files?.[0] || null
                          )
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </div>
                  )}{" "}
                  {/* Progress Bar */}
                  {video.uploading && (
                    <div className="mb-3">
                      <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-blue-500 h-full transition-all duration-300"
                          style={{ width: `${video.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-blue-400 mt-1">
                        {Math.round(video.progress)}%
                      </p>
                    </div>
                  )}
                  {/* Status */}
                  <div className="mb-3">
                    {video.uploaded && (
                      <div className="flex items-center text-green-400 text-xs">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Uploaded
                      </div>
                    )}
                    {video.error && (
                      <div className="text-red-400 text-xs">{video.error}</div>
                    )}
                    {video.file && !video.uploaded && !video.uploading && (
                      <div className="text-blue-400 text-xs">
                        Ready to upload
                      </div>
                    )}
                  </div>
                  {/* Upload Button */}
                  <button
                    onClick={() => handleVideoUpload(video.id)}
                    disabled={!video.file || video.uploading || video.uploaded}
                    className={`w-full py-2 px-3 rounded text-sm font-medium transition-colors ${
                      video.uploaded
                        ? "bg-green-600 text-white cursor-default"
                        : video.uploading
                        ? "bg-slate-500 text-slate-300 cursor-wait"
                        : video.file
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-slate-600 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {video.uploading
                      ? "Uploading..."
                      : video.uploaded
                      ? "Done"
                      : "Upload"}
                  </button>
                </div>
              ))}
            </div>

            {/* Upload All Button */}
            <div className="flex justify-center">
              <button
                onClick={handleVideoUploadAll}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-all hover:shadow-lg"
              >
                Upload All Selected Videos
              </button>
            </div>
          </div>
        )}

        {/* Toast Notifications */}
        <div className="fixed bottom-4 right-4 space-y-2 z-50">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`px-6 py-3 rounded-lg text-white shadow-lg animate-slide-in ${
                toast.type === "success" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {toast.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UploadsPage;
