// src/App.jsx — REPLACE FILE LAMA ANDA
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'



import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Home from './pages/Home'
import Tracking from './pages/Tracking'
import History from './pages/History'
import Profil from "./pages/Profile";
import Admin from './pages/Admin'

// Wrapper proteksi route — redirect ke /login kalau belum auth
function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontFamily: 'Poppins, sans-serif', color: '#1565C0'
      }}>
        Memuat...
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes */}
        <Route path="/home"     element={<Protected><Home /></Protected>} />
        <Route path="/tracking" element={<Protected><Tracking /></Protected>} />
        <Route path="/history"  element={<Protected><History /></Protected>} />
        <Route path="/profil"   element={<Protected><Profil /></Protected>} />

        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
