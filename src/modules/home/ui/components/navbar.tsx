"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import { MenuIcon } from "lucide-react";
import { useTRPC } from "@/trpc/client";
import NavbarSidebar from "./navbar-sidebar";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/locale-switcher";
import { MessageSquare } from "lucide-react";
import { NotificationListener } from "@/modules/chat/ui/components/notification-listener";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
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
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const trpc = useTRPC();
  const session = useQuery(trpc.auth.session.queryOptions());
  const t = useTranslations("Navigation");
  const queryClient = useQueryClient();

  const unreadCount = useQuery(trpc.chat.getUnreadCount.queryOptions());

  const navbarItems = [
    { href: "/", children: t("home") },
    { href: "/about", children: t("about") },
    { href: "/features", children: t("features") },
    { href: "/pricing", children: t("pricing") },
    { href: "/contacts", children: t("contact") },
  ];

  const { mutate: logout, isPending } = useMutation(
    trpc.auth.logout.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
        toast.success("Logged out successfully");
        router.push("/");
      },
      onError: (error: any) => {
        toast.error(error.message);
      },
    }),
  );
  const handleLogout = () => {
    logout();
  };
  return (
    <nav className="sticky top-0 z-50 flex h-20 lg:h-20 border-b border-neutral-200 justify-between items-center font-medium bg-white/85 backdrop-blur-md transition-all">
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
        isAuthenticated={!!session.data?.user}
        onLogout={handleLogout}
        isLoggingOut={isPending}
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
        <div className="">
          {session.data?.user && (
            <div className="flex h-full items-center mr-2">
              <Link
                href="/messages"
                className="relative p-2 text-neutral-600 hover:text-black transition-colors"
              >
                <MessageSquare className="size-6" />
                {unreadCount.data && unreadCount.data > 0 ? (
                  <span className="absolute top-1 right-1 size-4 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {unreadCount.data > 9 ? "9+" : unreadCount.data}
                  </span>
                ) : null}
              </Link>
              <NotificationListener currentUserId={session.data.user.id} />
            </div>
          )}
        </div>
        <div className="flex lg:hidden items-center justify-center">
          <Button
            variant="ghost"
            className="size-12 border-transparent bg-white"
            onClick={() => setIsSidebarOpen(true)}
          >
            <MenuIcon />
          </Button>
        </div>

        {session.data?.user ? (
          <div className="hidden lg:flex h-full items-center">
            <Button
              asChild
              className="border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg"
            >
              <Link href="/admin">{t("dashboard")}</Link>
            </Button>
            <Button
              onClick={handleLogout}
              disabled={isPending}
              className="border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-red-600 text-white hover:bg-red-500 transition-colors text-lg"
            >
              {isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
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
