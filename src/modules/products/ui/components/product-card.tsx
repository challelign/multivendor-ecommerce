import {
  formatCurrency,
  formatRelativeTime,
  generateTenantURL,
} from "@/lib/utils";
import { LocationEdit, StarIcon, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TrustBadge } from "@/components/ui/trust-badge";

interface ProductCardProps {
  id: string;
  name: string;
  imageUrl?: string | null;
  tenantSlug: string;
  tenatImageUrl?: string | null;
  reviewCount: number;
  reviewRating: number;
  price: number;
  subcategoryName?: string | null;
  locationName?: string | null;
  locationCity?: string | null;
  postDate: string | null;
  trustLevel?: string | null;
}
export const ProductCard = ({
  id,
  name,
  imageUrl,
  tenantSlug,
  tenatImageUrl,
  reviewCount,
  reviewRating,
  price,
  subcategoryName,
  locationName,
  locationCity,
  postDate,
  trustLevel,
}: ProductCardProps) => {
  const router = useRouter();

  const handleUserClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(generateTenantURL(tenantSlug));
  };

  return (
    <Link
      href={`${generateTenantURL(tenantSlug)}/products/${id}`}
      className="block"
    >
      <div className="bg-white rounded-3xl shadow-card hover:shadow-elevated transition-all duration-300 border border-neutral-100 overflow-hidden flex flex-col h-full group">
        {/* Header (Tenant / Author Info) */}
        <div className="p-4 flex items-center justify-between border-b border-neutral-50">
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleUserClick}
          >
            {tenatImageUrl ? (
              <Image
                alt={tenantSlug}
                src={tenatImageUrl}
                width={36}
                height={36}
                className="rounded-full border border-neutral-100 object-cover size-9"
              />
            ) : (
              <div className="size-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center">
                <span className="text-xs font-semibold text-neutral-500 uppercase">
                  {tenantSlug && tenantSlug.slice(0, 2)}
                </span>
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-900 leading-tight">
                {tenantSlug}
              </span>
              {trustLevel && (
                <TrustBadge level={trustLevel as any} className="mt-0.5" />
              )}
              <span className="text-xs text-neutral-500">
                {locationCity || "Global Store"}
              </span>
            </div>
          </div>

          {/* Optional context menu / More icon could go here */}
          <div className="text-neutral-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </div>
        </div>

        {/* Media Body */}
        <div className="relative aspect-4/3 w-full bg-neutral-50 overflow-hidden">
          <Image
            alt={name}
            fill
            src={imageUrl || "/placeholder.jpg"}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Price overlay pill */}
          <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-neutral-100">
            <span className="text-sm font-bold text-neutral-900">
              {formatCurrency(price)}
            </span>
          </div>
        </div>

        {/* Content Footer */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 gap-3">
          <h2 className="text-lg font-bold text-neutral-900 line-clamp-2 leading-snug group-hover:text-black transition-colors">
            {name}
          </h2>

          <div className="flex flex-wrap gap-2 mt-auto pt-2">
            {locationName && (
              <div className="px-2.5 py-1 bg-neutral-100/80 rounded-full flex items-center gap-1.5">
                <LocationEdit className="size-3.5 text-neutral-500" />
                <span className="text-xs font-medium text-neutral-600">
                  {locationName}
                </span>
              </div>
            )}
            {reviewCount > 0 && (
              <div className="px-2.5 py-1 bg-[#FAF9F6] border border-yellow-100 rounded-full flex items-center gap-1.5">
                <StarIcon className="size-3.5 fill-yellow-400 text-yellow-500" />
                <span className="text-xs font-semibold text-neutral-700">
                  {reviewRating}{" "}
                  <span className="text-neutral-400 font-normal">
                    ({reviewCount})
                  </span>
                </span>
              </div>
            )}
            {postDate && (
              <div className="px-2.5 py-1 bg-neutral-100/80 rounded-full flex items-center gap-1.5">
                <Clock className="size-3.5 text-neutral-500" />
                <span className="text-xs font-medium text-neutral-600">
                  {formatRelativeTime(postDate)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl shadow-card border border-neutral-100 overflow-hidden flex flex-col h-full animate-pulse">
      {/* Header Skeleton */}
      <div className="p-4 flex items-center justify-between border-b border-neutral-50">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-neutral-200 size-9" />
          <div className="flex flex-col gap-1.5">
            <div className="h-3 w-24 bg-neutral-200 rounded-md" />
            <div className="h-2 w-16 bg-neutral-100 rounded-md" />
          </div>
        </div>
        <div className="size-5 bg-neutral-100 rounded-full" />
      </div>

      {/* Media Body Skeleton */}
      <div className="relative aspect-[4/3] w-full bg-neutral-200" />

      {/* Footer Skeleton */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 gap-3">
        <div className="h-5 w-3/4 bg-neutral-200 rounded-md" />
        <div className="h-5 w-1/2 bg-neutral-100 rounded-md" />

        <div className="flex gap-2 mt-auto pt-2">
          <div className="h-6 w-20 bg-neutral-100 rounded-full" />
          <div className="h-6 w-16 bg-neutral-100 rounded-full" />
        </div>
      </div>
    </div>
  );
};
