"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const changeLocale = (newLocale: string) => {
    if (locale === newLocale) return; // prevent unnecessary request
    const params = searchParams.toString();
    const url = params ? `${pathname}?${params}` : pathname;
    router.replace(url, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-2 text-sm font-medium flex-1  pl-8 px-2 ">
      <button
        onClick={() => changeLocale("en")}
        disabled={locale === "en"}
        className={`${
          locale === "en"
            ? "text-pink-400 font-semibold cursor-not-allowed underline "
            : "text-black hover:text-pink-400 cursor-pointer"
        }`}
      >
        EN
      </button>

      <span className="text-gray-400">|</span>

      <button
        onClick={() => changeLocale("am")}
        disabled={locale === "am"}
        className={`${
          locale === "am"
            ? "text-pink-400 font-semibold cursor-not-allowed underline "
            : "text-black hover:text-pink-400 cursor-pointer"
        }`}
      >
        አማርኛ
      </button>
    </div>
  );
}
