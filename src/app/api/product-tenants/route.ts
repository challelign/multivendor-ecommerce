import configPromise from "@payload-config";
import { getPayload } from "payload";
// http://localhost:3000/api/product-tenants
export async function GET(request: Request) {
  const payload = await getPayload({
    config: configPromise,
  });

  // const productsNoTenanst = await payload.find({
  //   collection: "tenants",
  //   depth: 1,
  //   where: {
  //     slug: [],
  //   },
  // });

  const productsNoTenanst = await payload.find({
    collection: "products",
    depth: 1,
    limit: 2,
  });
  const total = productsNoTenanst.totalDocs;
  return Response.json({
    total,
    productsNoTenanst,
  });
}
