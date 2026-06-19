import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import Layout from "./components/Layout";
import FleetOverview from "./pages/FleetOverview";
import UnitDetail from "./pages/UnitDetail";
import MaintenanceScheduler from "./pages/MaintenanceScheduler";
import ProductionImpact from "./pages/ProductionImpact";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<FleetOverview />} />
            <Route path="/unit/:id" element={<UnitDetail />} />
            <Route path="/scheduler" element={<MaintenanceScheduler />} />
            <Route path="/impact" element={<ProductionImpact />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
