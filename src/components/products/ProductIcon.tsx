import React from "react";
import {
  Boxes,
  CalendarCheck,
  Wrench,
  Activity,
  ShieldCheck,
  ScanEye,
  Sparkles,
  FileScan,
  Bot,
  BarChart3,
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
    case "calendar-check":
      return <CalendarCheck size={size} style={style} color={color} />;
    case "wrench":
      return <Wrench size={size} style={style} color={color} />;
    case "activity":
      return <Activity size={size} style={style} color={color} />;
    case "shield-check":
      return <ShieldCheck size={size} style={style} color={color} />;
    case "scan-eye":
      return <ScanEye size={size} style={style} color={color} />;
    case "sparkles":
      return <Sparkles size={size} style={style} color={color} />;
    case "file-scan":
      return <FileScan size={size} style={style} color={color} />;
    case "bot":
      return <Bot size={size} style={style} color={color} />;
    case "bar-chart-3":
      return <BarChart3 size={size} style={style} color={color} />;
    default:
      return <Boxes size={size} style={style} color={color} />;
  }
}
