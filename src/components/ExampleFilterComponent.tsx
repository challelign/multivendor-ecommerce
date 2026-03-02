"use client";

import React, { useState, useEffect } from "react";

// Example Usage of Payload's Local API or REST API to fetch filtered products
// This demonstrates how to query the dynamic fields efficiently. Ensure indexes are added.

export const ExampleFilterComponent: React.FC<{ subcategoryId: string }> = ({
  subcategoryId,
}) => {
  const [products, setProducts] = useState<any[]>([]);
  const [attributes, setAttributes] = useState<any[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    // 1. Fetch available filterable attributes for this subcategory
    const fetchFilters = async () => {
      const res = await fetch(`/api/categories/${subcategoryId}?depth=2`);
      const data = await res.json();

      if (data.attributes) {
        // Only show filterable attributes
        setAttributes(data.attributes.filter((a: any) => a.filterable));
      }
    };
    fetchFilters();
  }, [subcategoryId]);

  useEffect(() => {
    // 2. Fetch products based on selected filters
    const fetchProducts = async () => {
      // Base Query: Must match the subcategory
      let query = `?where[subcategory][equals]=${subcategoryId}&depth=1`;

      // Apply dynamic specification queries
      // Payload allows querying nested arrays.
      // E.g., where[specifications.attribute][equals]=attr_id&where[specifications.value][equals]=16GB

      Object.entries(filters).forEach(([attrId, value]) => {
        if (value) {
          // This requires the specification array to have an element with this attribute ID AND this exact value
          // Important: To do AND queries on the SAME array item in Payload, you often need to use `contains` or structured queries.
          // However, simple exact matches can be structured like this for specific attributes:
          query += `&where[specifications.attribute][equals]=${attrId}&where[specifications.value][equals]=${encodeURIComponent(value)}`;

          // If querying variants:
          // query += `&where[variants.attributes.attribute][equals]=${attrId}&where[variants.attributes.value][equals]=${encodeURIComponent(value)}`;
        }
      });

      const res = await fetch(`/api/products${query}`);
      const data = await res.json();
      setProducts(data.docs || []);
    };

    fetchProducts();
  }, [filters, subcategoryId]);

  const handleFilterChange = (attrId: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [attrId]: value,
    }));
  };

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      {/* Sidebar Filters */}
      <aside style={{ width: "250px" }}>
        <h3>Filters</h3>
        {attributes.map((attr) => (
          <div key={attr.id} style={{ marginBottom: "1rem" }}>
            <label style={{ fontWeight: "bold" }}>{attr.name}</label>

            {attr.fieldType === "select" ? (
              <select
                value={filters[attr.id] || ""}
                onChange={(e) => handleFilterChange(attr.id, e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  marginTop: "0.25rem",
                }}
              >
                <option value="">All</option>
                {attr.options?.map((opt: any) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder={`Filter by ${attr.name}`}
                value={filters[attr.id] || ""}
                onChange={(e) => handleFilterChange(attr.id, e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  marginTop: "0.25rem",
                }}
              />
            )}
          </div>
        ))}
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <h3>Products ({products.length})</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                borderRadius: "8px",
              }}
            >
              <h4>{product.name}</h4>
              <p>{product.price} ETB</p>

              {/* Show matching specs */}
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "#666",
                  marginTop: "0.5rem",
                }}
              >
                {product.specifications
                  ?.slice(0, 3)
                  .map((spec: any, i: number) => (
                    <span key={i} style={{ display: "block" }}>
                      {typeof spec.attribute === "object"
                        ? spec.attribute.name
                        : spec.attribute}
                      : {spec.value}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
