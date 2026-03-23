"use client";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export const ImageCarosel = ({ data }: any) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const images: any[] = (data.image as any) ?? [];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => setIsLightboxOpen(false), []);

  const lightboxPrev = useCallback(
    () => setLightboxIndex((i) => (i - 1 + images.length) % images.length),
    [images.length],
  );
  const lightboxNext = useCallback(
    () => setLightboxIndex((i) => (i + 1) % images.length),
    [images.length],
  );

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lightboxPrev();
      if (e.key === "ArrowRight") lightboxNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLightboxOpen, closeLightbox, lightboxPrev, lightboxNext]);
  return (
    <>
      {/* Main image */}
      <div
        className="group relative aspect-[3.9] border-b overflow-hidden bg-gray-50 cursor-zoom-in"
        onClick={() => openLightbox(selectedImageIndex)}
      >
        <Image
          src={images[selectedImageIndex]?.url || "/placeholder.png"}
          alt={data.name}
          fill
          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
        />
      </div>

      {/* Thumbnail strip — Amazon style */}
      {images.length > 1 && (
        <div className="flex gap-2 px-6 py-4 border-b overflow-x-auto scrollbar-thin">
          {images.map((image: any, index: number) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={[
                "relative shrink-0 size-16 lg:size-20 rounded border-2 overflow-hidden",
                "transition-all duration-200 focus:outline-none cursor-pointer",
                selectedImageIndex === index
                  ? "border-pink-400 ring-1 ring-pink-400 opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100 hover:border-gray-300",
              ].join(" ")}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={image.url}
                alt={`${data.name} – image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-200 hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      {/* ── Lightbox ── */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 flex items-center justify-center size-10 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
            aria-label="Close lightbox"
          >
            <XIcon className="size-5" />
          </button>

          {/* Counter */}
          <p className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 text-sm font-medium select-none">
            {lightboxIndex + 1} / {images.length}
          </p>

          {/* Main lightbox image */}
          <div
            className="relative w-full max-w-4xl max-h-[75vh] mx-auto px-14"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[75vh]">
              <Image
                src={images[lightboxIndex]?.url || "/placeholder.png"}
                alt={`${data.name} – image ${lightboxIndex + 1}`}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Prev / Next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  lightboxPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center size-11 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeftIcon className="size-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  lightboxNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center size-11 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
                aria-label="Next image"
              >
                <ChevronRightIcon className="size-6" />
              </button>
            </>
          )}

          {/* Thumbnail strip inside lightbox */}
          {images.length > 1 && (
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-4 py-2 rounded-xl bg-black/40 overflow-x-auto max-w-[90vw]"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((img: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={[
                    "relative shrink-0 size-14 rounded border-2 overflow-hidden transition-all duration-150",
                    lightboxIndex === idx
                      ? "border-pink-400 opacity-100"
                      : "border-transparent opacity-50 hover:opacity-90",
                  ].join(" ")}
                  aria-label={`Go to image ${idx + 1}`}
                >
                  <Image
                    src={img.url}
                    alt={`${data.name} – ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
