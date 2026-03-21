"use client";
import { Input } from "@/components/ui/input";
import { BookmarkCheckIcon, ListFilterIcon, SearchIcon } from "lucide-react";
import { CategoriesSidebar } from "./categories-sidebar";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface Props {
  disabled?: boolean;
  defaultValue?: string | undefined;
  onChange: (value: string) => void;
}

export const SearchInput = ({ disabled, defaultValue, onChange }: Props) => {
  const t = useTranslations("Common");
  const [searchValue, setSearchValue] = useState(defaultValue || "");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const trpc = useTRPC();
  const session = useQuery(trpc.auth.session.queryOptions());

  useEffect(() => {
    setSearchValue(defaultValue || "");
  }, [defaultValue]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onChange(searchValue);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchValue, onChange]);

  return (
    <div className="flex items-center gap-2 w-full">
      <CategoriesSidebar open={isSidebarOpen} onOpenChange={setIsSidebarOpen} />
      <div className="relative w-full">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
        <Input
          className="pl-8 "
          placeholder={t("searchPlaceholder")}
          disabled={disabled}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      {/* add categories view all button */}
      <Button
        variant="elevated"
        className="h-12 shrink-0 flex lg:hidden"
        onClick={() => setIsSidebarOpen(true)}
        /* added bu coderabit suggestion */
        aria-label={t("categories")}
      >
        <ListFilterIcon /> {t("categories")}
        {/* added bu coderabit suggestion */}
        <span className="sr-only">{t("categories")}</span>
      </Button>

      {session.data?.user && (
        <Button asChild variant="elevated">
          <Link href="/library">
            <BookmarkCheckIcon /> {t("library")}
          </Link>
        </Button>
      )}
    </div>
  );
};
