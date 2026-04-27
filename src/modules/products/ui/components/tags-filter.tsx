import { TAGS_FILTER_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";

import { useLocale } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

interface TagsFilterProps {
  value?: string[] | null;
  onChange: (value: string[]) => void;
  counts?: { name: string; count: number }[];
}
export const TagsFilter = ({ value, onChange, counts }: TagsFilterProps) => {
  const trpc = useTRPC();
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.tags.getMany.infiniteQueryOptions(
        {
          limit: TAGS_FILTER_LIMIT,
          locale,
          search: debouncedSearch,
        },
        {
          getNextPageParam: (lastPage) => {
            return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
          },
        },
      ),
    );

  const onClick = (tag: string) => {
    if (value?.includes(tag)) {
      onChange(value?.filter((t) => t !== tag) || []);
    } else {
      onChange([...(value || []), tag]);
    }
  };

  const filteredDocs = data?.pages.flatMap((page) => page.docs) || [];

  return (
    <div className="flex flex-col gap-y-3">
      <div className="relative">
        <input
          type="text"
          placeholder="Search tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-9 px-3 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
        />
      </div>

      <div className="flex flex-col gap-y-2.5">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <LoaderIcon className="size-4 animate-spin text-neutral-300" />
          </div>
        ) : filteredDocs && filteredDocs.length > 0 ? (
          filteredDocs.map((tag) => {
            const count = counts?.find(
              (c: { name: string; count: number }) => c.name === tag.name,
            )?.count;

            return (
              <div
                key={tag.id}
                className="flex items-center justify-between cursor-pointer group"
                onClick={() => onClick(tag.name)}
              >
                <div className="flex items-center gap-2">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors",
                      value?.includes(tag.name)
                        ? "text-primary"
                        : "text-neutral-600 group-hover:text-black",
                    )}
                  >
                    {tag.name}
                  </p>
                  {count !== undefined && (
                    <span className="text-[10px] text-neutral-300 font-bold">
                      {count}
                    </span>
                  )}
                </div>
                <Checkbox
                  checked={value?.includes(tag.name)}
                  onCheckedChange={() => onClick(tag.name)}
                  className="size-4"
                />
              </div>
            );
          })
        ) : (
          <p className="text-xs text-center text-neutral-400 py-2">
            No tags found
          </p>
        )}
      </div>

      {hasNextPage && !searchQuery && (
        <button
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
          className="text-[10px] font-bold text-primary hover:underline disabled:opacity-50 cursor-pointer pt-1"
        >
          Load more...
        </button>
      )}
    </div>
  );
};
