"use client";

import { useTRPC } from "@/trpc/client";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { LOCATIONS_FILTER_LIMIT } from "@/constants";

interface CitiesFilterProps {
  locations?: string[] | null;
  value?: string[] | null;
  onChange: (value: string[]) => void;
  counts?: { name: string; count: number }[];
}

export const CitiesFilter = ({
  locations,
  value,
  onChange,
  counts,
}: CitiesFilterProps) => {
  const t = useTranslations("Common");
  const locale = useLocale();
  const trpc = useTRPC();

  // Fetch cities based on selected regions (locations)
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.locations.getMany.infiniteQueryOptions(
        {
          limit: LOCATIONS_FILTER_LIMIT,
          locale,
          // If locations are selected, we could filter cities by their parent IDs
          // But for now let's just fetch all cities if no specific parent logic is available in getMany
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
      onChange(value?.filter((city) => city !== slug) || []);
    } else {
      onChange([...(value || []), slug]);
    }
  };

  const filteredDocs = data?.pages
    .flatMap((page) => page.docs)
    .filter(
      (loc) =>
        loc.parent !== null && // Only show cities (those with parents)
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  if (isLoading)
    return (
      <LoaderIcon className="size-4 animate-spin mx-auto my-4 text-neutral-300" />
    );

  return (
    <div className="flex flex-col gap-y-3">
      <div className="relative">
        <input
          type="text"
          placeholder="Search cities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-9 px-3 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
        />
      </div>

      <div className="flex flex-col gap-y-2.5 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
        {filteredDocs && filteredDocs.length > 0 ? (
          filteredDocs.map((city) => {
            const count = counts?.find((c) => c.name === city.name)?.count;
            return (
              <div
                key={city.id}
                className="flex items-center justify-between cursor-pointer group"
                onClick={() => onClick(city.slug)}
              >
                <div className="flex items-center gap-2">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors",
                      value?.includes(city.slug)
                        ? "text-primary"
                        : "text-neutral-600 group-hover:text-black",
                    )}
                  >
                    {city.name}
                  </p>
                  {count !== undefined && (
                    <span className="text-[10px] text-neutral-300 font-bold">
                      {count}
                    </span>
                  )}
                </div>
                <Checkbox
                  checked={value?.includes(city.slug)}
                  onCheckedChange={() => onClick(city.slug)}
                  className="size-4"
                />
              </div>
            );
          })
        ) : (
          <p className="text-xs text-center text-neutral-400 py-2">
            No cities found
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
