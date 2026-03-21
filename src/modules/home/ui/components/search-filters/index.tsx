"use client";
import { SearchInput } from "./search-input";
import { Categories } from "./categories";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { DEFAULT_BG_COLOR } from "@/modules/home/constants";
import { BreadcrumbsNavigation } from "./breadcrumbs-navigation";

import { useLocale } from "next-intl";
import { useProductFilters } from "@/modules/products/hooks/use-product-filters";

export const SearchFilters = () => {
  const trpc = useTRPC();
  const locale = useLocale();
  const { data } = useSuspenseQuery(
    trpc.categories.getMany.queryOptions({ locale }),
  );
  const [filters, setFilters] = useProductFilters();
  const params = useParams();
  const categoryParam = params.category as string | undefined;
  const activeCategory = categoryParam || "all";

  const activeCategoryData = data.find(
    (category) => category.slug === activeCategory,
  );

  // this dynamic color from the database category
  // const activeCategoryColor = activeCategoryData?.color || DEFAULT_BG_COLOR;

  const activeCategoryColor = DEFAULT_BG_COLOR;
  const activeCategoryName = activeCategoryData?.name || null;

  const activeSubcategory = params.subcategory as string | undefined;
  const activeSubcategoryName =
    activeCategoryData?.subcategories?.find(
      (subcategory) => subcategory.slug === activeSubcategory,
    )?.name || null;

  return (
    <div
      className="px-4 lg:px-12 py-8 border-b flex flex-col gap-4 w-full transition-colors duration-300"
      style={{ backgroundColor: activeCategoryColor }}
    >
      <SearchInput
        defaultValue={filters.search || ""}
        onChange={(value) => setFilters({ search: value })}
      />
      {/* Mobile if we want to show categories  remove this div */}
      <div className="hidden lg:block">
        <Categories data={data} />
      </div>

      <BreadcrumbsNavigation
        activeCategory={activeCategory}
        activeCategoryName={activeCategoryName}
        activeSubcategoryName={activeSubcategoryName}
      />
    </div>
  );
};

export const SearchFiltersSkeleton = () => {
  return (
    <div
      className="px-4 lg:px-12 py-8 border-b flex flex-col gap-4 w-full"
      style={{ backgroundColor: DEFAULT_BG_COLOR }}
    >
      <SearchInput disabled onChange={() => {}} />
      <div className="hidden lg:block">
        <div className="h-11" />
      </div>
    </div>
  );
};
