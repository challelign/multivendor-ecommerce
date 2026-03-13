export const dynamic = "force-dynamic";

import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import Footer from "@/modules/home/ui/components/footer";
import { Navbar } from "@/modules/home/ui/components/navbar";
import {
  SearchFilters,
  SearchFiltersSkeleton,
} from "@/modules/home/ui/components/search-filters";
import { Suspense } from "react";

import { setRequestLocale } from "next-intl/server";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}
const Layout = async ({ children, params }: Props) => {
  const { locale } = await params;
  setRequestLocale(locale);
  // this hepls to prefetch the data on server side
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(
    trpc.categories.getMany.queryOptions({ locale }),
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<SearchFiltersSkeleton />}>
          <SearchFilters />
        </Suspense>
      </HydrationBoundary>
      <div className="flex-1 bg-(--bg-app)">{children}</div>
      <Footer />
    </div>
  );
};
export default Layout;
