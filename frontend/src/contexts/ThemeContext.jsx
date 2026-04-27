import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { authAPI } from '../services/api'

const ThemeContext = createContext(null)

const themes = {
    light: {
        name: 'Light',
        class: 'light',
    },
    dark: {
        name: 'Dark',
        class: 'dark',
    },
    ocean: {
        name: 'Ocean',
        class: 'dark',
        accent: '#0EA5E9',
    },
    forest: {
        name: 'Forest',
        class: 'dark',
        accent: '#22C55E',
    },
    sunset: {
        name: 'Sunset',
        class: 'dark',
        accent: '#F97316',
    },
}

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState('light')

    useEffect(() => {
        const saved = localStorage.getItem('theme') || 'light'
        setThemeState(saved)
        applyTheme(saved)
    }, [])

    const applyTheme = (themeName) => {
        const t = themes[themeName] || themes.light
        document.body.className = t.class
        if (t.accent) {
            document.documentElement.style.setProperty('--accent', t.accent)
        } else {
            document.documentElement.style.removeProperty('--accent')
        }
    }

    const setTheme = async (themeName) => {
        setThemeState(themeName)
        localStorage.setItem('theme', themeName)
        applyTheme(themeName)
        try {
            await authAPI.updateProfile({ theme_preference: themeName })
        } catch (e) { /* ignore if not logged in */ }
    }

    return (
        <ThemeContext.Provider value={{ theme, setTheme, themes }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme must be used within ThemeProvider')
    return context
}
