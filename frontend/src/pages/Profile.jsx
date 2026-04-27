import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { authAPI } from '../services/api'
import { HiOutlineUser, HiOutlineLockClosed, HiOutlineCheck } from 'react-icons/hi'
import { card, input, btnPrimary, badgePrimary, alertError, alertSuccess, label } from '../styles'
import CustomSelect from '../components/CustomSelect'

export default function Profile() {
    const { user, updateUser } = useAuth()
    const { theme, setTheme, themes } = useTheme()
    const [form, setForm] = useState({ username: user?.username || '', pekerjaan: user?.pekerjaan || '' })
    const [passwordForm, setPasswordForm] = useState({ password: '', password_confirmation: '' })
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const pekerjaanOptions = ['Staff', 'TU', 'Laboran', 'Dosen', 'Teknisi', 'Security', 'Lainnya']

    const handleProfileUpdate = async (e) => {
        e.preventDefault(); setMessage(''); setError(''); setLoading(true)
        try { const res = await authAPI.updateProfile(form); updateUser(res.data.user); setMessage('Profil berhasil diperbarui') }
        catch (err) { setError(err.response?.data?.message || 'Gagal memperbarui profil') }
        finally { setLoading(false) }
    }

    const handlePasswordUpdate = async (e) => {
        e.preventDefault(); setMessage(''); setError('')
        if (passwordForm.password !== passwordForm.password_confirmation) { setError('Password dan konfirmasi tidak cocok'); return }
        setLoading(true)
        try { await authAPI.updateProfile(passwordForm); setPasswordForm({ password: '', password_confirmation: '' }); setMessage('Password berhasil diubah') }
        catch (err) { setError(err.response?.data?.message || 'Gagal mengubah password') }
        finally { setLoading(false) }
    }

    const themeColors = { light: '#F8F9FC', dark: '#0B0F1A', ocean: '#0C4A6E', forest: '#14532D', sunset: '#7C2D12' }
    const sectionTitle = { fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }

    return (
        <div className="animate-fade-up" style={{ maxWidth: '640px', margin: '0 auto' }}>
            <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Profil Saya</h1>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>Kelola informasi akun dan preferensi</p>
            </div>

            {message && <div style={{ ...alertSuccess, marginBottom: '20px' }}>{message}</div>}
            {error && <div style={{ ...alertError, marginBottom: '20px' }}>{error}</div>}

            {/* User card */}
            <div style={{ ...card, padding: '20px', display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', backgroundColor: '#0F2B5B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '700' }}>
                    {user?.username?.[0]?.toUpperCase()}
                </div>
                <div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>{user?.username}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{user?.email}</div>
                    <span style={{ ...badgePrimary, marginTop: '4px', textTransform: 'capitalize' }}>{user?.role}</span>
                </div>
            </div>

            {/* Profile form */}
            <div style={{ ...card, padding: '20px', marginBottom: '16px' }}>
                <h3 style={sectionTitle}><HiOutlineUser style={{ width: '18px', height: '18px', color: 'var(--text-tertiary)' }} /> Informasi Profil</h3>
                <form onSubmit={handleProfileUpdate}>
                    <div style={{ marginBottom: '14px' }}><label style={label}>Username</label><input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} style={input} required /></div>
                    <div style={{ marginBottom: '16px' }}><label style={label}>Pekerjaan</label><CustomSelect value={form.pekerjaan} onChange={(val) => setForm({ ...form, pekerjaan: val })} options={pekerjaanOptions.map(p => ({ value: p, label: p }))} placeholder="Pilih Pekerjaan" /></div>
                    <button type="submit" disabled={loading} style={{ ...btnPrimary, opacity: loading ? 0.5 : 1 }}>Simpan Profil</button>
                </form>
            </div>

            {/* Password form */}
            <div style={{ ...card, padding: '20px', marginBottom: '16px' }}>
                <h3 style={sectionTitle}><HiOutlineLockClosed style={{ width: '18px', height: '18px', color: 'var(--text-tertiary)' }} /> Ubah Password</h3>
                <form onSubmit={handlePasswordUpdate}>
                    <div style={{ marginBottom: '14px' }}><label style={label}>Password Baru</label><input type="password" value={passwordForm.password} onChange={e => setPasswordForm({ ...passwordForm, password: e.target.value })} style={input} placeholder="Min. 8 karakter" required /></div>
                    <div style={{ marginBottom: '16px' }}><label style={label}>Konfirmasi</label><input type="password" value={passwordForm.password_confirmation} onChange={e => setPasswordForm({ ...passwordForm, password_confirmation: e.target.value })} style={input} placeholder="Ulangi password" required /></div>
                    <button type="submit" disabled={loading} style={{ ...btnPrimary, opacity: loading ? 0.5 : 1 }}>Ubah Password</button>
                </form>
            </div>

            {/* Theme */}
            <div style={{ ...card, padding: '20px' }}>
                <h3 style={sectionTitle}>Tema</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                    {Object.entries(themes).map(([key, t]) => (
                        <button key={key} onClick={() => setTheme(key)} style={{
                            position: 'relative', padding: '14px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left',
                            border: theme === key ? '2px solid var(--accent)' : '1.5px solid var(--border)',
                            backgroundColor: theme === key ? 'var(--primary-subtle)' : 'var(--bg-card)',
                            transition: 'all 0.15s',
                        }}>
                            <div style={{ width: '100%', height: '24px', borderRadius: '6px', marginBottom: '10px', background: themeColors[key] || '#333', border: key === 'light' ? '1px solid var(--border)' : 'none' }} />
                            <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{t.name}</div>
                            {theme === key && (
                                <div style={{ position: 'absolute', top: '8px', right: '8px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <HiOutlineCheck style={{ width: '12px', height: '12px' }} />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
