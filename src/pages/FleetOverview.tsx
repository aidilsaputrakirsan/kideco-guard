import { useNavigate } from "react-router-dom";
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
  LinearProgress,
  Button,
  Alert,
  Chip,
} from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/WarningAmber";
import ErrorIcon from "@mui/icons-material/ReportProblem";
import SpeedIcon from "@mui/icons-material/Speed";
import TimerIcon from "@mui/icons-material/HourglassBottom";
import ReactApexChart from "react-apexcharts";
import StatCard from "../components/StatCard";
import StatusChip from "../components/StatusChip";
import { equipment, fleetSummary } from "../data/mockData";

export default function FleetOverview() {
  const navigate = useNavigate();
  const f = fleetSummary;

  const donut = {
    series: [f.healthy, f.warning, f.critical],
    options: {
      labels: ["Healthy", "Warning", "Critical"],
      colors: ["#2e7d32", "#ed6c02", "#c62828"],
      legend: { position: "bottom" as const },
      dataLabels: { enabled: false },
      stroke: { width: 0 },
      plotOptions: { pie: { donut: { size: "70%", labels: { show: true, total: { show: true, label: "Total Unit", fontWeight: 700 } } } } },
    },
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Fleet Overview
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Status kesehatan seluruh unit alat berat secara real-time (simulasi).
      </Typography>

      <Alert severity="error" icon={<ErrorIcon />} sx={{ mb: 3, borderRadius: 2 }}
        action={
          <Button color="error" size="small" variant="contained" onClick={() => navigate("/unit/DT-014")}>
            Lihat Detail
          </Button>
        }
      >
        <strong>1 unit Critical Risk:</strong> DT-014 — risk score 87, estimasi RUL 8 jam. Rekomendasi maintenance tersedia di Scheduler.
      </Alert>

      <Grid container spacing={2.5} mb={1}>
        <Grid item xs={6} md={3}>
          <StatCard label="Total Unit" value={f.total} icon={<DirectionsBusIcon />} sub={`${f.activeUnits} unit aktif di fleet`} />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard label="Healthy" value={f.healthy} icon={<CheckCircleIcon />} color="#2e7d32" sub="Operasi normal" />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard label="Warning" value={f.warning} icon={<WarningIcon />} color="#ed6c02" sub="Perlu dipantau" />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard label="Critical" value={f.critical} icon={<ErrorIcon />} color="#c62828" sub="Perlu tindakan" />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard label="Avg Availability" value={f.avgAvailability} unit="%" icon={<SpeedIcon />} color="#0277bd" />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard label="Predicted Downtime" value={f.predictedDowntimeHours} unit="jam" icon={<TimerIcon />} color="#6a1b9a" sub="Jika breakdown tak tertangani" />
        </Grid>
        <Grid item xs={12} md={6}>
          <StatCard label="Kapasitas Cadangan" value={`${f.spareUnits} / ${f.minUnits}`} unit="unit (spare / min)" icon={<DirectionsBusIcon />} color="#00897b" sub="Buffer untuk production-aware scheduling" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} mt={0.5}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Daftar Unit
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Unit</TableCell>
                    <TableCell>Tipe / Brand</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Risk Score</TableCell>
                    <TableCell align="center">RUL (jam)</TableCell>
                    <TableCell>Availability</TableCell>
                    <TableCell />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {equipment.map((e) => (
                    <TableRow key={e.id} hover sx={{ cursor: "pointer" }} onClick={() => navigate(`/unit/${e.id}`)}>
                      <TableCell>
                        <Typography fontWeight={700}>{e.id}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {e.location}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{e.type}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {e.brand}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <StatusChip status={e.status} />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={e.riskScore}
                          size="small"
                          color={e.riskScore >= 70 ? "error" : e.riskScore >= 40 ? "warning" : "success"}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="center">{e.rulHours}</TableCell>
                      <TableCell sx={{ minWidth: 120 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={e.availability}
                            sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                            color={e.availability >= 90 ? "success" : e.availability >= 80 ? "warning" : "error"}
                          />
                          <Typography variant="caption">{e.availability}%</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Button size="small">Detail</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Distribusi Status
              </Typography>
              <ReactApexChart options={donut.options} series={donut.series} type="donut" height={300} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
