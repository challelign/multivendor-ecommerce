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
    <nav className="flex h-20 border-b justify-between font-medium bg-white">
      <Link href="/" className="pl-6 flex items-center">
        <span className={cn("text-5xl font-semibold", poppins.className)}>
          hulubedej
        </span>
      </Link>

      <NavbarSidebar
        items={navbarItems}
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
      />

      <div className="flex items-center gap-4 px-6">
        <div className="items-center gap-4 hidden lg:flex">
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

        <div className="flex items-center">
          <LocaleSwitcher />
        </div>

        <div className="flex lg:hidden items-center justify-center">
          <Button
            variant="ghost"
            className="size-12 border-transparent bg-white"
            aria-label="Open menu"
            onClick={() => setIsSidebarOpen(true)}
          >
            <MenuIcon />
          </Button>
        </div>

        {session.data?.user ? (
          <Button
            asChild
            variant="outline"
            className="border-none px-6 h-12 rounded-full bg-black hover:bg-pink-400 transition-colors text-lg text-white hover:text-white ml-2"
          >
            <a href="/admin">{t("dashboard")}</a>
          </Button>
        ) : (
          <div className="hidden lg:flex gap-2">
            <Button
              asChild
              variant="secondary"
              className="border-none px-8 h-12 rounded-full bg-white hover:bg-pink-400 transition-colors text-lg"
            >
              <Link prefetch href="/sign-in">
                {t("login")}
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-none px-8 h-12 rounded-full bg-black hover:bg-pink-400 transition-colors text-lg text-white hover:text-white"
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
