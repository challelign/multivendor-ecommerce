import {
  ProductView,
  ProductViewSkeleton,
} from "@/modules/products/ui/views/product-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";

interface Props {
  params: Promise<{ productId: string; slug: string; locale: string }>;
}

const ProductPage = async ({ params }: Props) => {
  const { productId, slug, locale } = await params;
  setRequestLocale(locale);

  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(trpc.tenants.getOne.queryOptions({ slug }));
  return (
    <div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<ProductViewSkeleton />}>
          <ProductView productId={productId} tenantSlug={slug} />
        </Suspense>
      </HydrationBoundary>
    </div>
  );
};

export default ProductPage;
