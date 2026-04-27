"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { ChangeEvent, useEffect, useState } from "react";

interface PriceFiltersProps {
  minPrice?: string | null;
  maxPrice?: string | null;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
}

export const formatAsCurrency = (value: string) => {
  const numericValue = value.replace(/[^0-9.]/g, "");
  const parts = numericValue.split(".");

  const formatedValue =
    parts[0] + (parts.length > 1 ? "." + parts[1]?.slice(0, 2) : "");

  if (!formatedValue) {
    return "";
  }
  const numberValue = parseFloat(formatedValue);

  if (isNaN(numberValue)) {
    return "";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(numberValue);
};

export const PriceFilters = ({
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: PriceFiltersProps) => {
  const t = useTranslations("Common");
  
  const [localMin, setLocalMin] = useState(minPrice || "");
  const [localMax, setLocalMax] = useState(maxPrice || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localMin !== minPrice) {
        onMinPriceChange(localMin);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localMin, minPrice, onMinPriceChange]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localMax !== maxPrice) {
        onMaxPriceChange(localMax);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localMax, maxPrice, onMaxPriceChange]);

  // Update local state when props change (e.g. on clear)
  useEffect(() => {
    setLocalMin(minPrice || "");
    setLocalMax(maxPrice || "");
  }, [minPrice, maxPrice]);

  const handleMinPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/[^0-9.]/g, "");
    setLocalMin(numericValue);
  };

  const handleMaxPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/[^0-9.]/g, "");
    setLocalMax(numericValue);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        <Label className="font-medium text-base" htmlFor="minPrice">
          {t("minPrice")}
        </Label>
        <Input
          type="text"
          placeholder={`0 ${t("etb")}`}
          value={localMin ? formatAsCurrency(localMin) : ""}
          onChange={handleMinPriceChange}
          className="border rounded p-2"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label className="font-medium text-base" htmlFor="maxPrice">
          {t("maxPrice")}
        </Label>
        <Input
          type="text"
          placeholder="∞"
          value={localMax ? formatAsCurrency(localMax) : ""}
          onChange={handleMaxPriceChange}
          className="border rounded p-2"
        />
      </div>
    </div>
  );
};
