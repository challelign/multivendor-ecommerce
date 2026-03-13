"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { Link, usePathname } from "@/i18n/navigation";
import { ReactNode, useState } from "react";
import { MenuIcon } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import NavbarSidebar from "./navbar-sidebar";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/locale-switcher";

interface NavbarItemProps {
  href: string;
  children: ReactNode;
  isActive?: boolean;
}
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700"],
});
const NavbarItem = ({ href, children, isActive }: NavbarItemProps) => {
  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        "bg-transparent hover:bg-transparent rounded-full hover:border-primary border-transparent px-3.5 text-lg",
        isActive && "bg-black text-white hover:bg-black hover:text-white",
      )}
    >
      <Link href={href as any}>{children}</Link>
    </Button>
  );
};

export const Navbar = () => {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const trpc = useTRPC();
  const session = useQuery(trpc.auth.session.queryOptions());
  const t = useTranslations("Navigation");

  const navbarItems = [
    { href: "/", children: t("home") },
    { href: "/about", children: t("about") },
    { href: "/features", children: t("features") },
    { href: "/pricing", children: t("pricing") },
    { href: "/contacts", children: t("contact") },
  ];

  return (
    <nav className="sticky top-0 z-50 flex h-16 lg:h-20 border-b border-neutral-200 justify-between items-center font-medium bg-white/85 backdrop-blur-md transition-all">
      <div className="flex items-center">
        <Link href="/" className="pl-4 lg:pl-8 flex items-center">
          <span
            className={cn(
              "text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900",
              poppins.className,
            )}
          >
            hulubedej
          </span>
        </Link>
      </div>

      <NavbarSidebar
        items={navbarItems}
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
      />

      <div className="flex h-full items-center">
        <div className="items-center gap-2 hidden lg:flex mr-4">
          {navbarItems.map((item) => (
            <NavbarItem
              key={item.href}
              href={item.href}
              isActive={pathname === item.href}
            >
              {item.children}
            </NavbarItem>
          ))}
        </div>

        <div className="flex items-center px-4 lg:px-6 border-l border-neutral-200 h-8 lg:h-10">
          <LocaleSwitcher />
        </div>

        {session.data?.user ? (
          <Button
            asChild
            className="h-full px-8 lg:px-10 rounded-none bg-black hover:bg-neutral-800 transition-colors text-base lg:text-lg text-white font-semibold"
          >
            <Link href="/admin">{t("dashboard")}</Link>
          </Button>
        ) : (
          <div className="hidden lg:flex h-full items-center">
            <Button
              asChild
              variant="ghost"
              className="h-full px-8 rounded-none hover:bg-neutral-100 transition-colors text-base font-medium text-neutral-600 hover:text-black"
            >
              <Link prefetch href="/sign-in">
                {t("login")}
              </Link>
            </Button>

            <Button
              asChild
              className="h-full px-8 lg:px-12 rounded-none bg-black hover:bg-neutral-800 transition-colors text-base font-medium text-white shadow-none"
            >
              <Link prefetch href="/sign-up">
                {t("startSelling")}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
