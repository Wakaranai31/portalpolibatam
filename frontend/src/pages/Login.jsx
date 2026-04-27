import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineArrowRight } from 'react-icons/hi'
import { input, inputWithIcon, btnPrimary, alertError, label } from '../styles'

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await login(form)
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--bg)' }}>
            {/* Left branding panel */}
            <div style={{
                width: '480px', display: 'none', flexDirection: 'column', justifyContent: 'space-between',
                padding: '48px', backgroundColor: '#0F2B5B',
            }} className="lg:!flex">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px', height: '40px', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.15)', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: '700', fontSize: '18px'
                    }}>P</div>
                    <span style={{ fontSize: '16px', fontWeight: '600', color: 'rgba(255,255,255,0.9)' }}>Polibatam</span>
                </div>

                <div>
                    <h1 style={{
                        fontSize: '42px', fontWeight: '700', lineHeight: '1.15',
                        color: '#fff', letterSpacing: '-0.03em', marginBottom: '16px'
                    }}>
                        Portal Layanan Terpadu
                    </h1>
                    <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'rgba(255,255,255,0.55)' }}>
                        Akses seluruh layanan Politeknik Negeri Batam dari satu tempat.
                        Tidak perlu lagi menghafal banyak URL.
                    </p>
                </div>

                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>
                    Politeknik Negeri Batam
                </p>
            </div>

            {/* Right form panel */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '24px',
            }}>
                <div className="animate-fade-up" style={{ width: '100%', maxWidth: '400px' }}>
                    {/* Mobile logo */}
                    <div className="lg:hidden" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '10px',
                            backgroundColor: '#0F2B5B', color: '#fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: '700', fontSize: '18px'
                        }}>P</div>
                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>Portal Polibatam</span>
                    </div>

                    <h2 style={{
                        fontSize: '26px', fontWeight: '700', letterSpacing: '-0.02em',
                        color: 'var(--text-primary)', marginBottom: '4px'
                    }}>Selamat Datang</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px' }}>
                        Masuk ke akun Anda untuk melanjutkan
                    </p>

                    {error && <div style={{ ...alertError, marginBottom: '24px' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={label}>Email</label>
                            <div style={{ position: 'relative' }}>
                                <HiOutlineMail style={{
                                    position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                                    width: '18px', height: '18px', color: 'var(--text-tertiary)'
                                }} />
                                <input
                                    type="email" value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    style={inputWithIcon}
                                    placeholder="nama@polibatam.ac.id"
                                    required autoComplete="email"
                                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)' }}
                                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={label}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <HiOutlineLockClosed style={{
                                    position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                                    width: '18px', height: '18px', color: 'var(--text-tertiary)'
                                }} />
                                <input
                                    type="password" value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    style={inputWithIcon}
                                    placeholder="Masukkan password"
                                    required autoComplete="current-password"
                                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)' }}
                                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                                />
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            style={{ ...btnPrimary, width: '100%', padding: '12px', opacity: loading ? 0.5 : 1 }}>
                            {loading ? 'Memproses...' : 'Masuk'}
                            {!loading && <HiOutlineArrowRight style={{ width: '16px', height: '16px' }} />}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Belum punya akun?{' '}
                        <Link to="/register" style={{ color: 'var(--accent)', fontWeight: '600', textDecoration: 'none' }}>
                            Daftar
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
