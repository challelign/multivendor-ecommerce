"use client";

import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import {
  ChevronDownIcon,
  DollarSign,
  IndentIcon,
  LocationEditIcon,
  Settings2,
  Trash2,
} from "lucide-react";
import { ReactElement, useState } from "react";
import { PriceFilters } from "./price-filters";
import { useProductFilters } from "@/modules/products/hooks/use-product-filters";
import { TagsFilter } from "./tags-filter";
import { LocationsFilter } from "./locations-filter";
import { motion, AnimatePresence } from "framer-motion";
import { useTRPC } from "@/trpc/client";
import { Checkbox } from "@/components/ui/checkbox";

interface ProductFilterProps {
  title: string;
  className?: string;
  children: React.ReactNode;
  IconProduct?: ReactElement;
  defaultOpen?: boolean;
}

const ProductFilter = ({
  title,
  className,
  children,
  IconProduct,
  defaultOpen = true,
}: ProductFilterProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={cn("border-b border-neutral-100 last:border-b-0", className)}
    >
      <button
        onClick={() => setIsOpen((current) => !current)}
        className="w-full flex items-center justify-between p-4 hover:bg-neutral-50/50 transition-colors group"
      >
        <div className="flex items-center gap-3">
          {IconProduct && (
            <div className="text-neutral-400 group-hover:text-primary transition-colors">
              {IconProduct}
            </div>
          )}
          <span className="font-semibold text-sm text-neutral-700">
            {title}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDownIcon className="size-4 text-neutral-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ProductFilters = ({ category }: { category?: string }) => {
  const t = useTranslations("Common");
  const [filters, setFilters] = useProductFilters();
  const trpc = useTRPC();

  // Fetch filter counts (tags, locations, etc)
  const { data: counts } = useQuery(
    trpc.products.getFilterCounts.queryOptions({
      category,
      locations: filters.locations ?? undefined,
      cities: filters.cities ?? undefined,
    }),
  );
  console.log("counts", counts);

  const onChange = <K extends keyof typeof filters>(
    key: K,
    value: (typeof filters)[K],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === "sort") return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "string") return value !== "";
    return value !== null;
  }).length;

  const onClear = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      tags: [],
      locations: [],
      cities: [],
      attributes: [],
      search: "",
    });
  };

  return (
    <div className="sticky top-20 lg:top-24 w-full bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-100px)] lg:max-h-[calc(100vh-140px)] transition-all">
      {/* Header */}
      <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-2">
          <Settings2 className="size-5 text-neutral-900" />
          <h3 className="font-bold text-base text-neutral-900">
            {t("filter")}
          </h3>
          {activeFiltersCount > 0 && (
            <span className="flex items-center justify-center size-5 rounded-full bg-primary text-white text-[10px] font-bold">
              {activeFiltersCount}
            </span>
          )}
        </div>

        <AnimatePresence>
          {activeFiltersCount > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={onClear}
              className="text-xs font-semibold text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-1 group"
            >
              <Trash2 className="size-3.5" />
              {t("clear")}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Independently Scrollable Area */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
        <div className="flex flex-col pb-6">
          <ProductFilter
            title={t("price")}
            IconProduct={<DollarSign className="size-4" />}
          >
            <PriceFilters
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              onMinPriceChange={(value) => onChange("minPrice", value)}
              onMaxPriceChange={(value) => onChange("maxPrice", value)}
            />
          </ProductFilter>

          <ProductFilter
            title={t("locations")}
            IconProduct={<LocationEditIcon className="size-4" />}
          >
            <LocationsFilter
              value={filters.locations}
              citiesValue={filters.cities}
              onChange={(value) => onChange("locations", value)}
              onCitiesChange={(value) => onChange("cities", value)}
              counts={counts?.locations}
              cityCounts={counts?.cities}
            />
          </ProductFilter>

          <ProductFilter
            title={t("tags")}
            IconProduct={<IndentIcon className="size-4" />}
          >
            <TagsFilter
              value={filters.tags}
              onChange={(value) => onChange("tags", value)}
              counts={counts?.tags}
            />
          </ProductFilter>

          {/* Dynamic Specifications / Attributes */}
          {(counts?.attributes?.length || 0) > 0 && (
            <ProductFilter
              title="Specifications"
              IconProduct={<Settings2 className="size-4" />}
              defaultOpen={false}
            >
              <div className="flex flex-col gap-y-3">
                {counts?.attributes?.map((attr) => (
                  <div
                    key={`${attr.name}-${attr.value}`}
                    className="flex items-center justify-between cursor-pointer group"
                    onClick={() => {
                      const current = filters.attributes || [];
                      const val = `${attr.name}:${attr.value}`;
                      if (current.includes(val)) {
                        onChange(
                          "attributes",
                          current.filter((v) => v !== val),
                        );
                      } else {
                        onChange("attributes", [...current, val]);
                      }
                    }}
                  >
                    <p
                      className={cn(
                        "text-sm font-medium transition-colors",
                        filters.attributes?.includes(
                          `${attr.name}:${attr.value}`,
                        )
                          ? "text-primary"
                          : "text-neutral-600 group-hover:text-black",
                      )}
                    >
                      {attr.name}: {attr.value}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-neutral-300 font-bold">
                        {attr.count}
                      </span>
                      <Checkbox
                        checked={filters.attributes?.includes(
                          `${attr.name}:${attr.value}`,
                        )}
                        className="size-4"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ProductFilter>
          )}
        </div>
      </div>

      {/* Footer / Summary if needed */}
      <div className="p-4 bg-neutral-50/50 border-t border-neutral-100 shrink-0 mt-auto">
        <p className="text-[10px] text-center font-medium text-neutral-400 uppercase tracking-widest leading-loose">
          {activeFiltersCount} Filters applied
        </p>
      </div>
    </div>
  );
};
