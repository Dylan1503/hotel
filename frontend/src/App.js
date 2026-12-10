// src/App.js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// ===== CLIENT =====
import Accueil from "./pages/Accueil";
import ChambresDisponibles from "./pages/ChambresDisponibles";
import ChambreDetail from "./pages/ChambreDetail";
import ReservationForm from "./pages/ReservationForm";
import Paiement from "./pages/Paiement";
import PaiementRetour from "./pages/PaiementRetour";
import PaiementSimulation from "./pages/PaiementSimulation";
import Localisation from "./pages/Localisation.js";

// ===== ADMIN =====
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ChambreListe from "./pages/ChambreListe";
import ChambreAjouter from "./pages/ChambreAjouter";
import ChambreModifier from "./pages/ChambreModifier";
import ReservationListe from "./pages/ReservationListe";
import ReservationCreer from "./pages/ReservationCreer";
import ReservationModifier from "./pages/ReservationModifier"; // <-- nouvelle page
import Parametres from "./pages/Parametres";
import ChangerMotDePasse from "./pages/ChangerMotDePasse";
import ProtectedRoute from "./components/ProtectedRoute";
import { HotelConfigProvider } from "./context/HotelConfigContext";

function App() {
  return (
    <HotelConfigProvider>
    <Routes>
      {/* ================= CLIENT ================= */}
      <Route path="/" element={<Accueil />} />
      <Route path="/chambres" element={<ChambresDisponibles />} />
      <Route path="/chambres/:id" element={<ChambreDetail />} />
      <Route path="/reservation/:id" element={<ReservationForm />} />
      <Route path="/paiement/:id" element={<Paiement />} />
      <Route path="/paiement/retour" element={<PaiementRetour />} />
      <Route path="/paiement/simulation/:transactionId" element={<PaiementSimulation />} />
      <Route path="/localisation" element={<Localisation />} />

      {/* ================= ADMIN ================= */}
      <Route path="/admin" element={<AdminLogin />} />
      
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Gestion chambres */}
      <Route
        path="/admin/chambres"
        element={
          <ProtectedRoute>
            <ChambreListe />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/chambres/ajouter"
        element={
          <ProtectedRoute>
            <ChambreAjouter />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/chambres/modifier/:id"
        element={
          <ProtectedRoute>
            <ChambreModifier />
          </ProtectedRoute>
        }
      />

      {/* Gestion réservations */}
      <Route
        path="/admin/reservations"
        element={
          <ProtectedRoute>
            <ReservationListe />
          </ProtectedRoute>
        }
      />

      {/* Nouvelle réservation (saisie admin) */}
      <Route
        path="/admin/reservations/nouvelle"
        element={
          <ProtectedRoute>
            <ReservationCreer />
          </ProtectedRoute>
        }
      />

      {/* Modifier une réservation */}
      <Route
        path="/admin/reservations/modifier/:id"
        element={
          <ProtectedRoute>
            <ReservationModifier />
          </ProtectedRoute>
        }
      />

      {/* Paramètres de l'hôtel */}
      <Route
        path="/admin/parametres"
        element={
          <ProtectedRoute>
            <Parametres />
          </ProtectedRoute>
        }
      />

      {/* Changer son mot de passe */}
      <Route
        path="/admin/mot-de-passe"
        element={
          <ProtectedRoute>
            <ChangerMotDePasse />
          </ProtectedRoute>
        }
      />

      {/* Tout le reste redirige vers l’accueil client */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </HotelConfigProvider>
  );
}

export default App;
