import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { MaterialManagementClient } from "@/components/material-management/MaterialManagementClient";

export const metadata: Metadata = constructMetadata({
  title: "Material Management Software Platform | Roacs Corporation",
  description:
    "Enterprise material management and inventory control software engineered by Roacs. Streamline multi-warehouse inventory, procurement flows, and supplier logistics.",
  path: "/material-management",
});

export default function MaterialManagementPage() {
  return <MaterialManagementClient />;
}
