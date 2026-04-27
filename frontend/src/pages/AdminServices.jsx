import { useState, useEffect } from 'react'
import { serviceAPI, divisionAPI, adminAPI } from '../services/api'
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from 'react-icons/hi'
import { card, input, inputWithIcon, btnPrimary, badgePrimary, badgeSuccess, badgeDanger, label, th } from '../styles'
import Modal from '../components/Modal'
import CustomSelect from '../components/CustomSelect'
import Pagination from '../components/Pagination'

export default function AdminServices() {
    const [services, setServices] = useState([])
    const [divisions, setDivisions] = useState([])
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [meta, setMeta] = useState({})
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editItem, setEditItem] = useState(null)
    const [form, setForm] = useState({ name: '', description: '', url: '', division_id: '', is_active: true })

    useEffect(() => { loadDivisions() }, [])
    useEffect(() => { loadServices() }, [page, search])

    const loadDivisions = async () => {
        try { setDivisions((await divisionAPI.getAll()).data) } catch (e) { }
    }

    const loadServices = async () => {
        setLoading(true)
        try {
            const res = await serviceAPI.getAll({ paginate: 1, page, search, per_page: 10 })
            setServices(res.data.data)
            setMeta(res.data)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editItem) await adminAPI.updateService(editItem.id, form)
            else await adminAPI.createService(form)
            closeModal(); loadServices()
        } catch (e) { alert(e.response?.data?.message || 'Error') }
    }

    const handleDelete = async (id) => {
        if (!confirm('Hapus layanan ini?')) return
        await adminAPI.deleteService(id); loadServices()
    }

    const openEdit = (svc) => {
        setEditItem(svc)
        setForm({ name: svc.name, description: svc.description || '', url: svc.url, division_id: svc.division_id, is_active: svc.is_active })
        setShowModal(true)
    }

    const openCreate = () => {
        setEditItem(null)
        setForm({ name: '', description: '', url: '', division_id: divisions[0]?.id || '', is_active: true })
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false); setEditItem(null)
        setForm({ name: '', description: '', url: '', division_id: '', is_active: true })
    }

    return (
        <div className="animate-fade-up">
            {/* Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)' }}>Kelola Layanan</h1>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>{meta.total || 0} layanan terdaftar</p>
                </div>
                <button onClick={openCreate} style={btnPrimary}>
                    <HiOutlinePlus style={{ width: '16px', height: '16px' }} /> Tambah Layanan
                </button>
            </div>

            {/* Search */}
            <div style={{ position: 'relative', marginBottom: '16px' }}>
                <HiOutlineSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-tertiary)' }} />
                <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                    placeholder="Cari layanan..." style={inputWithIcon} />
            </div>

            {/* Table */}
            <div style={{ ...card, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <td style={{ ...th, textAlign: 'left' }}>Layanan</td>
                                <td style={{ ...th, textAlign: 'left' }}>Divisi</td>
                                <td style={{ ...th, textAlign: 'left' }}>URL</td>
                                <td style={{ ...th, textAlign: 'center' }}>Status</td>
                                <td style={{ ...th, textAlign: 'right' }}>Aksi</td>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={{ padding: '48px', textAlign: 'center' }}>
                                    <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%', margin: '0 auto' }} className="animate-spin" />
                                </td></tr>
                            ) : services.map(svc => (
                                <tr key={svc.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-input)'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                                    <td style={{ padding: '12px 16px' }}>
                                        <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{svc.name}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{svc.description}</div>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={badgePrimary}>{svc.division?.name?.split(' - ')[0]}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-tertiary)', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{svc.url}</td>
                                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                                        <span style={svc.is_active ? badgeSuccess : badgeDanger}>
                                            {svc.is_active ? 'Aktif' : 'Nonaktif'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '2px' }}>
                                            <button onClick={() => openEdit(svc)} style={{ padding: '6px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
                                                <HiOutlinePencil style={{ width: '15px', height: '15px' }} />
                                            </button>
                                            <button onClick={() => handleDelete(svc.id)} style={{ padding: '6px', color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
                                                <HiOutlineTrash style={{ width: '15px', height: '15px' }} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {!loading && services.length === 0 && (
                                <tr><td colSpan="5" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '13px' }}>Tidak ada layanan</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <Pagination meta={meta} onPageChange={setPage} />
            </div>

            {/* Modal */}
            <Modal open={showModal} onClose={closeModal} title={editItem ? 'Edit Layanan' : 'Tambah Layanan'} maxWidth="520px">
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '14px' }}>
                        <label style={label}>Nama Layanan</label>
                        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={input} required />
                    </div>
                    <div style={{ marginBottom: '14px' }}>
                        <label style={label}>Deskripsi</label>
                        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={{ ...input, resize: 'vertical' }} rows="2" />
                    </div>
                    <div style={{ marginBottom: '14px' }}>
                        <label style={label}>URL</label>
                        <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} style={input} type="url" required />
                    </div>
                    <div style={{ marginBottom: '14px' }}>
                        <label style={label}>Divisi</label>
                        <CustomSelect
                            value={form.division_id}
                            onChange={(val) => setForm({ ...form, division_id: val })}
                            options={[{ value: '', label: 'Pilih divisi' }, ...divisions.map(d => ({ value: d.id, label: d.name }))]}
                            placeholder="Pilih divisi"
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <input type="checkbox" id="is_active" checked={form.is_active}
                            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                            style={{ width: '16px', height: '16px', accentColor: '#0F2B5B' }} />
                        <label htmlFor="is_active" style={{ fontSize: '13px', color: 'var(--text-primary)' }}>Aktif</label>
                    </div>
                    <button type="submit" style={{ ...btnPrimary, width: '100%' }}>
                        {editItem ? 'Simpan Perubahan' : 'Tambah Layanan'}
                    </button>
                </form>
            </Modal>
        </div>
    )
}
