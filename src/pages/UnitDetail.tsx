import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  Divider,
  LinearProgress,
  Stack,
  Chip,
  Alert,
  Select,
  MenuItem,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ReactApexChart from "react-apexcharts";
import StatusChip from "../components/StatusChip";
import { equipment } from "../data/mockData";

function Gauge({ value }: { value: number }) {
  const color = value >= 70 ? "#c62828" : value >= 40 ? "#ed6c02" : "#2e7d32";
  return (
    <ReactApexChart
      type="radialBar"
      height={220}
      series={[value]}
      options={{
        colors: [color],
        plotOptions: {
          radialBar: {
            hollow: { size: "62%" },
            dataLabels: {
              name: { offsetY: 18, fontSize: "13px", color: "#5b6472" },
              value: { offsetY: -16, fontSize: "30px", fontWeight: 700, color },
            },
          },
        },
        labels: ["Risk Score"],
        stroke: { lineCap: "round" },
      }}
    />
  );
}

export default function UnitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const unit = equipment.find((e) => e.id === id) ?? equipment[0];

  const categories = unit.sensors.map((s) => s.t);
  const lineChart = (
    <ReactApexChart
      type="line"
      height={320}
      series={[
        { name: "Suhu Mesin (°C)", data: unit.sensors.map((s) => s.engineTemp) },
        { name: "Getaran (mm/s)", data: unit.sensors.map((s) => s.vibration) },
        { name: "Tekanan Oli (bar)", data: unit.sensors.map((s) => s.oilPressure) },
      ]}
      options={{
        colors: ["#c62828", "#ed6c02", "#1565c0"],
        chart: { toolbar: { show: false } },
        stroke: { width: 3, curve: "smooth" },
        xaxis: { categories },
        yaxis: [
          { seriesName: "Suhu Mesin (°C)", title: { text: "°C / mm·s⁻¹" } },
          { seriesName: "Getaran (mm/s)", show: false },
          { opposite: true, seriesName: "Tekanan Oli (bar)", title: { text: "bar" } },
        ],
        legend: { position: "top" },
        grid: { borderColor: "#eef2f8" },
        annotations: {
          yaxis: [{ y: 5, borderColor: "#c62828", strokeDashArray: 4, label: { text: "Ambang getaran 5 mm/s", style: { background: "#c62828", color: "#fff" } } }],
        },
      }}
    />
  );

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")} sx={{ mb: 1 }}>
        Kembali ke Fleet
      </Button>

      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2, mb: 1 }}>
        <Typography variant="h4">{unit.id}</Typography>
        <StatusChip status={unit.status} size="medium" />
        <Box sx={{ flexGrow: 1 }} />
        <Select size="small" value={unit.id} onChange={(e) => navigate(`/unit/${e.target.value}`)}>
          {equipment.map((e) => (
            <MenuItem key={e.id} value={e.id}>
              {e.id} — {e.type}
            </MenuItem>
          ))}
        </Select>
      </Box>
      <Typography color="text.secondary" mb={3}>
        {unit.type} · {unit.brand} · {unit.location} · {unit.operatingHours.toLocaleString("id-ID")} jam operasi
      </Typography>

      {unit.status === "critical" && (
        <Alert
          severity="error"
          sx={{ mb: 3, borderRadius: 2 }}
          action={
            <Button color="error" variant="contained" size="small" startIcon={<EventAvailableIcon />} component={Link} to="/scheduler">
              Jadwalkan Maintenance
            </Button>
          }
        >
          <strong>Critical Risk.</strong> Disarankan maintenance sebelum RUL {unit.rulHours} jam habis.
        </Alert>
      )}

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6">AI Risk Prediction</Typography>
              <Gauge value={unit.riskScore} />
              <Divider sx={{ my: 1.5 }} />
              <Stack direction="row" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Remaining Useful Life</Typography>
                <Typography fontWeight={700}>{unit.rulHours} jam</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography color="text.secondary">Availability</Typography>
                <Typography fontWeight={700}>{unit.availability}%</Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tren Sensor / Telematik
              </Typography>
              {lineChart}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Komponen Penyebab Risiko
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Kontribusi tiap komponen terhadap risk score (explainability).
              </Typography>
              <Stack spacing={2}>
                {unit.components.map((c) => (
                  <Box key={c.name}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {c.name}
                      </Typography>
                      <Chip label={`${c.contribution}%`} size="small" variant="outlined"
                        color={c.status === "critical" ? "error" : c.status === "warning" ? "warning" : "success"} />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={c.contribution}
                      sx={{ height: 8, borderRadius: 4 }}
                      color={c.status === "critical" ? "error" : c.status === "warning" ? "warning" : "success"}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: "100%", bgcolor: "#f8fafc" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Alasan Prediksi (AI Explanation)
              </Typography>
              <Typography variant="body2" color="text.secondary" lineHeight={1.8}>
                {unit.reason}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
