import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();


  if (!user) return <Navigate to="/login" replace />
  if (adminOnly && user.role !== 'ADMIN') return <Navigate to="/dashboard" replace />
  return children
}

export function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return children
};