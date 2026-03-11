import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { SearchParams } from "nuqs/server";
import { loadProductFilters } from "@/modules/products/search-params";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { DEFAULT_LIMIT } from "@/constants";

import { setRequestLocale } from "next-intl/server";

interface Props {
  searchParams: Promise<SearchParams>;
  params: Promise<{ slug: string; locale: string }>;
}

const SlugPage = async ({ searchParams, params }: Props) => {
  const { slug, locale } = await params;
  setRequestLocale(locale);

  const filters = await loadProductFilters(searchParams);

  const queryClient = getQueryClient();

  await queryClient.prefetchInfiniteQuery(
    trpc.products.getMany.infiniteQueryOptions({
      ...filters,
      tenantSlug: slug,
      limit: DEFAULT_LIMIT,
    }),
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView tenantSlug={slug} narrowView />
    </HydrationBoundary>
  );
};

export default SlugPage;
