import { Suspense } from "react";
import { ProductSort } from "../components/product-sort";
import { ProductFilters } from "../components/product-filters";
import { ProductList, ProductListSkeleton } from "../components/product-list";

interface Props {
  category?: string;
  tenantSlug?: string;
  narrowView?: boolean;
}

import { useTranslations } from "next-intl";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { FilterIcon } from "lucide-react";

export const ProductListView = ({
  category,
  tenantSlug,
  narrowView,
}: Props) => {
  const t = useTranslations("ProductList");

  return (
    <div className="px-4 lg:px-12 py-8 flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-center gap-y-4 lg:gap-y-0 justify-between">
        <p className="font-medium text-2xl">{t("title")}</p>

        <div className="flex items-center gap-2">
          {/* Mobile Filter Trigger */}
          <div className="lg:hidden">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline" className="rounded-full shadow-sm">
                  <FilterIcon className="size-4 mr-2" />
                  Filters
                </Button>
              </DrawerTrigger>
              <DrawerContent className="h-[90vh]">
                <div className="overflow-y-auto h-full p-4">
                  <ProductFilters category={category} />
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          <ProductSort />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-6 xl:grid-cols-8 gap-y-6 gap-x-12">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block lg:col-span-2 xl:col-span-2">
          <ProductFilters category={category} />
        </div>

        <div className="col-span-1 lg:col-span-4 xl:col-span-6">
          <Suspense fallback={<ProductListSkeleton narrowView={narrowView} />}>
            <ProductList
              category={category}
              tenantSlug={tenantSlug}
              narrowView={narrowView}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
};
