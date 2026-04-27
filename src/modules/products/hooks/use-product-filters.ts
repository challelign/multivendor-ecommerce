import {
  useQueryStates,
  parseAsString,
  parseAsArrayOf,
  parseAsStringLiteral,
} from "nuqs";

// const sortValues = ["newest", "oldest", "default"] as const;
const sortValues = [
  "curated",
  "trending",
  "hot_and_new",
  "price_low_to_high",
  "price_high_to_low",
] as const;

const params = {
  minPrice: parseAsString.withOptions({ clearOnDefault: true }).withDefault(""),
  maxPrice: parseAsString.withOptions({ clearOnDefault: true }).withDefault(""),
  tags: parseAsArrayOf(parseAsString)
    .withOptions({ clearOnDefault: true })
    .withDefault([]),
  sort: parseAsStringLiteral(sortValues).withDefault("curated"),
  locations: parseAsArrayOf(parseAsString)
    .withOptions({ clearOnDefault: true })
    .withDefault([]),
  cities: parseAsArrayOf(parseAsString)
    .withOptions({ clearOnDefault: true })
    .withDefault([]),
  attributes: parseAsArrayOf(parseAsString)
    .withOptions({ clearOnDefault: true })
    .withDefault([]),
  search: parseAsString
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault(""),
};
export const useProductFilters = () => {
  return useQueryStates(params);
};
