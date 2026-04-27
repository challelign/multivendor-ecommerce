"use client";
import { StarRating } from "@/components/star-rating";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, generateTenantURL } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery, useMutation } from "@tanstack/react-query";
import { CheckIcon, LinkIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, useEffect } from "react";
import { toast } from "sonner";
import { ImageCarosel } from "../components/image-carosel";
import { RecommendedProducts } from "../components/recommended-products";
import { ChatBox } from "@/modules/chat/ui/components/chat-box";
import { TrustBadge } from "@/components/ui/trust-badge";

interface ProductViewProps {
  productId: string;
  tenantSlug: string;
}

/**
 * This is Product detail view for single product and tenat
 */
export const ProductView = ({ productId, tenantSlug }: ProductViewProps) => {
  const trpc = useTRPC();
  const [isCopied, setIsCopied] = useState(false);
  const { data } = useSuspenseQuery(
    trpc.products.getOne.queryOptions({ id: productId }),
  );

  // Log View Analytics
  const { mutate: logView } = useMutation(trpc.analytics.logView.mutationOptions());
  useEffect(() => {
    if (productId) {
      logView({ productId });
    }
  }, [productId, logView]);

  return (
    <div className="px-4 lg:px-12 py-4">
      <div className="border rounded-sm bg-white overflow-hidden">
        <ImageCarosel data={data} />

        <div className="grid grid-cols-1 lg:grid-cols-6">
          <div className="col-span-4">
            <div className="p-6">
              <h1 className="text-4xl font-medium">{data.name}</h1>
            </div>
            <div className="border-y flex">
              <div className="px-6 py-4 flex items-center justify-center border-r">
                <div className="px-2 py-1 border bg-pink-400 w-fit">
                  <p className="text-base font-medium ">
                    {formatCurrency(data.price)}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 flex items-center justify-center lg:border-r">
                <Link
                  href={generateTenantURL(tenantSlug)}
                  className="flex items-center gap-2 hover:bg-pink-400"
                >
                  {data.tenant.image?.url && (
                    <Image
                      src={data.tenant.image?.url || "placeholder.jpg"}
                      alt={data.tenant.name}
                      width={20}
                      height={20}
                      className="rounded-full border shrink-0 size-[20px]"
                    />
                  )}
                  <p className="text-base underline font-medium">
                    {data.tenant.name}
                  </p>
                  {data.seller && (
                    <TrustBadge
                      level={(data.seller.verificationLevel as any) || "bronze"}
                    />
                  )}
                </Link>
              </div>
              <div className="hidden lg:flex px-6 py-4 items-center justify-center">
                <div className="flex items-center gap-1">
                  <StarRating rating={3} iconClassName="size-4" />
                </div>
              </div>
            </div>

            <div className="block lg:hidden px-6 py-4 items-center justify-center border-b">
              <div className="flex items-center gap-1">
                <StarRating rating={5} iconClassName="size-4" />
                <p className="text-base font-medium">{5} ratings</p>
              </div>
            </div>
            <div className="p-6">
              {data.description ? (
                <p> {data.description}</p>
              ) : (
                <p className="font-medium text-muted-foreground italic">
                  No description provided
                </p>
              )}
            </div>
          </div>

          <div className="col-span-2">
            <div className="border-t lg:border-t-0 lg:border-l h-full">
              <div className="flex flex-col gap-4 p-6 border-b">
                <div className="flex flex-row items-center gap-2">
                  <Button disabled className="flex-1 bg-pink-400">
                    Add to cart
                  </Button>
                  <Button
                    className="size-12"
                    variant="elevated"
                    onClick={() => {
                      setIsCopied(true);
                      navigator.clipboard.writeText(window.location.href);
                      toast.success("URL copied to clipboard");
                      setTimeout(() => {
                        setIsCopied(false);
                      }, 1500);
                    }}
                    disabled={isCopied}
                  >
                    {isCopied ? <CheckIcon /> : <LinkIcon />}
                  </Button>
                </div>
                <ChatBox
                  productId={productId}
                  sellerId={data.seller?.id}
                  sellerName={data.tenant.name}
                />
                <p className="text-center font-medium">
                  {data.refundPolicy === "no-refunds"
                    ? "No refunds"
                    : `${data.refundPolicy} money back guarantee`}
                </p>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium">Ratings</h3>
                  <div className="flex items-center gap-x-1 font-medium">
                    <StarIcon className="size-4 fill-black" />
                    <p>(5)</p>
                    <p className="text-base">(5) ratings</p>
                  </div>
                </div>
                <div className="grid grid-cols-[auto_1fr_auto] gap-3 mt-4">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <Fragment key={stars}>
                      <div className="font-medium">
                        {stars} {stars === 1 ? "star" : "stars"}
                      </div>
                      <Progress value={5} className="h-[1lh]" />
                      <div className="font-medium">{5}%</div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 flex ">
          <RecommendedProducts
            productId={productId}
            categoryId={
              typeof data.category === "string"
                ? data.category
                : (data.category as any).id
            }
            categoryName={
              typeof data.category === "object"
                ? (data.category as any).name
                : undefined
            }
            categorySlug={
              typeof data.category === "object"
                ? (data.category as any).slug
                : undefined
            }
          />
        </div>
      </div>
    </div>
  );
};

export const ProductViewSkeleton = () => {
  return (
    <div className="px-4 lg:px-12 py-10">
      <div className="border rounded-sm bg-white overflow-hidden">
        {/* Main image shimmer */}
        <div className="relative aspect-[3.9] border-b bg-gray-200 animate-pulse" />

        {/* Thumbnail strip shimmer */}
        <div className="flex gap-2 px-6 py-4 border-b">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="shrink-0 size-16 lg:size-20 rounded bg-gray-200 animate-pulse"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6">
          {/* ── Left column ── */}
          <div className="col-span-4">
            {/* Title */}
            <div className="p-6 space-y-3">
              <div className="h-8 w-2/3 bg-gray-200 animate-pulse rounded" />
              <div className="h-5 w-1/3 bg-gray-200 animate-pulse rounded" />
            </div>

            {/* Price + tenant + stars bar */}
            <div className="border-y flex">
              <div className="px-6 py-4 flex items-center justify-center border-r">
                <div className="h-8 w-24 bg-gray-200 animate-pulse rounded" />
              </div>
              <div className="px-6 py-4 flex items-center gap-2 lg:border-r">
                <div className="size-5 rounded-full bg-gray-200 animate-pulse shrink-0" />
                <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
              </div>
              <div className="hidden lg:flex px-6 py-4 items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="size-4 rounded bg-gray-200 animate-pulse"
                  />
                ))}
              </div>
            </div>

            {/* Mobile stars bar */}
            <div className="flex lg:hidden px-6 py-4 items-center gap-1 border-b">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="size-4 rounded bg-gray-200 animate-pulse"
                />
              ))}
              <div className="h-4 w-16 bg-gray-200 animate-pulse rounded ml-1" />
            </div>

            {/* Description lines */}
            <div className="p-6 space-y-2">
              <div className="h-4 bg-gray-200 animate-pulse rounded w-full" />
              <div className="h-4 bg-gray-200 animate-pulse rounded w-5/6" />
              <div className="h-4 bg-gray-200 animate-pulse rounded w-4/6" />
              <div className="h-4 bg-gray-200 animate-pulse rounded w-3/6" />
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="col-span-2">
            <div className="border-t lg:border-t-0 lg:border-l h-full">
              {/* Add-to-cart area */}
              <div className="flex flex-col gap-4 p-6 border-b">
                <div className="flex gap-2">
                  <div className="h-10 flex-1 bg-gray-200 animate-pulse rounded" />
                  <div className="size-10 bg-gray-200 animate-pulse rounded" />
                </div>
                <div className="h-4 w-40 bg-gray-200 animate-pulse rounded mx-auto" />
              </div>

              {/* Ratings */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-6 w-20 bg-gray-200 animate-pulse rounded" />
                  <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
                </div>
                <div className="space-y-3 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-[auto_1fr_auto] gap-3 items-center"
                    >
                      <div className="h-4 w-12 bg-gray-200 animate-pulse rounded" />
                      <div className="h-3 bg-gray-200 animate-pulse rounded-full" />
                      <div className="h-4 w-8 bg-gray-200 animate-pulse rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
