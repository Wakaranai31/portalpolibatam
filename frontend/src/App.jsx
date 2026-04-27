import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import AdminServices from './pages/AdminServices'
import AdminUsers from './pages/AdminUsers'
import AdminDivisions from './pages/AdminDivisions'

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth()
    if (loading) return <LoadingScreen />
    if (!user) return <Navigate to="/login" replace />
    return children
}

function AdminRoute({ children }) {
    const { user, loading } = useAuth()
    if (loading) return <LoadingScreen />
    if (!user) return <Navigate to="/login" replace />
    if (user.role !== 'admin') return <Navigate to="/" replace />
    return children
}

function GuestRoute({ children }) {
    const { user, loading } = useAuth()
    if (loading) return <LoadingScreen />
    if (user) return <Navigate to="/" replace />
    return children
}

function LoadingScreen() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-lg font-medium opacity-70">Memuat...</p>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/services" element={<Services />} />
                <Route path="/profile" element={<Profile />} />

                <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                <Route path="/admin/services" element={<AdminRoute><AdminServices /></AdminRoute>} />
                <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
                <Route path="/admin/divisions" element={<AdminRoute><AdminDivisions /></AdminRoute>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
