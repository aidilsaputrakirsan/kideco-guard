// ============================================================================
// KidecoGuard — Data dummy untuk demo hackathon.
// Catatan: prototype memakai dataset publik (NASA C-MAPSS / UCI AI4I) untuk
// validasi model AI, dan DATA SINTETIS di bawah ini untuk simulasi konteks
// operasional tambang. Sistem TIDAK mengklaim memakai data asli Kideco.
//
// Nanti tinggal diganti hasil dari endpoint backend:
//   GET /api/equipment, POST /api/predict, GET /api/recommendations, dst.
// ============================================================================

export type RiskLevel = "healthy" | "warning" | "critical";

export interface SensorPoint {
  t: string; // jam, mis. "08:00"
  engineTemp: number; // °C
  vibration: number; // mm/s
  oilPressure: number; // bar
  fuelRate: number; // L/jam
}

export interface RiskComponent {
  name: string;
  contribution: number; // % kontribusi terhadap risk score
  status: RiskLevel;
}

export interface Equipment {
  id: string;
  type: "Dump Truck" | "Excavator";
  brand: string;
  capacityTon: number; // kapasitas / ton per muatan
  status: RiskLevel;
  riskScore: number; // 0-100
  rulHours: number; // Remaining Useful Life (jam)
  operatingHours: number;
  availability: number; // %
  location: string;
  sensors: SensorPoint[];
  components: RiskComponent[];
  reason: string; // explainability sederhana
}

const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

function series(
  base: { engineTemp: number; vibration: number; oilPressure: number; fuelRate: number },
  drift: { engineTemp: number; vibration: number; oilPressure: number; fuelRate: number },
): SensorPoint[] {
  return HOURS.map((t, i) => ({
    t,
    engineTemp: +(base.engineTemp + drift.engineTemp * i + (Math.sin(i) * 1.5)).toFixed(1),
    vibration: +(base.vibration + drift.vibration * i + (Math.cos(i) * 0.2)).toFixed(2),
    oilPressure: +(base.oilPressure + drift.oilPressure * i).toFixed(2),
    fuelRate: +(base.fuelRate + drift.fuelRate * i + (Math.sin(i) * 2)).toFixed(1),
  }));
}

export const equipment: Equipment[] = [
  {
    id: "DT-014",
    type: "Dump Truck",
    brand: "Komatsu HD785",
    capacityTon: 91,
    status: "critical",
    riskScore: 87,
    rulHours: 8,
    operatingHours: 18420,
    availability: 71,
    location: "Pit South — Block C",
    sensors: series(
      { engineTemp: 92, vibration: 3.1, oilPressure: 4.2, fuelRate: 58 },
      { engineTemp: 2.4, vibration: 0.32, oilPressure: -0.12, fuelRate: 1.1 },
    ),
    components: [
      { name: "Bearing transmisi", contribution: 42, status: "critical" },
      { name: "Sistem pendingin mesin", contribution: 28, status: "warning" },
      { name: "Pompa oli", contribution: 18, status: "warning" },
      { name: "Sistem hidrolik", contribution: 12, status: "healthy" },
    ],
    reason:
      "Suhu mesin naik bertahap (92→114°C), getaran melewati ambang 5 mm/s, dan tekanan oli turun. Pola ini konsisten dengan degradasi bearing transmisi. RUL diestimasi 8 jam — perlu maintenance sebelum batas.",
  },
  {
    id: "DT-007",
    type: "Dump Truck",
    brand: "Caterpillar 777G",
    capacityTon: 96,
    status: "warning",
    riskScore: 58,
    rulHours: 34,
    operatingHours: 14110,
    availability: 84,
    location: "Pit North — Block A",
    sensors: series(
      { engineTemp: 86, vibration: 2.4, oilPressure: 4.6, fuelRate: 54 },
      { engineTemp: 1.1, vibration: 0.14, oilPressure: -0.05, fuelRate: 0.6 },
    ),
    components: [
      { name: "Sistem rem", contribution: 38, status: "warning" },
      { name: "Filter udara", contribution: 30, status: "warning" },
      { name: "Bearing transmisi", contribution: 20, status: "healthy" },
      { name: "Sistem hidrolik", contribution: 12, status: "healthy" },
    ],
    reason:
      "Tren suhu & getaran masih dalam batas tapi naik perlahan. Indikasi keausan pada sistem rem. Masih aman beroperasi, pantau 24-36 jam ke depan.",
  },
  {
    id: "EX-003",
    type: "Excavator",
    brand: "Hitachi EX2000",
    capacityTon: 12,
    status: "warning",
    riskScore: 49,
    rulHours: 52,
    operatingHours: 9870,
    availability: 88,
    location: "Pit South — Block B",
    sensors: series(
      { engineTemp: 84, vibration: 2.0, oilPressure: 4.8, fuelRate: 62 },
      { engineTemp: 0.9, vibration: 0.1, oilPressure: -0.03, fuelRate: 0.4 },
    ),
    components: [
      { name: "Pin & bushing bucket", contribution: 44, status: "warning" },
      { name: "Sistem hidrolik", contribution: 31, status: "healthy" },
      { name: "Swing motor", contribution: 25, status: "healthy" },
    ],
    reason:
      "Keausan pin & bushing bucket terdeteksi dari pola getaran. RUL masih panjang (52 jam), maintenance bisa dijadwalkan rutin.",
  },
  {
    id: "DT-021",
    type: "Dump Truck",
    brand: "Komatsu HD785",
    capacityTon: 91,
    status: "healthy",
    riskScore: 18,
    rulHours: 210,
    operatingHours: 6320,
    availability: 96,
    location: "Pit North — Block A",
    sensors: series(
      { engineTemp: 82, vibration: 1.6, oilPressure: 5.0, fuelRate: 52 },
      { engineTemp: 0.3, vibration: 0.03, oilPressure: -0.01, fuelRate: 0.2 },
    ),
    components: [
      { name: "Semua sistem", contribution: 100, status: "healthy" },
    ],
    reason: "Seluruh parameter sensor dalam rentang normal. Tidak ada anomali terdeteksi.",
  },
  {
    id: "EX-009",
    type: "Excavator",
    brand: "Caterpillar 6020B",
    capacityTon: 11,
    status: "healthy",
    riskScore: 23,
    rulHours: 175,
    operatingHours: 7740,
    availability: 94,
    location: "Pit South — Block C",
    sensors: series(
      { engineTemp: 83, vibration: 1.8, oilPressure: 4.9, fuelRate: 60 },
      { engineTemp: 0.4, vibration: 0.04, oilPressure: -0.01, fuelRate: 0.3 },
    ),
    components: [{ name: "Semua sistem", contribution: 100, status: "healthy" }],
    reason: "Parameter normal. Operasi stabil.",
  },
  {
    id: "DT-033",
    type: "Dump Truck",
    brand: "Caterpillar 777G",
    capacityTon: 96,
    status: "healthy",
    riskScore: 14,
    rulHours: 240,
    operatingHours: 4120,
    availability: 97,
    location: "Pit North — Block B",
    sensors: series(
      { engineTemp: 81, vibration: 1.5, oilPressure: 5.1, fuelRate: 50 },
      { engineTemp: 0.2, vibration: 0.02, oilPressure: 0, fuelRate: 0.1 },
    ),
    components: [{ name: "Semua sistem", contribution: 100, status: "healthy" }],
    reason: "Unit relatif baru, seluruh parameter optimal.",
  },
];

// ---- Ringkasan fleet ----
export const fleetSummary = {
  total: equipment.length,
  healthy: equipment.filter((e) => e.status === "healthy").length,
  warning: equipment.filter((e) => e.status === "warning").length,
  critical: equipment.filter((e) => e.status === "critical").length,
  avgAvailability: Math.round(
    equipment.reduce((s, e) => s + e.availability, 0) / equipment.length,
  ),
  predictedDowntimeHours: 6, // estimasi downtime jika unit critical breakdown
  activeUnits: 20,
  minUnits: 16,
  spareUnits: 2,
};

// ============================================================================
// Maintenance Scheduler — inti pembeda (production-aware scheduling).
// slot_score = production_loss + risk_penalty + resource_conflict + overdue
// Sistem memilih slot dengan skor PALING KECIL.
// ============================================================================

export interface MaintenanceSlot {
  slot: string;
  targetTon: number;
  targetLevel: "Tinggi" | "Sedang" | "Rendah";
  requiredTrucks: number;
  availableAfter: number; // unit tersedia jika DT-014 di-maintenance
  spareAvailable: boolean;
  productionLoss: number; // ton
  riskPenalty: number;
  resourceConflict: number;
  overduePenalty: number;
  decision: "Dipilih" | "Berisiko" | "Tidak dipilih";
}

export const schedulerInput = {
  unit: "DT-014",
  rulHours: 8,
  maintenanceDurationH: 2,
  truckCapacityPerHour: 80, // ton/jam
  shift: "08.00 – 18.00",
};

function loss(required: number, available: number) {
  return Math.max(0, required - available) * schedulerInput.truckCapacityPerHour * schedulerInput.maintenanceDurationH;
}

export const maintenanceSlots: MaintenanceSlot[] = [
  {
    slot: "10:00 – 12:00",
    targetTon: 1200,
    targetLevel: "Tinggi",
    requiredTrucks: 18,
    availableAfter: 16,
    spareAvailable: false,
    productionLoss: loss(18, 16),
    riskPenalty: 0,
    resourceConflict: 40,
    overduePenalty: 0,
    decision: "Tidak dipilih",
  },
  {
    slot: "12:00 – 14:00",
    targetTon: 1100,
    targetLevel: "Tinggi",
    requiredTrucks: 17,
    availableAfter: 17,
    spareAvailable: false,
    productionLoss: loss(17, 17),
    riskPenalty: 0,
    resourceConflict: 20,
    overduePenalty: 0,
    decision: "Berisiko",
  },
  {
    slot: "14:00 – 16:00",
    targetTon: 800,
    targetLevel: "Sedang",
    requiredTrucks: 14,
    availableAfter: 16,
    spareAvailable: true,
    productionLoss: loss(14, 16),
    riskPenalty: 0,
    resourceConflict: 0,
    overduePenalty: 0,
    decision: "Dipilih",
  },
  {
    slot: "16:00 – 18:00",
    targetTon: 1150,
    targetLevel: "Tinggi",
    requiredTrucks: 18,
    availableAfter: 15,
    spareAvailable: false,
    productionLoss: loss(18, 15),
    riskPenalty: 10, // mendekati batas RUL
    resourceConflict: 40,
    overduePenalty: 15,
    decision: "Tidak dipilih",
  },
];

export const slotScore = (s: MaintenanceSlot) =>
  s.productionLoss + s.riskPenalty + s.resourceConflict + s.overduePenalty;

export const recommendedSlot = maintenanceSlots.find((s) => s.decision === "Dipilih")!;

// ---- Production impact (breakdown vs planned) ----
export const productionImpact = {
  dailyTargetTon: 4800,
  breakdown: { downtimeH: 6, lossTon: 480 },
  planned: { downtimeH: 2, lossTon: 80 },
  get lossAvoidedTon() {
    return this.breakdown.lossTon - this.planned.lossTon;
  },
};
