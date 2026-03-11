// "use client";

// import { useLocale, useTranslations } from "next-intl";
// import { useRouter, usePathname } from "@/i18n/navigation";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// export default function LocaleSwitcher() {
//   const t = useTranslations("Common");
//   const locale = useLocale();
//   const router = useRouter();
//   const pathname = usePathname();

//   function onSelectChange(value: string) {
//     router.replace(pathname, { locale: value });
//   }

//   return (
//     <Select value={locale} onValueChange={onSelectChange}>
//       <SelectTrigger className="w-[160px] h-10">
//         {/* <SelectValue placeholder={t("language")} /> */}
//         <SelectValue className="truncate" placeholder={t("language")} />
//       </SelectTrigger>

//       <SelectContent>
//         <SelectItem value="en">English</SelectItem>
//         <SelectItem value="am">አማርኛ</SelectItem>
//       </SelectContent>
//     </Select>
//   );
// }

// "use client";

// import { useLocale } from "next-intl";
// import { useRouter, usePathname } from "@/i18n/navigation";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// export default function LocaleSwitcher() {
//   const locale = useLocale();
//   const router = useRouter();
//   const pathname = usePathname();

//   const changeLocale = (value: string) => {
//     router.replace(pathname, { locale: value });
//   };

//   return (
//     <Select value={locale} onValueChange={changeLocale}>
//       <SelectTrigger className="w-[120px] h-12">
//         <SelectValue placeholder="Language" />
//       </SelectTrigger>

//       <SelectContent>
//         <SelectItem value="en">English</SelectItem>
//         <SelectItem value="am">አማርኛ</SelectItem>
//       </SelectContent>
//     </Select>
//   );
// }

"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Button } from "./ui/button";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const changeLocale = (newLocale: string) => {
    if (locale === newLocale) return; // prevent unnecessary request
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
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
