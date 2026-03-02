import { DEFAULT_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";

interface LocationFilterProps {
  value?: string[] | null;
  onChange: (value: string[]) => void;
}
export const LocationsFilter = ({ value, onChange }: LocationFilterProps) => {
  const trpc = useTRPC();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.locations.getMany.infiniteQueryOptions(
        {
          limit: DEFAULT_LIMIT,
        },
        {
          getNextPageParam: (lastPage) => {
            return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
          },
        },
      ),
    );

  console.log("LOcation", data);
  const onClick = (location: string) => {
    if (value?.includes(location)) {
      onChange(value?.filter((loc) => loc !== location) || []);
    } else {
      onChange([...(value || []), location]);
    }
  };

  return (
    <div className="flex flex-col gap-y-2">
      {isLoading ? (
        <div className="flex items-center justify-center p-4">
          <LoaderIcon className="size-4 animate-spin" />
        </div>
      ) : (
        data?.pages.map((page, pageIndex) =>
          page.docs.map((loc, locIndex) => (
            <div
              key={`${loc.id}-${pageIndex}-${locIndex}`}
              className="flex items-center justify-between cursor-pointer"
              onClick={() => onClick(loc.name)}
            >
              <p className="font-medium">{loc.name}</p>
              <Checkbox
                checked={value?.includes(loc.name)}
                onCheckedChange={() => onClick(loc.name)}
              />
            </div>
          )),
        )
      )}
      {hasNextPage && (
        <button
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
          className="underline font-medium justify-start text-start disabled:opacity-50 cursor-pointer"
        >
          Load more...
        </button>
      )}
    </div>
  );
};
