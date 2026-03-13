"use client";

import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const AuthSidebar = ({ tenant }: any) => {
  const t = useTranslations("LoginPage");

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000 }),
  ]);

  const slides = [
    {
      title: t("sidebarTitle1"),
      subtitle: t("sidebarSubtitle1"),
    },
    {
      title: t("sidebarTitle2"),
      subtitle: t("sidebarSubtitle2"),
    },
    {
      title: t("sidebarTitle3"),
      subtitle: t("sidebarSubtitle3"),
    },
  ];

  return (
    <div className="relative hidden lg:flex lg:col-span-2 h-full overflow-hidden bg-[#0b0b0c]">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/30 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/30 blur-[150px] rounded-full animate-pulse" />
      </div>

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 flex flex-col justify-center items-center px-12 w-full">
        {/* Logo */}
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-3">
            <div
              className="h-10 w-10 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${tenant?.primary || "#6366f1"}, ${tenant?.secondary || "#ec4899"})`,
              }}
            />
            <span
              className={cn(
                "text-3xl font-bold text-white tracking-tight",
                poppins.className,
              )}
            >
              {/* {tenant?.name || "Hulubedej"} */}
              {"Hulubedej"}
            </span>
          </div>

          <p className="text-white/40 text-sm mt-3">{t("tagline")}</p>
        </div>

        {/* Carousel */}
        <div className="w-full max-w-md overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, index) => (
              <div key={index} className="flex-[0_0_100%] px-3">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-500">
                  <h2 className="text-3xl font-semibold text-white mb-4">
                    {slide.title}
                  </h2>

                  <p className="text-white/60 mb-8 leading-relaxed">
                    {slide.subtitle}
                  </p>

                  {/* Fake SaaS UI preview */}
                  <div className="space-y-3">
                    <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-full" />
                      <div className="flex-1">
                        <div className="h-2 w-24 bg-white/30 rounded" />
                        <div className="h-2 w-16 bg-white/20 rounded mt-1" />
                      </div>
                    </div>

                    <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full" />
                      <div className="flex-1">
                        <div className="h-2 w-20 bg-white/30 rounded" />
                        <div className="h-2 w-12 bg-white/20 rounded mt-1" />
                      </div>
                    </div>

                    <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-500 rounded-full" />
                      <div className="flex-1">
                        <div className="h-2 w-28 bg-white/30 rounded" />
                        <div className="h-2 w-16 bg-white/20 rounded mt-1" />
                      </div>
                    </div>
                  </div>

                  {/* Social proof */}
                  <div className="flex items-center gap-4 mt-8">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-neutral-700 ring-2 ring-[#0b0b0c]"
                        />
                      ))}
                    </div>

                    <span className="text-sm text-white/60">
                      {t("members")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="flex gap-2 mt-6">
          {slides.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/30" />
          ))}
        </div>

        {/* Footer */}
        <div className="absolute bottom-10 flex justify-between w-full px-12 text-sm text-white/30">
          <span>© 2026 {tenant?.name || "Hulubedej"}</span>

          <div className="flex gap-6">
            <span className="hover:text-white/70 cursor-pointer transition">
              {t("sidebarPrivacy")}
            </span>
            <span className="hover:text-white/70 cursor-pointer transition">
              {t("sidebarTerms")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
