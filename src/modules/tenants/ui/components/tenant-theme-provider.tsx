"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

interface Props {
  slug: string;
  children: React.ReactNode;
}

/**
 * Converts a hex color into an OKLCH CSS string format for our global theme.
 * Very simple calculation, ideally we'd use a color library like polished or culori,
 * but this serves as a baseline mapping for the prototype.
 */
function hexToOklchString(hex: string): string {
  // We bypass real OKLCH conversion for simplicity by injecting the hex
  // directly if requested or keeping CSS variables clean.
  // Tailwind v4 makes it easy to just map dynamic hex variables.
  return hex;
}

export const TenantThemeProvider = ({ slug, children }: Props) => {
  const trpc = useTRPC();
  const { data: tenant } = useQuery(trpc.tenants.getOne.queryOptions({ slug }));

  useEffect(() => {
    if (tenant?.themeColor) {
      const root = document.documentElement;
      // We set standard hex CSS variables. These can be used in `globals.css`
      // For instance: --brand-primary: var(--tenant-color);
      root.style.setProperty("--brand-primary", tenant.themeColor);
      root.style.setProperty("--bg-app", "#F3F4F6"); // Or adapt based on tenant
    } else {
      // Clean up if no theme
      const root = document.documentElement;
      root.style.removeProperty("--brand-primary");
    }
  }, [tenant]);

  return <>{children}</>;
};
