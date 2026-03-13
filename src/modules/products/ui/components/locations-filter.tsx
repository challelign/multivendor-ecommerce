import { DEFAULT_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface LocationFilterProps {
  value?: string[] | null;
  onChange: (value: string[]) => void;
}
export const LocationsFilter = ({ value, onChange }: LocationFilterProps) => {
  const t = useTranslations("Common");
  const locale = useLocale();
  const trpc = useTRPC();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.locations.getMany.infiniteQueryOptions(
        {
          limit: DEFAULT_LIMIT,
          locale,
        },
        {
          getNextPageParam: (lastPage) => {
            return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
          },
        },
      ),
    );

  const [searchQuery, setSearchQuery] = useState("");

  const onClick = (slug: string) => {
    if (value?.includes(slug)) {
      onChange(value?.filter((loc) => loc !== slug) || []);
    } else {
      onChange([...(value || []), slug]);
    }
  };

  const filteredDocs = data?.pages
    .flatMap((page) => page.docs)
    .filter((loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  return (
    <div className="flex flex-col gap-y-3">
      <div className="relative">
        <input
          type="text"
          placeholder={t("search")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-9 px-3 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
        />
      </div>

      <div className="flex flex-col gap-y-2.5">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <LoaderIcon className="size-4 animate-spin text-neutral-300" />
          </div>
        ) : filteredDocs && filteredDocs.length > 0 ? (
          filteredDocs.map((loc) => (
            <div
              key={loc.id}
              className="flex items-center justify-between cursor-pointer group"
              onClick={() => onClick(loc.slug)}
            >
              <p
                className={cn(
                  "text-sm font-medium transition-colors",
                  value?.includes(loc.slug)
                    ? "text-primary"
                    : "text-neutral-600 group-hover:text-black",
                )}
              >
                {loc.name}
              </p>
              <Checkbox
                checked={value?.includes(loc.slug)}
                onCheckedChange={() => onClick(loc.slug)}
                className="size-4"
              />
            </div>
          ))
        ) : (
          <p className="text-xs text-center text-neutral-400 py-2">
            No locations found
          </p>
        )}
      </div>

      {hasNextPage && !searchQuery && (
        <button
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
          className="text-[10px] font-bold text-primary hover:underline disabled:opacity-50 cursor-pointer pt-1"
        >
          {t("loadMore")}
        </button>
      )}
    </div>
  );
};
