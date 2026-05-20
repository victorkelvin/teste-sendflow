import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LoginPage } from '../pages/auth/Login'
import { RegisterPage } from '../pages/auth/Register'
import { ConnectionsPage } from '../pages/connections/Connections'
import { ContactsPage } from '../pages/contacts/Contacts'
import { MessagesPage } from '../pages/messages/Messages'

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth()
  if (loading) return null
  return user ? <>{children}</> : <Navigate to="/login" replace />
}

export const AppRouter = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/" element={<PrivateRoute><ConnectionsPage /></PrivateRoute>} />
    <Route path="/connections/:connectionId/contacts" element={<PrivateRoute><ContactsPage /></PrivateRoute>} />
    <Route path="/connections/:connectionId/messages" element={<PrivateRoute><MessagesPage /></PrivateRoute>} />
  </Routes>
)