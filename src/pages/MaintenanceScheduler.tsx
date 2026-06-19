import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Alert,
  AlertTitle,
  Stack,
  Divider,
  Button,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/WorkspacePremium";
import ReactApexChart from "react-apexcharts";
import {
  maintenanceSlots,
  schedulerInput,
  slotScore,
  recommendedSlot,
} from "../data/mockData";

const decisionColor = (d: string): "success" | "warning" | "error" =>
  d === "Dipilih" ? "success" : d === "Berisiko" ? "warning" : "error";

export default function MaintenanceScheduler() {
  const scores = maintenanceSlots.map(slotScore);

  const bar = (
    <ReactApexChart
      type="bar"
      height={300}
      series={[{ name: "slot_score (makin kecil makin baik)", data: scores }]}
      options={{
        chart: { toolbar: { show: false } },
        colors: maintenanceSlots.map((s) => (s.decision === "Dipilih" ? "#2e7d32" : s.decision === "Berisiko" ? "#ed6c02" : "#c62828")),
        plotOptions: { bar: { distributed: true, borderRadius: 6, columnWidth: "55%" } },
        dataLabels: { enabled: true },
        legend: { show: false },
        xaxis: { categories: maintenanceSlots.map((s) => s.slot) },
        grid: { borderColor: "#eef2f8" },
      }}
    />
  );

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Maintenance Scheduler
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Production-aware scheduling — memilih jam maintenance dengan dampak produksi paling kecil. <strong>Inti pembeda KidecoGuard.</strong>
      </Typography>

      <Alert severity="success" icon={<EmojiEventsIcon />} sx={{ mb: 3, borderRadius: 2 }}>
        <AlertTitle sx={{ fontWeight: 700 }}>Rekomendasi: {schedulerInput.unit} → maintenance {recommendedSlot.slot}</AlertTitle>
        Dipilih karena masih sebelum batas RUL ({schedulerInput.rulHours} jam), target produksi lebih rendah ({recommendedSlot.targetTon} ton),
        tersedia unit pengganti, dan estimasi production loss paling kecil ({recommendedSlot.productionLoss} ton).
      </Alert>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Input Scheduler
              </Typography>
              <Stack spacing={1.2} divider={<Divider flexItem />}>
                {[
                  ["Unit berisiko", schedulerInput.unit],
                  ["RUL", `${schedulerInput.rulHours} jam`],
                  ["Durasi maintenance", `${schedulerInput.maintenanceDurationH} jam`],
                  ["Kapasitas / unit", `${schedulerInput.truckCapacityPerHour} ton/jam`],
                  ["Shift kerja", schedulerInput.shift],
                ].map(([k, v]) => (
                  <Stack key={k} direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {k}
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {v}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Box sx={{ mt: 2.5, p: 1.5, bgcolor: "#f4f6fa", borderRadius: 2, border: "1px solid #e3e8ef" }}>
                <Typography variant="caption" color="text.secondary" component="div">
                  <strong>Rumus skor slot:</strong>
                </Typography>
                <Typography variant="caption" component="code" sx={{ display: "block", mt: 0.5, fontFamily: "monospace" }}>
                  slot_score = production_loss + risk_penalty + resource_conflict + overdue_penalty
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                  Sistem memilih slot dengan skor <strong>paling kecil</strong>.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Perbandingan Skor Antar-Slot
              </Typography>
              {bar}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Evaluasi Slot Maintenance
              </Typography>
              <Box sx={{ overflowX: "auto" }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Slot</TableCell>
                      <TableCell>Target Produksi</TableCell>
                      <TableCell align="center">Unit Tersedia</TableCell>
                      <TableCell align="center">Unit Pengganti</TableCell>
                      <TableCell align="right">Production Loss (ton)</TableCell>
                      <TableCell align="right">slot_score</TableCell>
                      <TableCell align="center">Keputusan</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {maintenanceSlots.map((s) => (
                      <TableRow key={s.slot} hover selected={s.decision === "Dipilih"}>
                        <TableCell sx={{ fontWeight: 700 }}>{s.slot}</TableCell>
                        <TableCell>
                          {s.targetTon} ton{" "}
                          <Chip label={s.targetLevel} size="small" variant="outlined"
                            color={s.targetLevel === "Tinggi" ? "error" : s.targetLevel === "Sedang" ? "warning" : "success"} />
                        </TableCell>
                        <TableCell align="center">{s.availableAfter}</TableCell>
                        <TableCell align="center">{s.spareAvailable ? "✅ Ada" : "—"}</TableCell>
                        <TableCell align="right">{s.productionLoss}</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700 }}>{slotScore(s)}</TableCell>
                        <TableCell align="center">
                          <Chip label={s.decision} size="small" color={decisionColor(s.decision)} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
              <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end", gap: 1 }}>
                <Button variant="outlined">Tolak</Button>
                <Button variant="contained" color="success">Setujui Slot {recommendedSlot.slot}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
