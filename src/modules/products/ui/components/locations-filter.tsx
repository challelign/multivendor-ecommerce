import { DEFAULT_LIMIT } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface LocationFilterProps {
  value?: string[] | null;
  onChange: (value: string[]) => void;
}
export const LocationsFilter = ({ value, onChange }: LocationFilterProps) => {
  const t = useTranslations("Common");
  const locale = useLocale();
  const trpc = useTRPC();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(
      trpc.locations.getMany.infiniteQueryOptions(
        {
          limit: DEFAULT_LIMIT,
          locale,
        },
        {
          getNextPageParam: (lastPage) => {
            return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
          },
        },
      ),
    );

  console.log("LOcation", data);
  const onClick = (slug: string) => {
    if (value?.includes(slug)) {
      onChange(value?.filter((loc) => loc !== slug) || []);
    } else {
      onChange([...(value || []), slug]);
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
              onClick={() => onClick(loc.slug)}
            >
              <p className="font-medium">{loc.name}</p>
              <Checkbox
                checked={value?.includes(loc.slug)}
                onCheckedChange={() => onClick(loc.slug)}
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
          {t("loadMore")}
        </button>
      )}
    </div>
  );
};
