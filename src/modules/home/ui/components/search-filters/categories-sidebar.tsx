import { useState, useMemo } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CategoriesGetManyOutput } from "@/modules/categories/types";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // data: CustomCategory[];
}
export const CategoriesSidebar = ({ open, onOpenChange }: Props) => {
  const t = useTranslations("Common");
  const router = useRouter();
  const params = useParams();

  const trpc = useTRPC();
  const locale = useLocale();
  const { data } = useSuspenseQuery(
    trpc.categories.getMany.queryOptions({ locale }),
  );

  const mergedData = useMemo(() => {
    if (!data) return [];
    const existingAll = data.find((c) => c.slug === "all");
    const others = data.filter((c) => c.slug !== "all");
    const allCategory =
      existingAll ||
      ({
        id: "all",
        name: t("all") || "All",
        slug: "all",
        subcategories: [],
      } as any);
    return [allCategory, ...others];
  }, [data, t]);

  const [parentCategories, setParentCategories] =
    useState<CategoriesGetManyOutput | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    CategoriesGetManyOutput[1] | null
  >(null);

  // If we have parent categories show those , otherwise show root categories
  const currentCategories = parentCategories ?? mergedData;
  const handleOpenChange = (open: boolean) => {
    setParentCategories(null);
    setSelectedCategory(null);
    onOpenChange(open);
  };

  const handleCategoryClick = (category: CategoriesGetManyOutput[1]) => {
    if (category.subcategories && category.subcategories.length > 0) {
      setParentCategories(category.subcategories as CategoriesGetManyOutput);
      setSelectedCategory(category);
    } else {
      // This is a leaf category (no subcategories)
      if (parentCategories && selectedCategory) {
        // this is a subcategory - navigate to  /category/subcategory
        router.push(`/${selectedCategory.slug}/${category.slug}`);
      } else {
        // this is a main category - naviagete to /category
        if (category.slug === "all") {
          router.push("/");
        } else {
          router.push(`/${category.slug}`);
        }
      }
      handleOpenChange(false);
    }
  };

  const backgroundColor = selectedCategory?.color || "white";

  const handleBackClick = () => {
    if (parentCategories) {
      setParentCategories(null);
      setSelectedCategory(null);
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="left"
        className="p-0 transition-none"
        style={{ backgroundColor }}
      >
        <SheetHeader className="p-4 border-b ">
          <SheetTitle>{t("categories")}</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex flex-col overflow-auto h-full pb-2">
          {parentCategories && (
            <button
              onClick={handleBackClick}
              className="cursor-pointer w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
            >
              <ChevronLeftIcon className="size-4 mr-2" />
              {t("back")}
            </button>
          )}
          {currentCategories?.map((category) => {
            const isActive = parentCategories
              ? params.subcategory === category.slug
              : (params.category || "all") === category.slug;

            return (
              <button
                key={category.slug}
                onClick={() => handleCategoryClick(category)}
                className={cn(
                  "cursor-pointer w-full text-left p-4 hover:bg-black hover:text-white flex items-center justify-between text-base font-medium",
                  isActive && "bg-black text-white",
                )}
              >
                {category.name}{" "}
                {category.subcategories &&
                  category.subcategories.length > 0 && (
                    <ChevronRightIcon className="size-4" />
                  )}
              </button>
            );
          })}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
