"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "@payloadcms/ui";

/**
 * Cache for attribute names to avoid redundant API calls within the same session.
 */
const attributeCache: Record<string, string> = {};

/**
 * JSONAttributesCell Component
 *
 * Formats JSON attribute/variant data into a human-readable string for the list view.
 * Example input: [{"attribute":"69ac...", "value":"i7"}]
 * Example output: "Processor: i7"
 */
const JSONAttributesCell: React.FC<any> = ({ cellData }) => {
  const [formattedData, setFormattedData] = useState<string>("");
  const { i18n } = useTranslation();
  const currentLocale = i18n.language || "en";

  useEffect(() => {
    if (!cellData) {
      setFormattedData("");
      return;
    }

    // Handle both array and string (if JSON is stored as raw string)
    let data = cellData;
    if (typeof cellData === "string") {
      try {
        data = JSON.parse(cellData);
      } catch (e) {
        setFormattedData(cellData); // Fallback to raw string
        return;
      }
    }

    if (!Array.isArray(data)) {
      setFormattedData(String(data));
      return;
    }

    const processData = async () => {
      const parts = await Promise.all(
        data.map(async (item: any) => {
          const attrId = item.attribute;
          const value = item.value;

          if (!attrId) return value;

          const cachedName = attributeCache[attrId];
          if (cachedName) return `${cachedName}: ${value}`;

          let attrName = attrId;
          try {
            const res = await fetch(`/api/attributes/${attrId}?depth=0`);
            if (res.ok) {
              const attrData = await res.json();
              const name = attrData.name;

              // Handle localized name
              if (typeof name === "object" && name !== null) {
                attrName = String(
                  name[currentLocale] ||
                    name["en"] ||
                    Object.values(name)[0] ||
                    attrId,
                );
              } else {
                attrName = String(name || attrId);
              }

              attributeCache[attrId] = attrName;
            }
          } catch (e) {
            // Fallback to ID
          }
          return `${attrName}: ${value}`;
        })
      );
      setFormattedData(parts.join(", "));
    };

    processData();
  }, [cellData, currentLocale]);

  if (!cellData) return null;

  return (
    <div
      style={{
        fontSize: "0.85rem",
        maxWidth: "300px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      }}
      title={formattedData}
    >
      {formattedData || "..."}
    </div>
  );
};

export default JSONAttributesCell;
