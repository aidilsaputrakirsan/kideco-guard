import { Box, Grid, Typography, Card, CardContent, Alert, Stack, Divider } from "@mui/material";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import SavingsIcon from "@mui/icons-material/Savings";
import FactoryIcon from "@mui/icons-material/Factory";
import ReactApexChart from "react-apexcharts";
import StatCard from "../components/StatCard";
import { productionImpact, recommendedSlot } from "../data/mockData";

export default function ProductionImpact() {
  const p = productionImpact;

  const compareChart = (
    <ReactApexChart
      type="bar"
      height={320}
      series={[{ name: "Estimasi Production Loss (ton)", data: [p.breakdown.lossTon, p.planned.lossTon] }]}
      options={{
        chart: { toolbar: { show: false } },
        colors: ["#c62828", "#2e7d32"],
        plotOptions: { bar: { distributed: true, borderRadius: 8, columnWidth: "45%" } },
        dataLabels: { enabled: true, formatter: (v) => `${v} ton` },
        legend: { show: false },
        xaxis: { categories: ["Breakdown Mendadak", "Planned Maintenance"] },
        grid: { borderColor: "#eef2f8" },
      }}
    />
  );

  const pct = Math.round((p.lossAvoidedTon / p.breakdown.lossTon) * 100);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Production Impact
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Dampak bisnis: membandingkan breakdown mendadak vs planned maintenance pada slot rekomendasi.
      </Typography>

      <Alert severity="success" icon={<SavingsIcon />} sx={{ mb: 3, borderRadius: 2 }}>
        Dengan menjalankan maintenance terjadwal di slot <strong>{recommendedSlot.slot}</strong>, KidecoGuard menyelamatkan
        estimasi <strong>{p.lossAvoidedTon} ton</strong> produksi ({pct}% lebih kecil dibanding breakdown mendadak).
      </Alert>

      <Grid container spacing={2.5} mb={1}>
        <Grid item xs={12} md={3}>
          <StatCard label="Target Produksi Harian" value={p.dailyTargetTon.toLocaleString("id-ID")} unit="ton" icon={<FactoryIcon />} color="#0277bd" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard label="Loss jika Breakdown" value={p.breakdown.lossTon} unit="ton" icon={<TrendingDownIcon />} color="#c62828" sub={`Downtime ~${p.breakdown.downtimeH} jam`} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard label="Loss jika Planned" value={p.planned.lossTon} unit="ton" icon={<TrendingDownIcon />} color="#ed6c02" sub={`Downtime ~${p.planned.downtimeH} jam`} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard label="Production Loss Avoided" value={p.lossAvoidedTon} unit="ton" icon={<SavingsIcon />} color="#2e7d32" sub={`${pct}% terselamatkan`} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} mt={0.5}>
        <Grid item xs={12} md={7}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Breakdown vs Planned Maintenance
              </Typography>
              {compareChart}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ringkasan Skenario Demo
              </Typography>
              <Stack spacing={1.5} divider={<Divider flexItem />} mt={1}>
                <Box>
                  <Typography variant="subtitle2" color="error.main">
                    ❌ Reactive (breakdown mendadak)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Downtime {p.breakdown.downtimeH} jam, kehilangan produksi {p.breakdown.lossTon} ton, biaya perbaikan lebih tinggi.
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="success.main">
                    ✅ Predictive + Production-aware
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Maintenance {p.planned.downtimeH} jam di slot low-impact, kehilangan produksi {p.planned.lossTon} ton.
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: "#e8f5e9", borderRadius: 2 }}>
                  <Typography variant="subtitle2" color="success.dark">
                    💰 Potensi loss avoided: {p.lossAvoidedTon} ton produksi
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
