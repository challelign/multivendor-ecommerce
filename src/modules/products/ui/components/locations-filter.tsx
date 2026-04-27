"use client";

import { LOCATIONS_FILTER_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon, ChevronRight, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LocationFilterProps {
  value?: string[] | null;
  citiesValue?: string[] | null;
  onChange: (value: string[]) => void;
  onCitiesChange: (value: string[]) => void;
  counts?: { name: string; count: number }[];
  cityCounts?: { name: string; count: number }[];
}

export const LocationsFilter = ({
  value,
  citiesValue,
  onChange,
  onCitiesChange,
  counts,
  cityCounts,
}: LocationFilterProps) => {
  const t = useTranslations("Common");
  const locale = useLocale();
  const trpc = useTRPC();

  // Fetch ALL locations (including cities)
  const { data: locationsData, isLoading } = useInfiniteQuery(
    trpc.locations.getMany.infiniteQueryOptions(
      {
        limit: LOCATIONS_FILTER_LIMIT,
        locale,
        all: true,
      },
      {
        getNextPageParam: (lastPage) => lastPage.nextPage,
      },
    ),
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [expandedRegions, setExpandedRegions] = useState<string[]>([]);

  // Memoize grouped locations
  const { regions, cities } = useMemo(() => {
    const allDocs = locationsData?.pages.flatMap((p) => p.docs) || [];
    return {
      regions: allDocs.filter((loc) => !loc.parent),
      cities: allDocs.filter((loc) => !!loc.parent),
    };
  }, [locationsData]);

  const toggleRegion = (slug: string) => {
    setExpandedRegions((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const onLocationClick = (slug: string) => {
    // Selection logic
    if (value?.includes(slug)) {
      onChange(value?.filter((loc) => loc !== slug) || []);
    } else {
      onChange([...(value || []), slug]);
    }
    // Always toggle expansion when clicking name area
    toggleRegion(slug);
  };

  const onCityClick = (slug: string) => {
    if (citiesValue?.includes(slug)) {
      onCitiesChange(citiesValue?.filter((c) => c !== slug) || []);
    } else {
      onCitiesChange([...(citiesValue || []), slug]);
    }
  };

  const filteredRegions = useMemo(() => {
    if (!searchQuery) return regions;

    const normalize = (str: string) =>
      str.normalize("NFC").toLowerCase().trim();
    const lowerQuery = normalize(searchQuery);

    return regions.filter((region) => {
      const regionMatches = normalize(region.name).includes(lowerQuery);
      const hasMatchingCity = cities.some((city) => {
        const parentValue = city.parent;
        const parentId =
          typeof parentValue === "object" ? parentValue?.id : parentValue;
        return (
          String(parentId) === String(region.id) &&
          normalize(city.name).includes(lowerQuery)
        );
      });
      return regionMatches || hasMatchingCity;
    });
  }, [regions, cities, searchQuery]);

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

      <div className="flex flex-col gap-y-1">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <LoaderIcon className="size-4 animate-spin text-neutral-300" />
          </div>
        ) : filteredRegions.length > 0 ? (
          filteredRegions.map((region) => {
            const count = counts?.find((c) => c.name === region.name)?.count;
            const regionCities = cities.filter((c) => {
              const parentValue = c.parent;
              const parentId =
                typeof parentValue === "object" ? parentValue?.id : parentValue;
              const matchesParent = String(parentId) === String(region.id);

              if (searchQuery) {
                const normalize = (str: string) =>
                  str.normalize("NFC").toLowerCase().trim();
                return (
                  matchesParent &&
                  normalize(c.name).includes(normalize(searchQuery))
                );
              }
              return matchesParent;
            });

            const isExpanded = searchQuery
              ? regionCities.length > 0
              : expandedRegions.includes(region.slug);
            const isSelected = value?.includes(region.slug);
            const hasActiveChild = regionCities.some((c) =>
              citiesValue?.includes(c.slug),
            );
            const isParentActive = isSelected || hasActiveChild;

            return (
              <div key={region.id} className="flex flex-col">
                <div className="flex items-center justify-between py-1.5 cursor-pointer group">
                  <div
                    className="flex items-center gap-2 flex-1"
                    onClick={() => onLocationClick(region.slug)}
                  >
                    <p
                      className={cn(
                        "text-sm font-medium transition-colors",
                        isParentActive
                          ? "text-primary"
                          : "text-neutral-600 group-hover:text-black",
                      )}
                    >
                      {region.name}
                    </p>
                    {count !== undefined && (
                      <span className="text-[10px] text-neutral-300 font-bold">
                        {count}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {regionCities.length > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRegion(region.slug);
                        }}
                        className="p-1 w-10 flex items-center justify-center hover:bg-neutral-100 rounded transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronDown className="size-3 text-neutral-400" />
                        ) : (
                          <ChevronRight className="size-3 text-neutral-400" />
                        )}
                      </button>
                    )}
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => onLocationClick(region.slug)}
                      className={cn(
                        "size-4",
                        !isSelected &&
                          hasActiveChild &&
                          "opacity-50 border-primary", // Indeterminate-like style
                      )}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && regionCities.length > 0 && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden ml-4 pl-2 border-l border-neutral-100 flex flex-col gap-y-1 mt-1 mb-2"
                    >
                      {regionCities.map((city) => {
                        const cCount = cityCounts?.find(
                          (c) => c.name === city.name,
                        )?.count;
                        return (
                          <div
                            key={city.id}
                            className="flex items-center justify-between py-1 cursor-pointer group"
                            onClick={() => onCityClick(city.slug)}
                          >
                            <div className="flex items-center gap-2">
                              <p
                                className={cn(
                                  "text-xs font-normal transition-colors",
                                  citiesValue?.includes(city.slug)
                                    ? "text-primary font-medium"
                                    : "text-neutral-500 group-hover:text-black",
                                )}
                              >
                                {city.name}
                              </p>
                              {cCount !== undefined && (
                                <span className="text-[9px] text-neutral-300 font-bold">
                                  {cCount}
                                </span>
                              )}
                            </div>
                            <Checkbox
                              checked={citiesValue?.includes(city.slug)}
                              onCheckedChange={() => onCityClick(city.slug)}
                              className="size-3.5"
                            />
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <p className="text-xs text-center text-neutral-400 py-2">
            No locations found
          </p>
        )}
      </div>
    </div>
  );
};
