import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import AdminDashboard from './pages/AdminDashboard'
import MechanicDashboard from './pages/MechanicDashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import BookService from './pages/BookService'
import BookingSuccess from './pages/BookingSuccess'
import Bookings from './pages/Bookings'
import Mechanics from './pages/Mechanics'
import Documents from './pages/Documents'

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
        
      {/* Protected routes - wrapped in Layout (navbar + sidebar) */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Layout><Dashboard /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
      <ProtectedRoute>
      <Layout><AdminDashboard /></Layout>
    </ProtectedRoute>
      } />

      <Route path="/mechanic" element={
      <ProtectedRoute>
        <Layout><MechanicDashboard /></Layout>
      </ProtectedRoute>
      } />
      <Route path="/book" element={
        <ProtectedRoute>
          <Layout><BookService /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/booking-success" element={
        <ProtectedRoute>
          <Layout><BookingSuccess /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/bookings" element={
        <ProtectedRoute>
          <Layout><Bookings /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/mechanics" element={
        <ProtectedRoute>
          <Layout><Mechanics /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/documents" element={
        <ProtectedRoute>
          <Layout><Documents /></Layout>
        </ProtectedRoute>
      } />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
