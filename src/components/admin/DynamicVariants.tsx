"use client";

import React, { useEffect, useState } from "react";
import { useField, useFormFields } from "@payloadcms/ui";
import type { Attribute } from "../../payload-types";

const DynamicVariants: React.FC = () => {
  const subcategoryField = useFormFields(([fields]) => fields.subcategory);
  const _subVal = subcategoryField?.value;
  const subcategoryId = (
    typeof _subVal === "object" && _subVal !== null
      ? (_subVal as any)?.id || (_subVal as any)?.value
      : _subVal
  ) as string | undefined;

  const { value, setValue } = useField<any>({
    path: "variantsData",
  });

  const variants: any[] = Array.isArray(value) ? value : [];

  const [variantAttributes, setVariantAttributes] = useState<Attribute[]>([]);
  const [loading, setLoading] = useState(false);
  const [newVariant, setNewVariant] = useState<any>({
    sku: "",
    price: 0,
    stock: 0,
    attributes: {},
  });

  const prevSubcategoryId = React.useRef<string | undefined>(subcategoryId);

  useEffect(() => {
    const fetchVariantAttributes = async (id: string) => {
      setLoading(true);
      try {
        const response = await fetch(`/api/categories/${id}?depth=2`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        if (data.variantAttributes && data.variantAttributes.length > 0) {
          setVariantAttributes(data.variantAttributes);
        } else {
          setVariantAttributes([]);
          setValue(null);
        }
      } catch (error) {
        console.error("[DynamicVariants] Fetch failed:", error);
        setVariantAttributes([]);
      } finally {
        setLoading(false);
      }
    };

    if (subcategoryId) {
      if (
        prevSubcategoryId.current &&
        prevSubcategoryId.current !== subcategoryId
      ) {
        setValue(null); // Reset variants when subcategory changes
      }
      prevSubcategoryId.current = subcategoryId;
      fetchVariantAttributes(subcategoryId);
    } else {
      setVariantAttributes([]);
    }
  }, [subcategoryId, setValue]);

  const handleAddVariant = () => {
    // Basic validation
    const sku = newVariant.sku?.trim() || "";
    if (!sku) {
      console.log("[DynamicVariants] Validation failed: SKU is empty", newVariant);
      return alert("SKU is required.");
    }
    const price = Number(newVariant.price);
    const stock = Number(newVariant.stock);
    if (isNaN(price) || price <= 0) return alert("Price must be greater than 0.");
    if (isNaN(stock) || stock < 0) return alert("Stock cannot be negative.");

    const requiredAttrsCount = variantAttributes.length;
    const selectedAttrsCount = Object.keys(newVariant.attributes).length;

    if (selectedAttrsCount < requiredAttrsCount) {
      return alert("Please select all variant attributes.");
    }

    // Check duplicate SKU locally before letting Payload catch it
    const currentVariants = [...variants];
    if (currentVariants.some((v) => String(v.sku).trim() === sku)) {
      return alert(`SKU "${sku}" already exists in this product.`);
    }

    // Check for duplicate attribute combinations
    const newAttrHash = Object.keys(newVariant.attributes).sort().map(k => `${k}:${newVariant.attributes[k]}`).join("|");
    const hasDuplicateCombo = currentVariants.some((v) => {
       const vAttrs = v.attributes || {};
       let vAttrObj = vAttrs;
       if (Array.isArray(vAttrs)) {
           vAttrObj = {};
           vAttrs.forEach((a: any) => {
               if (a?.attribute) {
                 const id = typeof a.attribute === "string" ? a.attribute : a.attribute.id;
                 vAttrObj[id] = a.value;
               }
           });
       }
       const vHash = Object.keys(vAttrObj).sort().map(k => `${k}:${vAttrObj[k]}`).join("|");
       return vHash === newAttrHash;
    });

    if (hasDuplicateCombo) {
      return alert("This exact combination of attributes already exists as a variant.");
    }

    const variantToPush = {
      sku: sku,
      price: price,
      stock: stock,
      attributes: { ...newVariant.attributes },
    };

    console.log(`[DynamicVariants] Adding variant:`, variantToPush);
    currentVariants.push(variantToPush);

    setValue(currentVariants);
    // Reset form but keep attributes selections slightly easier for next
    setNewVariant({ ...newVariant, sku: "" });
  };

  const removeVariant = (index: number) => {
    const updated = [...variants];
    updated.splice(index, 1);
    setValue(updated.length > 0 ? updated : null);
  };

  if (!subcategoryId) return null; // Only show if subcategory is selected

  if (loading)
    return <div style={{ padding: "10px" }}>Loading variants...</div>;

  if (variantAttributes.length === 0) {
    return (
      <div
        style={{
          marginTop: "24px",
          padding: "16px",
          backgroundColor: "var(--theme-elevation-50)",
          border: "1px solid var(--theme-elevation-150)",
          borderRadius: "4px",
        }}
      >
        <p
          style={{
            color: "var(--theme-text-400)",
            fontSize: "0.9rem",
            margin: 0,
          }}
        >
          This subcategory does not support variants. (No variantAttributes
          defined)
        </p>
      </div>
    );
  }

  return (
    <div
      className="dynamic-variants-card"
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
          marginBottom: "16px",
          fontSize: "1rem",
          fontWeight: "bold",
          borderBottom: "1px solid var(--theme-elevation-150)",
          paddingBottom: "12px",
        }}
      >
        Product Variations
      </h4>

      {/* Variant Creation Form */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap",
          alignItems: "flex-end",
          marginBottom: "24px",
          padding: "16px",
          border: "1px dashed var(--theme-elevation-300)",
          borderRadius: "4px",
        }}
      >
        {variantAttributes.map((attr) => (
          <div
            key={attr.id}
            style={{
              display: "flex",
              flexDirection: "column",
              minWidth: "150px",
            }}
          >
            <label style={{ fontSize: "0.85rem", marginBottom: "4px" }}>
              {attr.name}
            </label>
            {attr.fieldType === "select" ? (
              <select
                value={newVariant.attributes[attr.id] || ""}
                onChange={(e) =>
                  setNewVariant({
                    ...newVariant,
                    attributes: {
                      ...newVariant.attributes,
                      [attr.id]: e.target.value,
                    },
                  })
                }
                style={{
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--theme-elevation-250)",
                  backgroundColor: "var(--theme-input-bg)",
                }}
              >
                <option value="">Select...</option>
                {attr.options?.map((opt: any) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={newVariant.attributes[attr.id] || ""}
                onChange={(e) =>
                  setNewVariant({
                    ...newVariant,
                    attributes: {
                      ...newVariant.attributes,
                      [attr.id]: e.target.value,
                    },
                  })
                }
                style={{
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--theme-elevation-250)",
                  backgroundColor: "var(--theme-input-bg)",
                }}
              />
            )}
          </div>
        ))}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "100px",
          }}
        >
          <label style={{ fontSize: "0.85rem", marginBottom: "4px" }}>
            SKU *
          </label>
          <input
            type="text"
            value={newVariant.sku}
            onChange={(e) =>
              setNewVariant({ ...newVariant, sku: e.target.value })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddVariant();
              }
            }}
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--theme-elevation-250)",
              backgroundColor: "var(--theme-input-bg)",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "100px",
          }}
        >
          <label style={{ fontSize: "0.85rem", marginBottom: "4px" }}>
            Price *
          </label>
          <input
            type="number"
            value={newVariant.price}
            onChange={(e) =>
              setNewVariant({ ...newVariant, price: e.target.value })
            }
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--theme-elevation-250)",
              backgroundColor: "var(--theme-input-bg)",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "100px",
          }}
        >
          <label style={{ fontSize: "0.85rem", marginBottom: "4px" }}>
            Stock
          </label>
          <input
            type="number"
            value={newVariant.stock}
            onChange={(e) =>
              setNewVariant({ ...newVariant, stock: e.target.value })
            }
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--theme-elevation-250)",
              backgroundColor: "var(--theme-input-bg)",
            }}
          />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleAddVariant();
          }}
          style={{
            padding: "8px 16px",
            backgroundColor: "var(--theme-elevation-800)",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            height: "35px",
          }}
        >
          Add Variant
        </button>
      </div>

      {/* Existing Variants Table */}
      {variants.length > 0 ? (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.9rem",
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: "1px solid var(--theme-elevation-250)",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "8px" }}>SKU</th>
              {variantAttributes.map((attr) => (
                <th key={attr.id} style={{ padding: "8px" }}>
                  {attr.name}
                </th>
              ))}
              <th style={{ padding: "8px" }}>Price</th>
              <th style={{ padding: "8px" }}>Stock</th>
              <th style={{ padding: "8px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, index) => (
              <tr
                key={index}
                style={{ borderBottom: "1px solid var(--theme-elevation-150)" }}
              >
                <td style={{ padding: "8px" }}>{variant.sku}</td>
                {variantAttributes.map((attr) => {
                  let attrVal = variant.attributes?.[attr.id];
                  if (Array.isArray(variant.attributes)) {
                     const a = variant.attributes.find((a: any) => {
                        const id = typeof a.attribute === "string" ? a.attribute : a.attribute?.id;
                        return id === attr.id;
                     });
                     if (a) attrVal = a.value;
                  }
                  return (
                    <td key={attr.id} style={{ padding: "8px" }}>
                      {attrVal || "-"}
                    </td>
                  );
                })}
                <td style={{ padding: "8px" }}>{variant.price} ETB</td>
                <td style={{ padding: "8px" }}>{variant.stock}</td>
                <td style={{ padding: "8px" }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      removeVariant(index);
                    }}
                    style={{
                      color: "var(--theme-error-400)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "var(--theme-text-400)", fontSize: "0.9rem" }}>
          No variants added yet.
        </p>
      )}
    </div>
  );
};

export default DynamicVariants;
