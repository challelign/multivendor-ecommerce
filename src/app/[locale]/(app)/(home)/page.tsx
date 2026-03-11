// "use client";

// import { useTRPC } from "@/trpc/client";
// import { useQuery } from "@tanstack/react-query";

// export default function Home() {
//   const trpc = useTRPC();
//   const { data } = useQuery(trpc.auth.session.queryOptions());
//   return (
//     <div className="p-4">
//       <div className="flex flex-col gap-y-4">
//         <div className="flex flex-col gap-y-2">
//           <h1 className="text-5xl font-semibold">hulubedej</h1>
//           <p className="text-lg">
//             hulubedej is a multi-vendor ecommerce platform <br />
//             User-name: {JSON.stringify(data?.user, null, 2)}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { SearchParams } from "nuqs/server";
import { loadProductFilters } from "@/modules/products/search-params";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { DEFAULT_LIMIT } from "@/constants";

import { setRequestLocale } from "next-intl/server";

interface Props {
  searchParams: Promise<SearchParams>;
  params: Promise<{ locale: string }>;
}
const CategoryPage = async ({ searchParams, params }: Props) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const filters = await loadProductFilters(searchParams);
  // const products = await caller.products.getMany();

  const queryClient = getQueryClient();
  // void queryClient.prefetchQuery(
  //   trpc.products.getMany.queryOptions({ ...filters, category }),
  // );

  await queryClient.prefetchInfiniteQuery(
    trpc.products.getMany.infiniteQueryOptions({
      ...filters,
      limit: DEFAULT_LIMIT,
    }),
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView />
    </HydrationBoundary>
  );
};

export default CategoryPage;
