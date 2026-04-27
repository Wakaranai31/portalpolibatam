import { useState, useEffect } from 'react'
import { adminAPI } from '../services/api'
import { HiOutlineSearch, HiOutlineTrash } from 'react-icons/hi'
import { card, inputWithIcon, th } from '../styles'
import CustomSelect from '../components/CustomSelect'
import Pagination from '../components/Pagination'

export default function AdminUsers() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [meta, setMeta] = useState({})

    useEffect(() => { loadUsers() }, [page, search])

    const loadUsers = async () => {
        setLoading(true)
        try {
            const r = await adminAPI.getUsers({ search, page })
            setUsers(r.data.data)
            setMeta(r.data)
        } catch (e) { }
        finally { setLoading(false) }
    }

    const handleDelete = async (id) => { if (!confirm('Hapus user?')) return; await adminAPI.deleteUser(id); loadUsers() }
    const handleRoleChange = async (id, role) => { await adminAPI.updateUserRole(id, { role }); loadUsers() }

    return (
        <div className="animate-fade-up">
            <div style={{ marginBottom: '20px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)' }}>Kelola User</h1>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>{meta.total || 0} pengguna terdaftar</p>
            </div>

            <div style={{ position: 'relative', marginBottom: '16px' }}>
                <HiOutlineSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-tertiary)' }} />
                <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} placeholder="Cari user..." style={inputWithIcon} />
            </div>

            <div style={{ ...card, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead><tr>
                        <td style={{ ...th, textAlign: 'left' }}>User</td>
                        <td style={{ ...th, textAlign: 'left' }}>Email</td>
                        <td style={{ ...th, textAlign: 'center' }}>Role</td>
                        <td style={{ ...th, textAlign: 'right' }}>Aksi</td>
                    </tr></thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" style={{ padding: '48px', textAlign: 'center' }}>
                                <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%', margin: '0 auto' }} className="animate-spin" />
                            </td></tr>
                        ) : users.map(u => (
                            <tr key={u.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                                <td style={{ padding: '12px 16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0F2B5B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', flexShrink: 0 }}>{u.username?.[0]?.toUpperCase()}</div>
                                        <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{u.username}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-tertiary)' }}>{u.email}</td>
                                <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                                    <CustomSelect
                                        value={u.role}
                                        onChange={(val) => handleRoleChange(u.id, val)}
                                        options={[{ value: 'user', label: 'User' }, { value: 'admin', label: 'Admin' }]}
                                        style={{ fontSize: '12px', padding: '4px 8px', minWidth: '100px' }}
                                    />
                                </td>
                                <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                                    {u.role !== 'admin' && <button onClick={() => handleDelete(u.id)} style={{ padding: '6px', color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px' }}><HiOutlineTrash style={{ width: '16px', height: '16px' }} /></button>}
                                </td>
                            </tr>
                        ))}
                        {!loading && users.length === 0 && <tr><td colSpan="4" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '13px' }}>Tidak ada user</td></tr>}
                    </tbody>
                </table>
                <Pagination meta={meta} onPageChange={setPage} />
            </div>
        </div>
    )
}
