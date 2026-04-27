import { Payload, Where } from "payload";
import { Product, Category } from "@/payload-types";

export interface SearchOptions {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  tags?: string[];
  locations?: string[];
  cities?: string[];
  attributes?: string[];
  isFeatured?: boolean;
  isVisible?: boolean;
}

/**
 * Service for product search, filtering, and scoring.
 */
export class ProductService {
  /**
   * Builds a complex Payload Where query based on provided SearchOptions.
   */
  static async buildSearchQuery(
    input: SearchOptions,
    payload: Payload,
    locale: string,
  ): Promise<Where> {
    const where: Where = {};

    // 1. Core visibility: Non-expired and paid/free items
    if (input.isVisible !== false) {
      ProductService.applyVisibilityFilters(where);
    }

    // 2. Search Text & Keyword matching
    if (input.search) {
      // Check if search query matches a category slug directly
      if (!input.category) {
        const categoryMatch = await payload.find({
          collection: "categories",
          where: { slug: { equals: input.search.toLowerCase().trim() } },
          limit: 1,
        });
        if (categoryMatch.docs.length > 0) {
          input.category = categoryMatch.docs[0]?.slug;
        }
      }

      const keywords = input.search
        .split(/\s+/)
        .filter(Boolean)
        .map((k) => k.trim().toLowerCase());

      if (keywords.length > 0) {
        const searchConditions: Where[] = keywords.map((keyword: string) => ({
          or: [
            { name: { like: keyword } },
            { "name.en": { like: keyword } },
            { "name.am": { like: keyword } },
            { searchText: { like: keyword } },
            { searchText: { like: keyword.replace(/(.)\1+/g, "$1") } },
            { "searchKeywords.keyword": { equals: keyword } },
            { "category.name": { like: keyword } },
            { "category.name.en": { like: keyword } },
            { "category.name.am": { like: keyword } },
            { "subcategory.name": { like: keyword } },
            { "location.name": { like: keyword } },
            { "city.name": { like: keyword } },
            { "tags.name": { like: keyword } },
            { "attributesFlattened.value": { like: keyword } },
          ] as Where[],
        }));

        if (!where.and) {
          where.and = searchConditions;
        } else {
          where.and = [...(where.and as Where[]), ...searchConditions];
        }
      }
    }

    // 3. Category & Subcategory Logic
    if (input.category) {
      const catResults = await payload.find({
        collection: "categories",
        limit: 1,
        locale: locale as any,
        where: { slug: { equals: input.category } },
      });

      if (catResults.docs.length > 0) {
        const categoryDoc = catResults.docs[0];
        if (categoryDoc?.parent) {
          (where as any)["subcategory.slug"] = { equals: input.category };
        } else {
          // If top-level category, include all subcategories
          const subcats = await payload.find({
            collection: "categories",
            pagination: false,
            where: { parent: { equals: categoryDoc?.id } },
          });
          const slugs = [categoryDoc?.slug, ...subcats.docs.map((d) => d.slug)];
          (where as any)["category.slug"] = { in: slugs };
        }
      }
    }

    // 4. Filters: Price, Tags, Location
    if (input.minPrice !== undefined || input.maxPrice !== undefined) {
      const priceW: any = {};
      if (input.minPrice !== undefined)
        priceW.greater_than_equal = input.minPrice;
      if (input.maxPrice !== undefined) priceW.less_than_equal = input.maxPrice;
      (where as any).price = priceW;
    }

    if (input.tags?.length) {
      const tagDocs = await payload.find({
        collection: "tags",
        pagination: false,
        where: {
          or: [
            { name: { in: input.tags } },
            { "name.en": { in: input.tags } },
            { "name.am": { in: input.tags } },
          ],
        },
      });
      const tagIds = tagDocs.docs.map((t) => t.id);
      if (tagIds.length > 0) (where as any).tags = { in: tagIds };
    }

    if (input.locations?.length)
      (where as any)["location.slug"] = { in: input.locations };
    if (input.cities?.length)
      (where as any)["city.slug"] = { in: input.cities };
    if (input.isFeatured !== undefined)
      (where as any).isFeatured = { equals: input.isFeatured };

    if (input.attributes?.length) {
      (where as any)["attributesFlattened.value"] = {
        in: input.attributes.map((a) => a.toLowerCase()),
      };
    }

    return where;
  }

  /**
   * Scores products based on relevancy to search string (Post-DB query)
   */
  static scoreProducts(docs: Product[], search?: string): any[] {
    if (!search) return docs;
    const searchLower = search.toLowerCase();

    return docs
      .map((doc: any) => {
        let score = 0;
        const name = typeof doc.name === "string" ? doc.name : "";
        const searchText =
          typeof doc.searchText === "string" ? doc.searchText : "";

        if (name.toLowerCase().includes(searchLower)) score += 10;
        if (searchText.includes(searchLower)) score += 3;
        if (doc.isFeatured) score += 2;
        score += (doc.views || 0) * 0.01;

        if (Array.isArray(doc.searchKeywords)) {
          doc.searchKeywords.forEach((kw: any) => {
            if (searchLower.includes(kw.keyword)) score += kw.weight || 1;
          });
        }

        return { ...doc, score };
      })
      .sort((a, b) => (b.score || 0) - (a.score || 0));
  }

  /**
   * Fetches the most relevant recommendations for a product.
   */
  static async getRecommendations(
    productId: string,
    payload: Payload,
    locale: string,
    limit: number = 4,
    categoryId?: string,
  ): Promise<any[]> {
    const current = (await payload.findByID({
      collection: "products",
      id: productId,
      depth: 1,
      locale: locale as any,
    })) as Product;

    const targetCatId = categoryId || ProductService.getDocId(current.category);
    const subcatId = ProductService.getDocId(current.subcategory);
    const cityId = ProductService.getDocId(current.city);
    const tagIds = ProductService.getDocIds(current.tags as any);

    const where: Where = {
      id: { not_equals: productId },
      or: [
        { subcategory: { equals: subcatId } },
        { category: { equals: targetCatId } },
        { tags: { in: tagIds } },
        { city: { equals: cityId } },
      ],
    };

    ProductService.applyVisibilityFilters(where);

    const candidates = await payload.find({
      collection: "products",
      where,
      limit: 20,
      depth: 1,
      locale: locale as any,
    });

    const currentPrice = typeof current.price === "number" ? current.price : 0;

    const scored = candidates.docs.map((p: any) => {
      let score = 0;
      if (ProductService.getDocId(p.subcategory) === subcatId) score += 5;
      if (ProductService.getDocId(p.category) === targetCatId) score += 3;
      if (ProductService.getDocId(p.city) === cityId) score += 2;
      if (p.isFeatured) score += 2;
      score += (p.views || 0) * 0.01;

      const pTagIds = ProductService.getDocIds(p.tags);
      const commonTags = pTagIds.filter((id) => tagIds.includes(id)).length;
      score += commonTags * 2;

      const pPrice = typeof p.price === "number" ? p.price : 0;
      const priceDiff = Math.abs(pPrice - currentPrice);
      if (priceDiff < 1000) score += 1.5;

      return { ...p, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, limit);
  }

  /**
   * Applies filters to ensure products are active (not expired) and paid/free.
   */
  static applyVisibilityFilters(where: Where, enabled: boolean = true): void {
    if (!enabled) return;

    const now = new Date().toISOString();

    const visibilityConditions: Where[] = [
      {
        or: [
          { expiryDate: { greater_than_equal: now } },
          { expiryDate: { exists: false } }, // treat it as non-expiring, Fallback for items with missing expiry
        ],
      },
      {
        or: [
          { "pricingPlan.price": { equals: 0 } },
          { "pricingPlan.price": { less_than_equal: 0 } }, // Robust check for free
          { "payment.status": { equals: "success" } },
        ],
      },
    ];

    if (!where.and) {
      where.and = visibilityConditions;
    } else {
      where.and = [...(where.and as Where[]), ...visibilityConditions];
    }
  }

  // --- Helpers ---

  private static getDocId(
    doc: string | Category | { id: string } | null | undefined,
  ): string | null {
    if (!doc) return null;
    if (typeof doc === "string") return doc;
    return (doc as any).id || null;
  }

  private static getDocIds(
    docs: (string | { id: string })[] | undefined | null,
  ): string[] {
    if (!docs) return [];
    return docs
      .map((d) => (typeof d === "string" ? d : (d as any).id))
      .filter(Boolean);
  }
}
