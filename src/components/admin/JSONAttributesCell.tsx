"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "@payloadcms/ui";

/** In-module cache to avoid redundant API calls across rows in the same page load */
const attributeCache: Record<string, string> = {};

type AttrPair = { label: string; value: string };

/**
 * JSONAttributesCell
 *
 * Renders specification / variant JSON as compact, readable badge pills.
 * Handles three formats:
 *  - JS object / array  (passed directly from Payload's list view)
 *  - JSON string        (if stored as raw string)
 *  - null / undefined   (renders nothing)
 */
const JSONAttributesCell: React.FC<any> = ({ cellData }) => {
  const [pairs, setPairs] = useState<AttrPair[]>([]);
  const [loading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const currentLocale = i18n.language || "en";

  useEffect(() => {
    if (cellData === null || cellData === undefined || cellData === "") {
      setPairs([]);
      return;
    }

    // Normalize: accept both Array<attribute, value> and {[attrId]: value}
    let data: any = cellData;
    if (typeof cellData === "string") {
      try {
        data = JSON.parse(cellData);
      } catch {
        setPairs([{ label: "", value: cellData }]);
        return;
      }
    }

    let normalized: any[] = [];
    if (Array.isArray(data)) {
      normalized = data;
    } else if (typeof data === "object" && data !== null) {
      // Handle {[attrId]: value}
      normalized = Object.entries(data).map(([attribute, value]) => ({
        attribute,
        value,
      }));
    } else {
      setPairs([{ label: "", value: String(data) }]);
      return;
    }

    if (normalized.length === 0) {
      setPairs([]);
      return;
    }

    setLoading(true);

    const resolve = async () => {
      const resolved = await Promise.all(
        normalized.map(async (item: any): Promise<AttrPair> => {
          const attrId: string = item.attribute ?? "";
          const rawValue = item.value ?? item.label ?? "";
          const value = String(rawValue);

          if (!attrId) return { label: "", value };

          // Use cache when possible
          if (attributeCache[attrId]) {
            return { label: attributeCache[attrId], value };
          }

          try {
            const res = await fetch(`/api/attributes/${attrId}?depth=0`);
            if (res.ok) {
              const attrData = await res.json();
              const name = attrData.name;
              let label = attrId;

              if (typeof name === "object" && name !== null) {
                label =
                  name[currentLocale] ??
                  name["en"] ??
                  Object.values(name)[0] ??
                  attrId;
              } else if (typeof name === "string") {
                label = name || attrId;
              }

              label = String(label);
              attributeCache[attrId] = label;
              return { label, value };
            }
          } catch {
            // fall through to ID
          }

          return { label: attrId, value };
        }),
      );

      setPairs(resolved);
      setLoading(false);
    };

    resolve();
  }, [cellData, currentLocale]);

  if (!cellData) return null;

  if (loading) {
    return (
      <span style={{ fontSize: "0.78rem", color: "#9ca3af" }}>Loading…</span>
    );
  }

  if (pairs.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "4px",
        maxWidth: "320px",
      }}
    >
      {pairs.map((p, i) => (
        <span
          key={i}
          title={p.label ? `${p.label}: ${p.value}` : p.value}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "3px",
            padding: "2px 7px",
            borderRadius: "9999px",
            fontSize: "0.72rem",
            fontWeight: 500,
            lineHeight: "1.5",
            background: "#f3f4f6",
            border: "1px solid #e5e7eb",
            color: "#374151",
            whiteSpace: "nowrap",
            maxWidth: "160px",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {p.label && (
            <span style={{ color: "#6b7280", fontWeight: 400 }}>
              {p.label}:
            </span>
          )}
          <span style={{ color: "#111827" }}>{p.value}</span>
        </span>
      ))}
    </div>
  );
};

export default JSONAttributesCell;
