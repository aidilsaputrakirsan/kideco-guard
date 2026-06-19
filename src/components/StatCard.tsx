import { Card, CardContent, Box, Typography, Avatar } from "@mui/material";
import type { ReactNode } from "react";

interface Props {
  label: string;
  value: ReactNode;
  unit?: string;
  icon: ReactNode;
  color?: string;
  sub?: string;
}

export default function StatCard({ label, value, unit, icon, color = "#1565c0", sub }: Props) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {label}
          </Typography>
          <Avatar sx={{ bgcolor: `${color}14`, color, width: 38, height: 38 }} variant="rounded">
            {icon}
          </Avatar>
        </Box>
        <Box sx={{ mt: 1.5, display: "flex", alignItems: "baseline", gap: 0.5 }}>
          <Typography variant="h4" sx={{ color }}>
            {value}
          </Typography>
          {unit && (
            <Typography variant="body2" color="text.secondary">
              {unit}
            </Typography>
          )}
        </Box>
        {sub && (
          <Typography variant="caption" color="text.secondary">
            {sub}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
