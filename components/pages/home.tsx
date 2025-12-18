"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface ExhibitionItem {
  id: number;
  title: string;
  thumb: string;
  link: string;
}

const Home = () => {
  const router = useRouter();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [exhibitions, setExhibitions] = useState<ExhibitionItem[]>([]);
  const [loading, setLoading] = useState(true);

  const enterFullscreen = () => {
    const el = document.documentElement;

    if (el.requestFullscreen) el.requestFullscreen();
    else if ((el as any).webkitRequestFullscreen)
      (el as any).webkitRequestFullscreen();

    setIsFullscreen(true);
  };

  useEffect(() => {
    const fetchExhibitions = async () => {
      try {
        const response = await fetch("/api/info");
        if (!response.ok) throw new Error("Failed to fetch exhibitions");
        const data = await response.json();
        console.log("Fetched exhibitions:", data);

        setExhibitions(data);
      } catch (error) {
        console.error("Error fetching exhibitions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExhibitions();
  }, []);
  console.log("Rendering Home with exhibitions:", exhibitions);
  return (
    <div className="h-screen flex flex-col gap-10 items-center justify-center bg-[#2f2f2f] p-4 overflow-auto">
      {/* Fullscreen Button */}
      {!isFullscreen && (
        <div className="fixed top-4 right-4 flex gap-3 z-50">
          <button
            onClick={enterFullscreen}
            className="px-4 py-2 bg-white/10 text-white backdrop-blur-md
                       border border-white/20 rounded-lg hover:bg-white/20 transition"
          >
            Enter Fullscreen
          </button>
          <button
            onClick={() => router.push("/uploads")}
            className="px-4 py-2 bg-white/10 text-white backdrop-blur-md
                       border border-white/20 rounded-lg hover:bg-white/20 transition"
          >
            Go to Uploads
          </button>
        </div>
      )}

      {/* Heading */}
      <h1 className="flex items-center w-full text-5xl font-light text-white px-4 ">
        <span className="flex-1 border-t border-[#a7a7a7]"></span>
        <span className="mx-4 text-center text-[#a7a7a7] ">
          Stories: 1972 - 1986
        </span>
        <span className="flex-1 border-t border-[#a7a7a7]"></span>
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-[1920px] px-4">
        {loading ? (
          <div className="col-span-full flex items-center justify-center h-64">
            <p className="text-white">Loading...</p>
          </div>
        ) : (
          exhibitions.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="relative overflow-hidden rounded-md shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
            >
              {item.thumb && (
                <img
                  src={item.thumb}
                  alt={`Thumbnail ${item.id}`}
                  className="w-full h-auto object-cover"
                />
              )}

              {/* Play Icon */}
              <span
                className="absolute inset-0 flex items-center justify-center"
                onClick={() => item.link && setVideoUrl(item.link)}
              >
                <svg
                  className="w-16 h-16 text-white opacity-80 hover:opacity-100 transform group-hover:scale-110 transition-all duration-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </span>
            </div>
          ))
        )}
      </div>

      {/* Video Modal */}
      {videoUrl && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 animate-fadeIn bg-black/40 backdrop-blur-md"
          onClick={() => setVideoUrl(null)}
        >
          <div
            className="relative w-[95vw] max-w-[1536px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white text-3xl font-bold z-10 hover:text-gray-300 cursor-pointer"
              onClick={() => setVideoUrl(null)}
            >
              &times;
            </button>
            <video
              src={videoUrl}
              controls
              autoPlay
              className="w-full h-full rounded-md shadow-2xl object-contain"
            />
          </div>
        </div>
      )}

      {/* Animation */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default Home;
