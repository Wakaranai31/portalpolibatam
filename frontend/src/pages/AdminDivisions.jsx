import { useState, useEffect } from 'react'
import { divisionAPI, adminAPI } from '../services/api'
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineOfficeBuilding, HiOutlineSearch } from 'react-icons/hi'
import { card, input, inputWithIcon, btnPrimary, badgePrimary, label, iconBox } from '../styles'
import Modal from '../components/Modal'
import Pagination from '../components/Pagination'

export default function AdminDivisions() {
    const [divisions, setDivisions] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editItem, setEditItem] = useState(null)
    const [form, setForm] = useState({ name: '', description: '' })
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [meta, setMeta] = useState({})

    useEffect(() => { loadData() }, [page, search])

    const loadData = async () => {
        setLoading(true)
        try {
            const res = await divisionAPI.getAll({ paginate: 1, page, search, per_page: 12 })
            setDivisions(res.data.data)
            setMeta(res.data)
        } catch (e) { }
        finally { setLoading(false) }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editItem) await adminAPI.updateDivision(editItem.id, form)
            else await adminAPI.createDivision(form)
            closeModal(); loadData()
        } catch (e) { alert('Error') }
    }

    const handleDelete = async (id) => { if (!confirm('Hapus divisi?')) return; await adminAPI.deleteDivision(id); loadData() }
    const closeModal = () => { setShowModal(false); setEditItem(null) }

    return (
        <div className="animate-fade-up">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)' }}>Kelola Divisi</h1>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>{meta.total || 0} divisi</p>
                </div>
                <button onClick={() => { setEditItem(null); setForm({ name: '', description: '' }); setShowModal(true) }} style={btnPrimary}>
                    <HiOutlinePlus style={{ width: '16px', height: '16px' }} /> Tambah
                </button>
            </div>

            {/* Search */}
            <div style={{ position: 'relative', marginBottom: '16px' }}>
                <HiOutlineSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-tertiary)' }} />
                <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                    placeholder="Cari divisi..." style={inputWithIcon} />
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
                    <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%' }} className="animate-spin" />
                </div>
            ) : (
                <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                        {divisions.map((div, i) => (
                            <div key={div.id} className="animate-fade-up" style={{ ...card, padding: '18px', transition: 'box-shadow 0.2s, transform 0.2s', animationDelay: `${i * 50}ms` }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'none' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <div style={iconBox('#8B5CF6', 'rgba(139,92,246,0.1)')}><HiOutlineOfficeBuilding style={{ width: '20px', height: '20px' }} /></div>
                                    <div style={{ display: 'flex', gap: '2px' }}>
                                        <button onClick={() => { setEditItem(div); setForm({ name: div.name, description: div.description || '' }); setShowModal(true) }} style={{ padding: '4px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlinePencil style={{ width: '14px', height: '14px' }} /></button>
                                        <button onClick={() => handleDelete(div.id)} style={{ padding: '4px', color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlineTrash style={{ width: '14px', height: '14px' }} /></button>
                                    </div>
                                </div>
                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{div.name}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '10px' }}>{div.description || 'Tidak ada deskripsi'}</div>
                                <span style={badgePrimary}>{div.services_count || 0} layanan</span>
                            </div>
                        ))}
                    </div>

                    {divisions.length === 0 && (
                        <div style={{ ...card, padding: '48px', textAlign: 'center' }}>
                            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Tidak ada divisi</p>
                        </div>
                    )}

                    {/* Pagination */}
                    {meta.last_page > 1 && (
                        <div style={{ ...card, marginTop: '16px' }}>
                            <Pagination meta={meta} onPageChange={setPage} />
                        </div>
                    )}
                </>
            )}

            <Modal open={showModal} onClose={closeModal} title={editItem ? 'Edit Divisi' : 'Tambah Divisi'}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '14px' }}><label style={label}>Nama</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={input} required /></div>
                    <div style={{ marginBottom: '16px' }}><label style={label}>Deskripsi</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ ...input, resize: 'vertical' }} rows="3" /></div>
                    <button type="submit" style={{ ...btnPrimary, width: '100%' }}>{editItem ? 'Simpan' : 'Tambah'}</button>
                </form>
            </Modal>
        </div>
    )
}
