import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlineArrowRight } from 'react-icons/hi'
import { input, inputWithIcon, btnPrimary, alertError, label } from '../styles'
import CustomSelect from '../components/CustomSelect'

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        username: '', email: '', password: '', password_confirmation: '', pekerjaan: 'Staff'
    })
    const [error, setError] = useState('')
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const pekerjaanOptions = ['Staff', 'TU', 'Laboran', 'Dosen', 'Teknisi', 'Security', 'Lainnya']

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(''); setErrors({}); setLoading(true)
        try {
            await register(form)
            navigate('/')
        } catch (err) {
            if (err.response?.data?.errors) setErrors(err.response.data.errors)
            setError(err.response?.data?.message || 'Registrasi gagal.')
        } finally { setLoading(false) }
    }

    const FieldError = ({ field }) => errors[field]
        ? <p style={{ fontSize: '12px', color: '#EF4444', marginTop: '4px' }}>{errors[field][0]}</p>
        : null

    const iconStyle = {
        position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
        width: '18px', height: '18px', color: 'var(--text-tertiary)'
    }

    const focusHandler = {
        onFocus: e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)' },
        onBlur: e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' },
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--bg)' }}>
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
                    <h1 style={{ fontSize: '42px', fontWeight: '700', lineHeight: '1.15', color: '#fff', letterSpacing: '-0.03em', marginBottom: '16px' }}>
                        Bergabung Sekarang
                    </h1>
                    <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'rgba(255,255,255,0.55)' }}>
                        Buat akun untuk mengakses dan mengatur layanan Polibatam sesuai kebutuhan Anda.
                    </p>
                </div>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>Politeknik Negeri Batam</p>
            </div>

            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                <div className="animate-fade-up" style={{ width: '100%', maxWidth: '400px' }}>
                    <div className="lg:hidden" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '10px',
                            backgroundColor: '#0F2B5B', color: '#fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: '700', fontSize: '18px'
                        }}>P</div>
                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>Portal Polibatam</span>
                    </div>

                    <h2 style={{ fontSize: '26px', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: '4px' }}>Buat Akun</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px' }}>Isi data berikut untuk membuat akun baru</p>

                    {error && <div style={{ ...alertError, marginBottom: '24px' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        {[
                            { key: 'username', lbl: 'Username', icon: HiOutlineUser, type: 'text', ph: 'johndoe' },
                            { key: 'email', lbl: 'Email', icon: HiOutlineMail, type: 'email', ph: 'nama@polibatam.ac.id' },
                        ].map(f => (
                            <div key={f.key} style={{ marginBottom: '14px' }}>
                                <label style={label}>{f.lbl}</label>
                                <div style={{ position: 'relative' }}>
                                    <f.icon style={iconStyle} />
                                    <input type={f.type} value={form[f.key]}
                                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                        style={inputWithIcon} placeholder={f.ph} required {...focusHandler} />
                                </div>
                                <FieldError field={f.key} />
                            </div>
                        ))}

                        <div style={{ marginBottom: '14px' }}>
                            <label style={label}>Pekerjaan</label>
                            <CustomSelect
                                value={form.pekerjaan}
                                onChange={(val) => setForm({ ...form, pekerjaan: val })}
                                options={pekerjaanOptions.map(p => ({ value: p, label: p }))}
                                placeholder="Pilih Pekerjaan"
                            />
                        </div>

                        {[
                            { key: 'password', lbl: 'Password', ph: 'Min. 8 karakter' },
                            { key: 'password_confirmation', lbl: 'Konfirmasi Password', ph: 'Ulangi password' },
                        ].map(f => (
                            <div key={f.key} style={{ marginBottom: '14px' }}>
                                <label style={label}>{f.lbl}</label>
                                <div style={{ position: 'relative' }}>
                                    <HiOutlineLockClosed style={iconStyle} />
                                    <input type="password" value={form[f.key]}
                                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                        style={inputWithIcon} placeholder={f.ph} required {...focusHandler} />
                                </div>
                                {f.key === 'password' && <FieldError field="password" />}
                            </div>
                        ))}

                        <button type="submit" disabled={loading}
                            style={{ ...btnPrimary, width: '100%', padding: '12px', marginTop: '8px', opacity: loading ? 0.5 : 1 }}>
                            {loading ? 'Mendaftar...' : 'Buat Akun'}
                            {!loading && <HiOutlineArrowRight style={{ width: '16px', height: '16px' }} />}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Sudah punya akun?{' '}
                        <Link to="/login" style={{ color: 'var(--accent)', fontWeight: '600', textDecoration: 'none' }}>Masuk</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
