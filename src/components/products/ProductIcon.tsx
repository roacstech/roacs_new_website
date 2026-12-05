import React from "react";
import {
  Boxes,
  GraduationCap,
  Wrench,
  Users,
  TrendingUp,
  Receipt,
} from "lucide-react";
import type { ProductIconName } from "@/data/products";

interface ProductIconProps {
  name: ProductIconName;
  size?: number;
  style?: React.CSSProperties;
  color?: string;
}

export function ProductIcon({ name, size = 18, style, color }: ProductIconProps) {
  switch (name) {
    case "boxes":
      return <Boxes size={size} style={style} color={color} />;
    case "graduation-cap":
      return <GraduationCap size={size} style={style} color={color} />;
    case "wrench":
      return <Wrench size={size} style={style} color={color} />;
    case "users":
      return <Users size={size} style={style} color={color} />;
    case "trending-up":
      return <TrendingUp size={size} style={style} color={color} />;
    case "receipt":
      return <Receipt size={size} style={style} color={color} />;
    default:
      return <Boxes size={size} style={style} color={color} />;
  }
}
