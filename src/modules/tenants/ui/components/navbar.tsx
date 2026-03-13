"use client";

import { Button } from "@/components/ui/button";
import { generateTenantURL } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface Props {
  slug: string;
}

export const Navbar = ({ slug }: Props) => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.tenants.getOne.queryOptions({ slug }));
  return (
    <nav className="sticky top-0 z-50 h-16 lg:h-20 border-b border-neutral-100 font-medium bg-white/70 backdrop-blur-xl transition-all duration-500">
      <div className="max-w-[1440px] mx-auto flex justify-between items-center h-full px-4 lg:px-12">
        <Link
          href={generateTenantURL(slug)}
          className="flex items-center gap-3 group"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3"
          >
            {data.image?.url && (
              <div className="relative size-10 lg:size-12 rounded-xl overflow-hidden border border-neutral-100 shadow-sm group-hover:shadow-md transition-shadow">
                <Image
                  src={data.image.url}
                  fill
                  sizes="(max-width: 768px) 40px, 48px"
                  className="object-cover"
                  alt={slug}
                />
              </div>
            )}
            <div className="flex flex-col">
              <p className="text-lg lg:text-xl font-bold text-neutral-900 leading-tight">
                {data.name}
              </p>
              <p className="text-xs text-neutral-500 font-medium">
                Official Store
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Action items could go here */}
        <div className="flex items-center gap-4">
          {/* Add buttons or search if needed */}
        </div>
      </div>
    </nav>
  );
};

export const NavbarSkeleton = () => {
  return (
    <nav className="h-16 lg:h-20 border-b border-neutral-100 bg-white/70 backdrop-blur-xl">
      <div className="max-w-[1440px] mx-auto flex justify-between items-center h-full px-4 lg:px-12">
        <div className="flex items-center gap-3 animate-pulse">
          <div className="size-10 lg:size-12 rounded-xl bg-neutral-100" />
          <div className="flex flex-col gap-2">
            <div className="h-5 w-32 bg-neutral-100 rounded-md" />
            <div className="h-3 w-16 bg-neutral-50 rounded-md" />
          </div>
        </div>
      </div>
    </nav>
  );
};
