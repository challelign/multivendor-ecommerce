"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useProductFilters } from "../../hooks/use-product-filters";
import { useTranslations } from "next-intl";

export const ProductSort = () => {
  const [filters, setFilters] = useProductFilters();
  const t = useTranslations("SortBy");
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2">
        {/* Curated */}
        <Button
          size="sm"
          className={cn(
            "rounded-full bg-white hover:bg-white",
            filters.sort !== "curated" &&
              "bg-transparent border-transparent hover:border-border hover:bg-transparent",
          )}
          variant="secondary"
          onClick={() => setFilters({ sort: "curated" })}
        >
          {t("curated")}
        </Button>
        {/* Trending */}
        <Button
          size="sm"
          className={cn(
            "rounded-full bg-white hover:bg-white",
            filters.sort !== "trending" &&
              "bg-transparent border-transparent hover:border-border hover:bg-transparent",
          )}
          variant="secondary"
          onClick={() => setFilters({ sort: "trending" })}
        >
          {t("trending")}
        </Button>
        {/* Hot and new */}
        <Button
          size="sm"
          className={cn(
            "rounded-full bg-white hover:bg-white",
            filters.sort !== "hot_and_new" &&
              "bg-transparent border-transparent hover:border-border hover:bg-transparent",
          )}
          variant="secondary"
          onClick={() => setFilters({ sort: "hot_and_new" })}
        >
          {t("hotNew")}
        </Button>
      </div>
    </div>
  );
};
