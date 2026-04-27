import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import {
    HiOutlineHome, HiOutlineGlobeAlt, HiOutlineUser,
    HiOutlineChartBar, HiOutlineCollection, HiOutlineUsers, HiOutlineOfficeBuilding,
    HiOutlineLogout, HiOutlineMenu, HiOutlineX, HiOutlineColorSwatch, HiOutlineCheck
} from 'react-icons/hi'

export default function Layout() {
    const { user, logout } = useAuth()
    const { theme, setTheme, themes } = useTheme()
    const navigate = useNavigate()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024)
    const [showThemePanel, setShowThemePanel] = useState(false)
    const [showProfileMenu, setShowProfileMenu] = useState(false)

    // Track screen size
    useEffect(() => {
        const handler = () => {
            const mobile = window.innerWidth < 1024
            setIsMobile(mobile)
            if (!mobile) setSidebarOpen(false)
        }
        window.addEventListener('resize', handler)
        return () => window.removeEventListener('resize', handler)
    }, [])

    // Lock body scroll when mobile sidebar open
    useEffect(() => {
        if (sidebarOpen && isMobile) {
            document.body.style.overflow = 'hidden'
            return () => { document.body.style.overflow = '' }
        }
    }, [sidebarOpen, isMobile])

    // Close dropdowns on outside click
    useEffect(() => {
        const handler = (e) => {
            if (!e.target.closest('[data-profile-menu]')) setShowProfileMenu(false)
            if (!e.target.closest('[data-theme-panel]')) setShowThemePanel(false)
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const handleLogout = async () => { setShowProfileMenu(false); await logout(); navigate('/login') }

    const userLinks = [
        { to: '/', icon: HiOutlineHome, label: 'Dashboard' },
        { to: '/services', icon: HiOutlineGlobeAlt, label: 'Semua Layanan' },
        { to: '/profile', icon: HiOutlineUser, label: 'Profil' },
    ]

    const adminLinks = [
        { to: '/admin', icon: HiOutlineChartBar, label: 'Statistik' },
        { to: '/admin/services', icon: HiOutlineCollection, label: 'Kelola Layanan' },
        { to: '/admin/divisions', icon: HiOutlineOfficeBuilding, label: 'Kelola Divisi' },
        { to: '/admin/users', icon: HiOutlineUsers, label: 'Kelola User' },
    ]

    const navItemStyle = (isActive) => ({
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '8px 12px', borderRadius: '8px',
        fontSize: '13px', fontWeight: '500',
        textDecoration: 'none',
        transition: 'all 0.15s',
        color: isActive ? '#fff' : 'var(--text-secondary)',
        backgroundColor: isActive ? '#0F2B5B' : 'transparent',
    })

    const sectionLabel = {
        fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em',
        fontWeight: '600', color: 'var(--text-tertiary)',
        padding: '0 12px', marginTop: '16px', marginBottom: '6px',
    }

    const themeColors = {
        light: { bg: '#F8F9FC', border: '#E5E7EB' },
        dark: { bg: '#0B0F1A', border: '#1F2A42' },
        ocean: { bg: '#0C4A6E', border: '#0EA5E9' },
        forest: { bg: '#14532D', border: '#22C55E' },
        sunset: { bg: '#7C2D12', border: '#F97316' },
    }

    const closeSidebar = () => setSidebarOpen(false)

    // ---- Profile dropdown button (shared) ----
    const profileButton = (
        <div data-profile-menu style={{ position: 'relative' }}>
            <button
                onClick={() => setShowProfileMenu(s => !s)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '4px 8px 4px 4px', borderRadius: '10px',
                    border: '1.5px solid var(--border)', cursor: 'pointer',
                    backgroundColor: 'var(--bg-card)', transition: 'all 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-tertiary)'}
                onMouseLeave={e => {
                    if (!showProfileMenu) e.currentTarget.style.borderColor = 'var(--border)'
                }}
            >
                <div style={{
                    width: '30px', height: '30px', borderRadius: '8px',
                    backgroundColor: '#0F2B5B', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: '700', flexShrink: 0,
                }}>{user?.username?.[0]?.toUpperCase()}</div>
                <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)', lineHeight: 1.2, maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.username}</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'capitalize', lineHeight: 1.2 }}>{user?.role}</div>
                </div>
            </button>

            {/* Profile dropdown */}
            {showProfileMenu && (
                <div style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 6px)',
                    width: '200px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: '0 12px 40px -8px rgba(0, 0, 0, 0.2)',
                    zIndex: 100,
                    overflow: 'hidden',
                    animation: 'modalPanelIn 0.15s ease-out both',
                }}>
                    {/* User info */}
                    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{user?.username}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{user?.email}</div>
                    </div>
                    {/* Actions */}
                    <div style={{ padding: '6px' }}>
                        <button onClick={() => { setShowProfileMenu(false); navigate('/profile') }}
                            style={menuItemStyle}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                            <HiOutlineUser style={{ width: '16px', height: '16px' }} />
                            <span>Profil Saya</span>
                        </button>
                        <button onClick={handleLogout}
                            style={{ ...menuItemStyle, color: '#EF4444' }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.08)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                            <HiOutlineLogout style={{ width: '16px', height: '16px' }} />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )

    // ---- Sidebar content ----
    const sidebarContent = (
        <>
            {/* Logo */}
            <div style={{
                height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0 16px', borderBottom: '1px solid var(--border)', flexShrink: 0,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '32px', height: '32px', borderRadius: '8px',
                        backgroundColor: '#0F2B5B', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: '700', fontSize: '14px',
                    }}>P</div>
                    <div>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', lineHeight: 1 }}>Portal</div>
                        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', lineHeight: 1, marginTop: '2px' }}>Polibatam</div>
                    </div>
                </div>
                {isMobile && (
                    <button onClick={closeSidebar}
                        style={{ padding: '6px', color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
                        <HiOutlineX style={{ width: '20px', height: '20px' }} />
                    </button>
                )}
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 10px' }}>
                <p style={sectionLabel}>Menu</p>
                {userLinks.map(link => (
                    <NavLink key={link.to} to={link.to} end
                        style={({ isActive }) => navItemStyle(isActive)}
                        onClick={closeSidebar}>
                        <link.icon style={{ width: '18px', height: '18px', flexShrink: 0 }} />
                        <span>{link.label}</span>
                    </NavLink>
                ))}

                {user?.role === 'admin' && (
                    <>
                        <div style={{ margin: '12px', borderTop: '1px solid var(--border)' }} />
                        <p style={sectionLabel}>Admin</p>
                        {adminLinks.map(link => (
                            <NavLink key={link.to} to={link.to} end
                                style={({ isActive }) => navItemStyle(isActive)}
                                onClick={closeSidebar}>
                                <link.icon style={{ width: '18px', height: '18px', flexShrink: 0 }} />
                                <span>{link.label}</span>
                            </NavLink>
                        ))}
                    </>
                )}
            </nav>

            {/* Bottom: Theme Selector */}
            <div style={{ padding: '10px', borderTop: '1px solid var(--border)', flexShrink: 0 }} data-theme-panel>
                {/* Theme toggle button */}
                <button onClick={() => setShowThemePanel(s => !s)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
                        padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                        fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)',
                        backgroundColor: showThemePanel ? 'var(--bg-input)' : 'transparent',
                        transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                    onMouseLeave={e => {
                        if (!showThemePanel) e.currentTarget.style.backgroundColor = 'transparent'
                    }}>
                    <HiOutlineColorSwatch style={{ width: '18px', height: '18px' }} />
                    <span>Tema</span>
                    <span style={{
                        marginLeft: 'auto', fontSize: '11px', 
                        padding: '2px 8px', borderRadius: '100px',
                        backgroundColor: 'var(--primary-subtle)', color: 'var(--primary)',
                        fontWeight: '500',
                    }}>{themes[theme]?.name}</span>
                </button>

                {/* Theme panel (expandable) */}
                {showThemePanel && (
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px',
                        padding: '10px 8px 4px 8px',
                        animation: 'modalPanelIn 0.15s ease-out both',
                    }}>
                        {Object.entries(themes).map(([key, t]) => {
                            const isActive = theme === key
                            const colors = themeColors[key]
                            return (
                                <button key={key} onClick={() => { setTheme(key); setShowThemePanel(false) }}
                                    title={t.name}
                                    style={{
                                        position: 'relative',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                                        padding: '8px 4px', borderRadius: '8px', cursor: 'pointer',
                                        border: isActive ? '2px solid var(--accent)' : '1.5px solid var(--border)',
                                        backgroundColor: isActive ? 'var(--primary-subtle)' : 'var(--bg-card)',
                                        transition: 'all 0.15s',
                                    }}
                                    onMouseEnter={e => {
                                        if (!isActive) e.currentTarget.style.borderColor = 'var(--text-tertiary)'
                                    }}
                                    onMouseLeave={e => {
                                        if (!isActive) e.currentTarget.style.borderColor = 'var(--border)'
                                    }}
                                >
                                    <div style={{
                                        width: '24px', height: '24px', borderRadius: '50%',
                                        background: colors.bg,
                                        border: `2px solid ${colors.border}`,
                                    }} />
                                    <span style={{ fontSize: '9px', fontWeight: '500', color: 'var(--text-secondary)', lineHeight: 1 }}>{t.name}</span>
                                    {isActive && (
                                        <div style={{
                                            position: 'absolute', top: '-4px', right: '-4px',
                                            width: '14px', height: '14px', borderRadius: '50%',
                                            backgroundColor: 'var(--accent)', color: '#fff',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <HiOutlineCheck style={{ width: '8px', height: '8px' }} />
                                        </div>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>
        </>
    )

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg)' }}>

            {/* ====== MOBILE: Overlay + Sidebar Drawer ====== */}
            {isMobile && sidebarOpen && (
                <>
                    <div
                        onClick={closeSidebar}
                        style={{
                            position: 'fixed',
                            top: 0, left: 0, right: 0, bottom: 0,
                            zIndex: 998,
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            backdropFilter: 'blur(2px)',
                            WebkitBackdropFilter: 'blur(2px)',
                            animation: 'modalOverlayIn 0.2s ease-out both',
                        }}
                    />
                    <aside style={{
                        position: 'fixed',
                        top: 0, left: 0, bottom: 0,
                        width: '280px',
                        zIndex: 999,
                        backgroundColor: 'var(--bg-sidebar)',
                        borderRight: '1px solid var(--border)',
                        display: 'flex', flexDirection: 'column',
                        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.15)',
                        animation: 'sidebarSlideIn 0.25s ease-out both',
                    }}>
                        {sidebarContent}
                    </aside>
                </>
            )}

            {/* ====== DESKTOP: Static Sidebar ====== */}
            {!isMobile && (
                <aside style={{
                    position: 'sticky', top: 0, height: '100vh',
                    width: '260px', flexShrink: 0,
                    backgroundColor: 'var(--bg-sidebar)',
                    borderRight: '1px solid var(--border)',
                    display: 'flex', flexDirection: 'column',
                }}>
                    {sidebarContent}
                </aside>
            )}

            {/* ====== Main Content ====== */}
            <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                {/* Top Header Bar */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    height: '56px', padding: '0 20px',
                    position: 'sticky', top: 0, zIndex: 30,
                    backgroundColor: 'var(--bg-sidebar)',
                    borderBottom: '1px solid var(--border)',
                    flexShrink: 0,
                }}>
                    {/* Left: hamburger (mobile) or empty */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {isMobile && (
                            <button onClick={() => setSidebarOpen(s => !s)}
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    width: '36px', height: '36px', borderRadius: '8px',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'var(--text-secondary)', transition: 'background 0.15s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                                <HiOutlineMenu style={{ width: '20px', height: '20px' }} />
                            </button>
                        )}
                        {isMobile && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{
                                    width: '28px', height: '28px', borderRadius: '7px',
                                    backgroundColor: '#0F2B5B', color: '#fff',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: '700', fontSize: '11px',
                                }}>P</div>
                                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>Portal Polibatam</span>
                            </div>
                        )}
                    </div>

                    {/* Right: profile */}
                    {profileButton}
                </div>

                {/* Content */}
                <div style={{ flex: 1, padding: isMobile ? '24px' : '32px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

const menuItemStyle = {
    display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
    padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
    fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)',
    backgroundColor: 'transparent', transition: 'background 0.15s',
    textAlign: 'left', fontFamily: 'inherit',
}
