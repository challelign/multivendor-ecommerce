"use client";

import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ExpandIcon,
  FileCogIcon,
  FileTerminalIcon,
  Filter,
  FilterIcon,
  FilterX,
} from "lucide-react";
import { useState } from "react";
import { PriceFilters } from "./price-filters";
import { useProductFilters } from "@/modules/products/hooks/use-product-filters";
import { TagsFilter } from "./tags-filter";
import { LocationsFilter } from "./locations-filter";

interface ProductFiltersProps {
  title: string;
  className?: string;
  children: React.ReactNode;
}

const ProductFilter = ({ title, className, children }: ProductFiltersProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = isOpen ? ChevronDownIcon : ChevronRightIcon;
  return (
    <div className={cn("p-4 border-b flex flex-col gap-2", className)}>
      <div
        onClick={() => setIsOpen((current) => !current)}
        className="flex items-center justify-between cursor-pointer"
      >
        <p className="font-medium">{title}</p>
        <Icon className="size-5" />
      </div>
      {isOpen && children}
    </div>
  );
};
export const ProductFilters = () => {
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
    setFilters({ minPrice: "", maxPrice: "", tags: [], locations: [] });
  };

  return (
    <div className="border rounded-md bg-white">
      <div className="p-4 border-b flex items-center justify-between">
        <p className="font-semibold flex gap-x-2 ">
          <Filter className="size-5" />
          Filters
        </p>
        {hasAnyFilters && (
          <button
            className="underline cursor-pointer"
            onClick={() => onClear()}
          >
            Clear
          </button>
        )}
      </div>
      <ProductFilter title="Price">
        <PriceFilters
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(value) => onChange("minPrice", value)}
          onMaxPriceChange={(value) => onChange("maxPrice", value)}
        />
      </ProductFilter>

      <ProductFilter title="Locations" className="border-t-0 ">
        <LocationsFilter
          value={filters.locations}
          onChange={(value) => onChange("locations", value)}
        />
      </ProductFilter>
      <ProductFilter title="Tags" className="border-b-0">
        <TagsFilter
          value={filters.tags}
          onChange={(value) => onChange("tags", value)}
        />
      </ProductFilter>
    </div>
  );
};
