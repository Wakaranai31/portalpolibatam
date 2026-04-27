import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (token) {
            authAPI.getProfile()
                .then(res => {
                    setUser(res.data)
                    setLoading(false)
                })
                .catch(() => {
                    localStorage.removeItem('token')
                    setToken(null)
                    setUser(null)
                    setLoading(false)
                })
        } else {
            setLoading(false)
        }
    }, [token])

    const login = async (credentials) => {
        const res = await authAPI.login(credentials)
        localStorage.setItem('token', res.data.token)
        setToken(res.data.token)
        setUser(res.data.user)
        return res.data
    }

    const register = async (data) => {
        const res = await authAPI.register(data)
        localStorage.setItem('token', res.data.token)
        setToken(res.data.token)
        setUser(res.data.user)
        return res.data
    }

    const logout = async () => {
        try {
            await authAPI.logout()
        } catch (e) { /* ignore */ }
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
    }

    const updateUser = (userData) => {
        setUser(userData)
    }

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}
