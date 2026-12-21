import { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateSoftwareApplicationSchema,
} from "@/lib/metadata";
import { MaterialManagementClient } from "@/components/material-management/MaterialManagementClient";

export const metadata: Metadata = constructMetadata({
  title: "Material Management Software Platform | Roacs Corporation",
  description:
    "Enterprise material management and inventory control software engineered by Roacs. Streamline multi-warehouse inventory, procurement flows, and supplier logistics.",
  path: "/material-management",
});

export default function MaterialManagementPage() {
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: "Material Management Software Platform",
      description:
        "Enterprise material management and inventory control software engineered by Roacs. Streamline multi-warehouse inventory, procurement flows, and supplier logistics.",
      path: "/material-management",
      category: "BusinessApplication",
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Material Management", path: "/material-management" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MaterialManagementClient />
    </>
  );
}
