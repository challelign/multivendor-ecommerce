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
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, UserPlus, Menu } from "lucide-react";
import { Button } from "@payloadcms/ui";

interface NavbarItem {
  href: string;
  children: ReactNode;
  isActive?: boolean;
}

interface Props {
  items: NavbarItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAuthenticated?: boolean;
  onLogout?: () => void;
  isLoggingOut?: boolean;
}

const NavbarSidebar = ({
  items,
  open,
  onOpenChange,
  isAuthenticated = false,
  onLogout,
  isLoggingOut = false,
}: Props) => {
  const pathname = usePathname();
  const t = useTranslations("Navigation");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="p-0 flex flex-col w-[300px] sm:w-[350px] border-r-0"
      >
        <SheetHeader className="p-6 border-b bg-neutral-50/50">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold">
            <Menu className="size-5 text-primary" />
            {t("home")}
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="flex flex-col p-4 gap-1">
            <AnimatePresence>
              {open &&
                items.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href as any}
                      onClick={() => onOpenChange(false)}
                      className={cn(
                        "group w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center text-base font-medium",
                        item.href === pathname
                          ? "bg-primary/5 text-primary"
                          : "text-neutral-600 hover:bg-neutral-100/80 hover:text-black",
                      )}
                    >
                      {item.children}
                    </Link>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
          {/* 
          <div className="mt-4 pt-4 border-t px-4 flex flex-col gap-1">
            <Link
              onClick={() => onOpenChange(false)}
              href="/sign-in"
              className="group w-full text-left px-4 py-3 rounded-xl hover:bg-neutral-100 flex items-center gap-3 text-base font-medium text-neutral-600 hover:text-black transition-all"
            >
              <LogIn className="size-5 text-neutral-400 group-hover:text-black" />
              {t("login")}
            </Link>

            <Link
              onClick={() => onOpenChange(false)}
              href="/sign-up"
              className="group w-full text-left px-4 py-3 rounded-xl bg-black text-white hover:bg-neutral-800 flex items-center gap-3 text-base font-medium transition-all"
            >
              <UserPlus className="size-5" />
              {t("startSelling")}
            </Link>
          </div> */}
          <div className="border-t">
            {isAuthenticated ? (
              <>
                <Link
                  href="/admin"
                  className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center
                      text-base font-medium"
                  onClick={() => onOpenChange(false)}
                >
                  {t("dashboard")}
                </Link>
                <Button
                  onClick={() => {
                    onLogout?.();
                    onOpenChange(false);
                  }}
                  disabled={isLoggingOut}
                  className="w-full text-left p-4 hover:bg-red-500 hover:text-white flex items-center
                      text-base font-medium bg-transparent text-black border-0 rounded-none justify-start"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center
                      text-base font-medium"
                  onClick={() => onOpenChange(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/sign-up"
                  className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center
                      text-base font-medium"
                  onClick={() => onOpenChange(false)}
                >
                  Start selling
                </Link>
              </>
            )}
          </div>
        </ScrollArea>

        {/* <div className="p-6 border-t bg-neutral-50/50 mt-auto">
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
            Language
          </p>
          <LocaleSwitcher />
        </div> */}
      </SheetContent>
    </Sheet>
  );
};

export default NavbarSidebar;
