"use client";

import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "400"],
});

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

export const AuthSidebar = () => {
  const t = useTranslations("LoginPage");
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000 }),
  ]);

  const slides = [
    { title: t("sidebarTitle1"), subtitle: t("sidebarSubtitle1") },
    { title: t("sidebarTitle2"), subtitle: t("sidebarSubtitle2") },
    { title: t("sidebarTitle3"), subtitle: t("sidebarSubtitle3") },
  ];

  return (
    <div className="sticky top-0 h-screen w-full lg:col-span-2 hidden lg:flex flex-col overflow-hidden bg-[#121212]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-linear-to-br from-purple-600/30 to-blue-600/30 blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-linear-to-tr from-pink-600/30 to-indigo-600/30 blur-[120px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-12 text-center">
        {/* Carousel Container */}
        <div className="overflow-hidden w-full max-w-md" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                {/* Glassmorphism Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl transform hover:scale-[1.01] transition-transform duration-500 h-full">
                  <div className="mb-8">
                    <span
                      className={cn(
                        "text-5xl font-bold text-white tracking-tight",
                        poppins.className,
                      )}
                    >
                      hulubedej
                    </span>
                    <div className="h-1 w-24 bg-linear-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full" />
                  </div>

                  <h2 className="text-3xl font-medium text-white/90 leading-tight mb-6">
                    {slide.title}
                  </h2>

                  <p className="text-white/60 text-lg leading-relaxed mb-8">
                    {slide.subtitle}
                  </p>

                  <div className="flex justify-center gap-4">
                    <div className="flex -space-x-3 overflow-hidden">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="flex h-10 w-10 rounded-full ring-2 ring-[#121212] bg-neutral-800 items-center justify-center text-xs text-white/40"
                        >
                          {i}
                        </div>
                      ))}
                    </div>
                    <div className="text-left">
                      <span className="block text-sm font-semibold text-white/90">
                        {t("members")}
                      </span>
                      <span className="block text-xs text-white/40">
                        {t("growing")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-12 left-12 right-12 flex justify-between items-center text-white/30 text-sm">
          <span>© 2026 Hulubedej Inc.</span>
          <div className="flex gap-4">
            <span className="hover:text-white/60 cursor-pointer transition-colors">
              Privacy
            </span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">
              Terms
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
