export const getId = (field: any): string | null => {
  if (!field) return null;
  return typeof field === "string" ? field : field?.id || null;
};

export const normalizeKeyValueArray = (
  arr: any[],
  keyField: string,
  valueField: string,
): Record<string, string> => {
  const obj: Record<string, string> = {};

  for (const item of arr) {
    if (!item || typeof item !== "object") continue;

    const key = getId(item[keyField]);
    if (!key) continue;

    obj[key] = String(item[valueField] ?? "");
  }

  return obj;
};

export const createAttributeHash = (obj: Record<string, string>) => {
  return Object.keys(obj)
    .sort()
    .map((k) => `${k}:${obj[k]}`)
    .join("|");
};
