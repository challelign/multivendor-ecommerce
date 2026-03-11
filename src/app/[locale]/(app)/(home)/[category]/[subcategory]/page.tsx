import { DEFAULT_LIMIT } from "@/constants";
import { loadProductFilters } from "@/modules/products/search-params";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SearchParams } from "nuqs";

import { setRequestLocale } from "next-intl/server";

interface Props {
  params: Promise<{
    subcategory: string;
    locale: string;
  }>;
  searchParams: Promise<SearchParams>;
}
const CategoryPage = async ({ params, searchParams }: Props) => {
  const { subcategory, locale } = await params;
  setRequestLocale(locale);
  const filters = await loadProductFilters(searchParams);
  // const products = await caller.products.getMany();

  const queryClient = getQueryClient();
  // void queryClient.prefetchQuery(
  //   trpc.products.getMany.queryOptions({ ...filters, category: subcategory }),
  // );

  await queryClient.prefetchInfiniteQuery(
    trpc.products.getMany.infiniteQueryOptions({
      ...filters,
      category: subcategory,
      limit: DEFAULT_LIMIT,
    }),
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView category={subcategory} />
    </HydrationBoundary>
  );
};

export default CategoryPage;
