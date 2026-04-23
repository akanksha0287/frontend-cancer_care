import './App.css'
import { Routes, Route, useLocation } from "react-router-dom"

import Login from "./pages/Login/Login"
import Register from "./pages/Register/Register"
import Dashboard from "./pages/Dashboard/Dashboard"
import Hospitals from "./pages/Hospitals/Hospitals"
import Medicines from "./pages/Medicines/Medicines"
import NGOs from "./pages/NGOs/NGOs"
import Schemes from "./pages/Schemes/Schemes"
import Appointment from "./pages/Appointment/Appointment"
import Sidebar from "./components/Sidebar/Sidebar"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  const location = useLocation();

  return (
    <div style={{ display: "flex" }}>

      {location.pathname !== "/" && <Sidebar />}

      <div style={{
        marginLeft: location.pathname !== "/" ? "240px" : "0",
        width: "100%",
        padding: "20px"
      }}>

        <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route path="/dashboard" element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } />

  <Route path="/hospitals" element={
    <ProtectedRoute>
      <Hospitals />
    </ProtectedRoute>
  } />

  <Route path="/medicines" element={
    <ProtectedRoute>
      <Medicines />
    </ProtectedRoute>
  } />

  <Route path="/ngos" element={
    <ProtectedRoute>
      <NGOs />
    </ProtectedRoute>
  } />

  <Route path="/schemes" element={
    <ProtectedRoute>
      <Schemes />
    </ProtectedRoute>
  } />

  <Route path="/appointment" element={
    <ProtectedRoute>
      <Appointment />
    </ProtectedRoute>
  } />
</Routes>

      </div>
    </div>
  )
}

export default App;