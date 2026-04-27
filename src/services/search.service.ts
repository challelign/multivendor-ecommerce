import { Payload } from "payload";

export class SearchService {
  static async logSearch(query: string, resultCount: number, payload: Payload, userId?: string, tenantId?: string) {
    if (!query || query.trim().length === 0) return;

    try {
      // Basic validation for MongoDB ObjectIDs
      const isValidId = (id: string | undefined) => id && /^[0-9a-fA-F]{24}$/.test(id);

      await payload.create({
        collection: "search-logs",
        data: {
          query: query.trim().toLowerCase(),
          resultCount,
          // Only include relationships if they have valid IDs
          ...(isValidId(userId) ? { user: userId } : {}),
          ...(isValidId(tenantId) ? { tenant: tenantId } : {}),
        },
      });
    } catch (error) {
      console.error("Failed to log search:", error);
    }
  }

  static async getPopularSearches(payload: Payload, limit: number = 10) {
    // This would ideally be an aggregation, but Payload standard find works for simple cases
    // For a real system, we'd use a MongoDB aggregation to group by query
    const logs = await payload.find({
      collection: "search-logs",
      limit: 1000, // Look at last 1000 logs
      sort: "-createdAt",
    });

    const counts: Record<string, number> = {};
    logs.docs.forEach(log => {
      counts[log.query] = (counts[log.query] || 0) + 1;
    });

    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([query]) => query);
  }
}
