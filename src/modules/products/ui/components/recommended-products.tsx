"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { ProductCard, ProductCardSkeleton } from "./product-card";
import { Category, Location, Media, Tenant } from "@/payload-types";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RECOMMENDED_FILTER_LIMIT } from "@/constants";
import { useLocale, useTranslations } from "next-intl";

interface RecommendedProductsProps {
  productId: string;
  categoryId: string;
  categoryName?: string;
  categorySlug?: string;
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const RecommendedProducts = ({
  productId,
  categoryId,
  categoryName,
  categorySlug,
}: RecommendedProductsProps) => {
  const trpc = useTRPC();
  const locale = useLocale();

  const { data: products, isLoading } = useQuery(
    trpc.products.getRecommended.queryOptions({
      productId,
      categoryId,
      limit: RECOMMENDED_FILTER_LIMIT,
    }),
  );

  if (isLoading) {
    return (
      <div className="mt-16 pt-12 border-t border-neutral-100">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-4 w-32 bg-neutral-100 animate-pulse rounded" />
            <div className="h-8 w-64 bg-neutral-100 animate-pulse rounded" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(RECOMMENDED_FILTER_LIMIT)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!Array.isArray(products) || products.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 pt-12 border-t border-neutral-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="size-2 rounded-full bg-pink-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-pink-500">
              Personalized for you
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Related Products
            {categoryName && (
              <span className="text-neutral-300 ml-2 md:ml-3 font-light">
                in {categoryName}
              </span>
            )}
          </h2>
        </div>

        <Link
          href={`/${categorySlug?.toLowerCase() || categoryId}`}
          className="group flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-black transition-colors"
        >
          Browse all
          <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {products.map((product) => (
          <motion.div key={product.id} variants={item}>
            <ProductCard
              id={product.id}
              name={product.name}
              price={product.price}
              imageUrl={
                Array.isArray(product.image)
                  ? (product.image[0] as Media | null)?.url
                  : (product.image as Media | null)?.url
              }
              tenantSlug={(product.tenant as Tenant)?.slug || ""}
              tenatImageUrl={
                (product.tenant as Tenant & { image: Media })?.image?.url || ""
              }
              reviewCount={0}
              reviewRating={0}
              subcategoryName={(product.subcategory as Category)?.name || ""}
              locationName={(product.location as Location)?.name || ""}
              locationCity={(product.city as Location)?.name || ""}
              postDate={product.createdAt}
              trustLevel={(product as any).trustLevel}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
