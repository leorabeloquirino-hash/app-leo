import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AppLayout from './components/layout/AppLayout'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage'
import DashboardPage from './features/dashboard/DashboardPage'
import PlantiosPage from './features/plantios/PlantiosPage'
import PlantioDetailPage from './features/plantios/PlantioDetailPage'
import FichasPage from './features/fichas/FichasPage'
import FichaDetailPage from './features/fichas/FichaDetailPage'
import ProdutosPage from './features/produtos/ProdutosPage'
import FrotaPage from './features/frota/FrotaPage'
import RelatoriosPage from './features/relatorios/RelatoriosPage'

function App() {
  const { user } = useAuthStore()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/plantios" element={<PlantiosPage />} />
          <Route path="/plantios/:id" element={<PlantioDetailPage />} />
          <Route path="/fichas" element={<FichasPage />} />
          <Route path="/fichas/:id" element={<FichaDetailPage />} />
          <Route path="/produtos" element={<ProdutosPage />} />
          <Route path="/frota" element={<FrotaPage />} />
          <Route path="/relatorios" element={<RelatoriosPage />} />
        </Route>
      </Route>

      {/* Redirect */}
      <Route
        path="/"
        element={<Navigate to={user ? '/dashboard' : '/login'} replace />}
      />
    </Routes>
  )
}

export default App
