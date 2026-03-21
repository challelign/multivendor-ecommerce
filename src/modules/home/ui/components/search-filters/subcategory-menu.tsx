import { CategoriesGetManyOutput } from "@/modules/categories/types";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Props {
  category: CategoriesGetManyOutput[1];
  isOpen: boolean;
}

export const SubcategoryMenu = ({ category, isOpen }: Props) => {
  if (!isOpen || !category.subcategories || category.subcategories.length === 0) {
    return null;
  }

  const backgroundColor = category.color || "#F5F5F5";
  return (
    <div
      style={{ backgroundColor }}
      className="min-w-full w-max text-black rounded-md overflow-hidden border shadow-lg"
    >
      <div
        className={cn(
          "p-1 grid gap-x-1",
          category.subcategories.length > 5
            ? "grid-rows-5 grid-flow-col"
            : "grid-cols-1"
        )}
      >
        {category.subcategories?.map((subcategory) => (
          <Link
            key={subcategory.slug}
            href={`/${category.slug}/${subcategory.slug}`}
            className="min-w-[150px] whitespace-nowrap text-left px-4 py-2 hover:bg-black hover:text-white flex justify-between items-center font-medium block"
          >
            {subcategory.name}
          </Link>
        ))}
      </div>
    </div>
  );
};
