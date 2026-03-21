"use client";
import React from "react";
import { formatCurrency } from "@/lib/utils";

const PriceCell: React.FC<{ value: number }> = ({ value }) => {
  if (typeof value !== "number") return null;
  
  return (
    <span className="font-medium text-neutral-900">
      {formatCurrency(value)}
    </span>
  );
};

export default PriceCell;
