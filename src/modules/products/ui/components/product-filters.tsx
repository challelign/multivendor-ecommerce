"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  DiffIcon,
  DollarSign,
  DollarSignIcon,
  IconNode,
  IndentIcon,
  LocateIcon,
  LocationEditIcon,
  MapIcon,
  MapPin,
  RemoveFormattingIcon,
  Settings2,
  Trash2,
  University,
} from "lucide-react";
import { ReactElement, useState } from "react";
import { PriceFilters } from "./price-filters";
import { useProductFilters } from "@/modules/products/hooks/use-product-filters";
import { TagsFilter } from "./tags-filter";
import { LocationsFilter } from "./locations-filter";

interface ProductFiltersProps {
  title: string;
  className?: string;
  children: React.ReactNode;
  IconProduct?: ReactElement<any, any>;
}

const ProductFilter = ({
  title,
  className,
  children,
  IconProduct,
}: ProductFiltersProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = isOpen ? ChevronDownIcon : ChevronRightIcon;
  return (
    <div className={cn("p-4 border-b flex flex-col gap-2", className)}>
      <div
        onClick={() => setIsOpen((current) => !current)}
        className="flex items-center justify-between cursor-pointer"
      >
        <p className="font-medium flex gap-x-2">
          {title} {IconProduct}
        </p>

        <Icon className="size-5" />
      </div>
      {isOpen && children}
    </div>
  );
};
export const ProductFilters = () => {
  const t = useTranslations("Common");
  const [filters, setFilters] = useProductFilters();
  const onChange = (key: keyof typeof filters, value: unknown) => {
    setFilters({ ...filters, [key]: value });
  };

  console.log("filters", filters);
  const hasAnyFilters = Object.entries(filters).some(([key, value]) => {
    if (key === "sort") {
      return false;
    }
    if (Array.isArray(value)) {
      console.log("value", value);
      return value.length > 0;
    }

    if (typeof value === "string") {
      return value !== "";
    }
    return value !== null;
  });

  const onClear = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      tags: [],
      locations: [],
      search: "",
    });
  };

  return (
    <div className="border rounded-md bg-white">
      <div className="p-4 border-b flex items-center justify-between">
        <p className="font-semibold flex gap-x-2 ">
          <Settings2 className="size-5" />
          {t("filter")}
        </p>
        {hasAnyFilters && (
          <button
            className="underline cursor-pointer font-semibold flex gap-x-2"
            onClick={() => onClear()}
          >
            <p className="font-semibold flex gap-x-2 ">
              <Trash2 className="size-5" /> {t("clear")}
            </p>
          </button>
        )}
      </div>
      <ProductFilter
        title={t("price")}
        IconProduct={<DollarSign className="size-5 text-blue-600 " />}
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
        IconProduct={<LocationEditIcon className="size-5 text-blue-600 " />}
        className="border-t-0 "
      >
        <LocationsFilter
          value={filters.locations}
          onChange={(value) => onChange("locations", value)}
        />
      </ProductFilter>
      <ProductFilter
        title={t("tags")}
        IconProduct={<IndentIcon className="size-5 text-blue-600 " />}
        className="border-b-0"
      >
        <TagsFilter
          value={filters.tags}
          onChange={(value) => onChange("tags", value)}
        />
      </ProductFilter>
    </div>
  );
};
