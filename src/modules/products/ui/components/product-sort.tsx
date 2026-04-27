"use client";

import { useProductFilters } from "../../hooks/use-product-filters";
import { useTranslations } from "next-intl";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

export const ProductSort = () => {
  const [filters, setFilters] = useProductFilters();
  const t = useTranslations("SortBy");

  const sortValue = filters.sort;

  return (
    <div className="flex items-center gap-2">
      <Select
        value={sortValue}
        onValueChange={(value: any) => setFilters({ sort: value })}
      >
        <SelectTrigger className="w-[180px] rounded-full bg-white border-neutral-200">
          <SelectValue placeholder={t("curated")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="curated">{t("curated")}</SelectItem>
          <SelectItem value="trending">{t("trending")}</SelectItem>
          <SelectItem value="hot_and_new">{t("hotNew")}</SelectItem>
          <SelectItem value="price_low_to_high">Price: Low to High</SelectItem>
          <SelectItem value="price_high_to_low">Price: High to Low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
