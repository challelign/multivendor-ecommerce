"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { SubcategoryMenu } from "./subcategory-menu";
import Link from "next/link";
import { CategoriesGetManyOutput } from "@/modules/categories/types";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

interface Props {
  category: CategoriesGetManyOutput[1];
  isActive?: boolean;
  isNavigationHovered?: boolean;
}

export const CategoryDropdown = ({
  category,
  isActive,
  isNavigationHovered,
}: Props) => {
  const hasSubcategories =
    category.subcategories && category.subcategories.length > 0;

  const TriggerButton = (
    <Button
      variant="elevated"
      asChild
      className={cn(
        "h-11 px-4 bg-transparent border-transparent rounded-full hover:bg-white hover:border-primary text-black",
        isActive && !isNavigationHovered && "bg-white border-primary",
        "data-[state=open]:bg-white data-[state=open]:border-primary data-[state=open]:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] data-[state=open]:-translate-x-[4px] data-[state=open]:-translate-y-[4px]",
      )}
    >
      <Link href={`/${category.slug === "all" ? "" : category.slug}`}>
        {category.name}
      </Link>
    </Button>
  );

  if (!hasSubcategories) {
    return <div>{TriggerButton}</div>;
  }

  return (
    <HoverCard openDelay={0} closeDelay={100}>
      <HoverCardTrigger asChild>
        <div>{TriggerButton}</div>
      </HoverCardTrigger>

      <HoverCardContent
        align="center"
        sideOffset={6}
        className="w-auto p-0 border-none bg-transparent shadow-none"
      >
        <HoverCardPrimitive.Arrow
          className="fill-black"
          width={15}
          height={15}
        />
        <SubcategoryMenu category={category} isOpen={true} />
      </HoverCardContent>
    </HoverCard>
  );
};
