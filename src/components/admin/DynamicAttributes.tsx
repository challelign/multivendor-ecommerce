"use client";

import React, { useEffect, useState, useRef } from "react";
import { useField, useFormFields, useForm } from "@payloadcms/ui";
import type { Attribute } from "../../payload-types";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "4px",
  border: "1px solid var(--theme-elevation-250)",
  backgroundColor: "var(--theme-input-bg)",
  color: "var(--theme-text)",
  fontSize: "0.9rem",
  boxSizing: "border-box",
};

/**
 * Safely extract a string ID from an attribute field value.
 * Handles: plain string, { id: string }, MongoDB ObjectId (with toHexString), buffer objects.
 */
function toStringId(attr: unknown): string | null {
  if (!attr) return null;
  if (typeof attr === "string") return attr;
  if (typeof attr === "object") {
    const a = attr as any;
    // Payload populated object: { id: '...' }
    if (typeof a.id === "string") return a.id;
    // MongoDB ObjectId with toHexString
    if (typeof a.toHexString === "function") return a.toHexString();
    // ObjectId with toString
    if (typeof a.toString === "function") {
      const s = a.toString();
      if (s.length === 24 && /^[0-9a-f]+$/i.test(s)) return s;
    }
  }
  return null;
}

const DynamicAttributes: React.FC = () => {
  const { dispatchFields } = useForm();

  // ── Watch category & subcategory ──────────────────────────────────────────
  const categoryField = useFormFields(([f]) => f.category);
  const subcategoryField = useFormFields(([f]) => f.subcategory);

  const categoryId = (() => {
    const v = categoryField?.value;
    if (typeof v === "object" && v !== null)
      return (v as any)?.id ?? (v as any)?.value;
    return v as string | undefined;
  })();

  const subcategoryId = (() => {
    const v = subcategoryField?.value;
    if (typeof v === "object" && v !== null)
      return (v as any)?.id ?? (v as any)?.value;
    return v as string | undefined;
  })();

  // ── Payload JSON field — read to restore, write on change ─────────────────
  const { value: savedSpecs, setValue } = useField<any>({
    path: "specificationsData",
  });

  // ── Local UI state ────────────────────────────────────────────────────────
  const [localValues, setLocalValues] = useState<Record<string, string>>({});
  const [attributes, setAttributes] = useState<Attribute[]>([]);
  const [loading, setLoading] = useState(false);

  const prevCategoryId = useRef<string | undefined>(undefined);
  const prevSubcategoryId = useRef<string | undefined>(undefined);

  // ── Build localValues map from a specs array or object ───────────
  const buildLocalValues = (
    specs: unknown,
    attrIds: Set<string>,
  ): Record<string, string> => {
    if (!specs) return {};
    const result: Record<string, string> = {};

    if (Array.isArray(specs)) {
      for (const spec of specs) {
        if (!spec || typeof spec !== "object") continue;
        const id = toStringId((spec as any).attribute);
        // Only restore if this attribute is still valid for the current subcategory
        if (id && attrIds.has(id)) {
          result[id] = String((spec as any).value ?? "");
        }
      }
    } else if (typeof specs === "object") {
       for (const [key, val] of Object.entries(specs)) {
         if (attrIds.has(key)) {
           result[key] = String(val ?? "");
         }
       }
    }
    return result;
  };

  // ── Clear subcategory when category changes ─────────────────────────────-
  useEffect(() => {
    if (
      categoryId &&
      prevCategoryId.current &&
      categoryId !== prevCategoryId.current
    ) {
      dispatchFields({ type: "UPDATE", path: "subcategory", value: null });
      dispatchFields({
        type: "UPDATE",
        path: "specificationsData",
        value: null,
      });
      setLocalValues({});
      setAttributes([]);
      setValue(null);
    }
    prevCategoryId.current = categoryId;
  }, [categoryId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Fetch attributes when subcategory changes ─────────────────────────────
  useEffect(() => {
    if (!subcategoryId) {
      setAttributes([]);
      return;
    }

    const subcategoryChanged =
      prevSubcategoryId.current && prevSubcategoryId.current !== subcategoryId;

    if (subcategoryChanged) {
      setLocalValues({});
      setValue(null);
    }
    prevSubcategoryId.current = subcategoryId;

    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/categories/${subcategoryId}?depth=2`);
        const data = await res.json();
        const fetchedAttrs: Attribute[] = Array.isArray(data.attributes)
          ? data.attributes
          : [];
        setAttributes(fetchedAttrs);

        // Restore saved values only if subcategory didn't change
        if (!subcategoryChanged) {
          const attrIdSet = new Set(fetchedAttrs.map((a) => a.id));
          setLocalValues(buildLocalValues(savedSpecs, attrIdSet));
        }
      } catch (e) {
        console.error("[DynamicAttributes] fetch failed", e);
        setAttributes([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [subcategoryId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handle user input ─────────────────────────────────────────────────────
  const handleChange = (attrId: string, val: string) => {
    const next = { ...localValues, [attrId]: val };
    setLocalValues(next);

    // Write clean plain-object to the JSON field
    const specs: Record<string, string> = {};
    for (const [k, v] of Object.entries(next)) {
      if (v !== "") specs[k] = v;
    }
    setValue(Object.keys(specs).length > 0 ? specs : null);
  };

  // ── Render ────────────────────────────────────────────────────────────────
  if (!subcategoryId) {
    return (
      <div
        style={{
          padding: "12px 16px",
          color: "var(--theme-text-400)",
          fontStyle: "italic",
          fontSize: "0.9rem",
        }}
      >
        Please select a Subcategory to see applicable specifications.
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ padding: "12px 16px", color: "var(--theme-text-400)" }}>
        Loading specifications…
      </div>
    );
  }

  if (attributes.length === 0) {
    return (
      <div
        style={{
          padding: "12px 16px",
          color: "var(--theme-text-400)",
          fontStyle: "italic",
          fontSize: "0.9rem",
        }}
      >
        No specifications defined for this subcategory.
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "24px",
        padding: "24px",
        border: "1px solid var(--theme-elevation-150)",
        borderRadius: "4px",
        backgroundColor: "var(--theme-elevation-50)",
      }}
    >
      <h4
        style={{
          marginBottom: "20px",
          fontSize: "1rem",
          fontWeight: 600,
          borderBottom: "1px solid var(--theme-elevation-150)",
          paddingBottom: "12px",
        }}
      >
        Product Specifications
      </h4>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px 28px",
        }}
      >
        {attributes.map((attr) => {
          const val = localValues[attr.id] ?? "";

          return (
            <div
              key={attr.id}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <label
                htmlFor={`spec-${attr.id}`}
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 500,
                  fontSize: "0.85rem",
                }}
              >
                {attr.name}
                {attr.required && (
                  <span
                    style={{ color: "var(--theme-error-400)", marginLeft: 4 }}
                  >
                    *
                  </span>
                )}
              </label>

              {attr.fieldType === "select" && (
                <select
                  id={`spec-${attr.id}`}
                  value={val}
                  onChange={(e) => handleChange(attr.id, e.target.value)}
                  style={inputStyle}
                >
                  <option value="">Select…</option>
                  {attr.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}

              {(attr.fieldType === "text" ||
                !["select", "number", "textarea", "checkbox"].includes(
                  attr.fieldType,
                )) && (
                <input
                  id={`spec-${attr.id}`}
                  type="text"
                  value={val}
                  onChange={(e) => handleChange(attr.id, e.target.value)}
                  style={inputStyle}
                />
              )}

              {attr.fieldType === "number" && (
                <input
                  id={`spec-${attr.id}`}
                  type="text"
                  inputMode="numeric"
                  value={val}
                  onChange={(e) => handleChange(attr.id, e.target.value)}
                  style={inputStyle}
                />
              )}

              {attr.fieldType === "textarea" && (
                <textarea
                  id={`spec-${attr.id}`}
                  value={val}
                  onChange={(e) => handleChange(attr.id, e.target.value)}
                  style={{
                    ...inputStyle,
                    minHeight: "80px",
                    resize: "vertical",
                  }}
                />
              )}

              {attr.fieldType === "checkbox" && (
                <input
                  id={`spec-${attr.id}`}
                  type="checkbox"
                  checked={val === "true"}
                  onChange={(e) =>
                    handleChange(attr.id, e.target.checked ? "true" : "false")
                  }
                  style={{ width: 20, height: 20, alignSelf: "flex-start" }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DynamicAttributes;
