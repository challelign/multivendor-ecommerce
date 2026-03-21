"use client";
import React from "react";
import { useField, FieldDescription } from "@payloadcms/ui";
import { Label } from "@/components/ui/label";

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

const PriceInputField: React.FC<{ 
  path: string; 
  label?: string; 
  required?: boolean;
  admin?: { description?: string }
}> = ({ path, label, required, admin }) => {
  const { value, setValue, showError, errorMessage } = useField<number>({ path });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove all non-numeric characters except decimals
    const rawValue = e.target.value.replace(/[^0-9.]/g, "");
    
    if (rawValue === "") {
      setValue(null);
      return;
    }

    const numValue = parseFloat(rawValue);
    if (!isNaN(numValue)) {
      setValue(numValue);
    }
  };

  // Format the value with commas for display
  const displayValue = value !== undefined && value !== null 
    ? new Intl.NumberFormat("en-US").format(value) 
    : "";

  return (
    <div className={`field-type number ${showError ? 'error' : ''}`} style={{ marginBottom: '20px' }}>
      {label && (
        <Label 
          style={{ 
            display: "block",
            marginBottom: "6px",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "var(--theme-text-900)"
          }}
        >
          {label}
          {required && <span style={{ color: "var(--theme-error-400)", marginLeft: 4 }}>*</span>}
        </Label>
      )}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={displayValue}
          onChange={handleChange}
          placeholder="0"
          style={inputStyle}
        />
        <div style={{ 
          position: 'absolute', 
          right: '12px', 
          top: '50%', 
          transform: 'translateY(-50%)',
          fontSize: '0.8rem',
          color: 'var(--theme-text-400)',
          pointerEvents: 'none',
          fontWeight: 600
        }}>
          ETB
        </div>
      </div>
      {admin?.description && (
        <div style={{ marginTop: '4px' }}>
          <FieldDescription 
            path={path}
            description={admin.description} 
          />
        </div>
      )}
      {showError && (
        <div 
          style={{ 
            color: 'var(--theme-error-400)', 
            fontSize: '0.8rem', 
            marginTop: '4px' 
          }}
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default PriceInputField;
