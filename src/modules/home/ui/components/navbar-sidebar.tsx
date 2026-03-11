"use client";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/i18n/navigation";
import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/locale-switcher";

interface NavbarItem {
  href: string;
  children: ReactNode;
  isActive?: boolean;
}

interface Props {
  items: NavbarItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
const NavbarSidebar = ({ items, open, onOpenChange }: Props) => {
  const params = usePathname();
  const t = useTranslations("Navigation");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="p-0 transform-none">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex flex-col overflow-y-auto h-full pb-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href as any}
              onClick={() => onOpenChange(false)}
              className={cn(
                "w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium",
                item.href === params &&
                  "bg-black text-white hover:bg-black hover:text-white",
              )}
            >
              {item.children}
            </Link>
          ))}

          <div className="border-t">
            <Link
              onClick={() => onOpenChange(false)}
              href="/sign-in"
              className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
            >
              {t("login")}
            </Link>

            <Link
              onClick={() => onOpenChange(false)}
              href="/sign-up"
              className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
            >
              {t("startSelling")}
            </Link>
          </div>
          <div className="p-4 border-t mt-auto">
            <LocaleSwitcher />
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default NavbarSidebar;
