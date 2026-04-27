import { useState, useEffect } from 'react'
import { adminAPI } from '../services/api'
import { HiOutlineUsers, HiOutlineGlobeAlt, HiOutlineOfficeBuilding, HiOutlineTrendingUp } from 'react-icons/hi'
import { card, badgeWarning, th } from '../styles'

export default function AdminDashboard() {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        adminAPI.getStats().then(res => setStats(res.data)).catch(console.error).finally(() => setLoading(false))
    }, [])

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%' }} className="animate-spin" />
        </div>
    )

    const statCards = [
        { label: 'Total User', value: stats?.total_users || 0, icon: HiOutlineUsers, color: '#3B82F6' },
        { label: 'Total Layanan', value: stats?.total_services || 0, icon: HiOutlineGlobeAlt, color: '#10B981' },
        { label: 'Total Divisi', value: stats?.total_divisions || 0, icon: HiOutlineOfficeBuilding, color: '#8B5CF6' },
    ]

    return (
        <div className="animate-fade-up">
            <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Admin Dashboard</h1>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>Statistik dan ringkasan portal</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                {statCards.map((c, i) => (
                    <div key={i} className="animate-fade-up" style={{ ...card, padding: '20px', animationDelay: `${i * 80}ms` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: `${c.color}14`, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <c.icon style={{ width: '20px', height: '20px' }} />
                            </div>
                            <HiOutlineTrendingUp style={{ width: '16px', height: '16px', color: 'var(--text-tertiary)' }} />
                        </div>
                        <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{c.value}</div>
                        <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-tertiary)', marginTop: '2px' }}>{c.label}</div>
                    </div>
                ))}
            </div>

            <div style={{ ...card, overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                    <h2 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>Layanan Paling Difavoritkan</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead><tr>
                            <td style={{ ...th, textAlign: 'left' }}>#</td>
                            <td style={{ ...th, textAlign: 'left' }}>Layanan</td>
                            <td style={{ ...th, textAlign: 'right' }}>Favorit</td>
                        </tr></thead>
                        <tbody>
                            {stats?.top_favorited?.map((svc, i) => (
                                <tr key={svc.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                                    <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '500', color: 'var(--text-tertiary)' }}>{i + 1}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{svc.name}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{svc.description}</div>
                                    </td>
                                    <td style={{ padding: '12px 16px', textAlign: 'right' }}><span style={badgeWarning}>{svc.favorites_count}</span></td>
                                </tr>
                            ))}
                            {(!stats?.top_favorited || stats.top_favorited.length === 0) && (
                                <tr><td colSpan="3" style={{ padding: '48px', textAlign: 'center', fontSize: '13px', color: 'var(--text-tertiary)' }}>Belum ada data</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
