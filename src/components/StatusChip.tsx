import Chip from "@mui/material/Chip";
import type { RiskLevel } from "../data/mockData";

const map: Record<RiskLevel, { label: string; color: "success" | "warning" | "error" }> = {
  healthy: { label: "Healthy", color: "success" },
  warning: { label: "Warning", color: "warning" },
  critical: { label: "Critical", color: "error" },
};

export default function StatusChip({ status, size = "small" }: { status: RiskLevel; size?: "small" | "medium" }) {
  const m = map[status];
  return <Chip label={m.label} color={m.color} size={size} variant="filled" />;
}
