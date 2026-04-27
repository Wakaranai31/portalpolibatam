import { useState, useEffect } from 'react'
import { favoriteAPI, categoryAPI, customLinkAPI } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import { HiOutlineSearch, HiOutlineExternalLink, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineFolder, HiOutlineLink, HiOutlineStar } from 'react-icons/hi'
import { HiStar } from 'react-icons/hi'
import { card, input, inputWithIcon, btnPrimary, btnAccent, btnGhost, badgePrimary, label, iconBox } from '../styles'
import Modal from '../components/Modal'
import CustomSelect from '../components/CustomSelect'

export default function Dashboard() {
    const { user } = useAuth()
    const [favorites, setFavorites] = useState([])
    const [categories, setCategories] = useState([])
    const [customLinks, setCustomLinks] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [showCategoryModal, setShowCategoryModal] = useState(false)
    const [showLinkModal, setShowLinkModal] = useState(false)
    const [editCategory, setEditCategory] = useState(null)
    const [editLink, setEditLink] = useState(null)
    const [categoryForm, setCategoryForm] = useState({ name: '' })
    const [linkForm, setLinkForm] = useState({ name: '', url: '', category_id: '' })

    useEffect(() => { loadData() }, [])

    const loadData = async () => {
        try {
            const [favRes, catRes, linkRes] = await Promise.all([
                favoriteAPI.getAll(), categoryAPI.getAll(), customLinkAPI.getAll(),
            ])
            setFavorites(favRes.data); setCategories(catRes.data); setCustomLinks(linkRes.data)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    const removeFavorite = async (id) => {
        await favoriteAPI.remove(id)
        setFavorites(favorites.filter(f => f.id !== id))
    }

    const handleCategorySubmit = async (e) => {
        e.preventDefault()
        if (editCategory) await categoryAPI.update(editCategory.id, categoryForm)
        else await categoryAPI.create(categoryForm)
        setCategoryForm({ name: '' }); setEditCategory(null); setShowCategoryModal(false); loadData()
    }

    const handleLinkSubmit = async (e) => {
        e.preventDefault()
        const data = { ...linkForm, category_id: linkForm.category_id || null }
        if (editLink) await customLinkAPI.update(editLink.id, data)
        else await customLinkAPI.create(data)
        setLinkForm({ name: '', url: '', category_id: '' }); setEditLink(null); setShowLinkModal(false); loadData()
    }

    const filteredFavorites = favorites.filter(f => f.service?.name?.toLowerCase().includes(search.toLowerCase()))
    const filteredLinks = customLinks.filter(l => l.name?.toLowerCase().includes(search.toLowerCase()))

    const sectionTitle = { fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '14px' }

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%' }} className="animate-spin" />
        </div>
    )

    return (
        <div className="animate-fade-up">
            {/* Header */}
            <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                    Selamat Datang, {user?.username}
                </h1>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Akses cepat ke layanan favorit Anda
                </p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '28px' }}>
                <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
                    <HiOutlineSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-tertiary)' }} />
                    <input value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari di favorit..." style={inputWithIcon} />
                </div>
                <button onClick={() => { setEditCategory(null); setCategoryForm({ name: '' }); setShowCategoryModal(true) }}
                    style={btnGhost}>
                    <HiOutlineFolder style={{ width: '16px', height: '16px' }} /> Kategori Baru
                </button>
                <button onClick={() => { setEditLink(null); setLinkForm({ name: '', url: '', category_id: '' }); setShowLinkModal(true) }}
                    style={btnAccent}>
                    <HiOutlinePlus style={{ width: '16px', height: '16px' }} /> Link Custom
                </button>
            </div>

            {/* Categories */}
            {categories.length > 0 && (
                <div style={{ marginBottom: '28px' }}>
                    <h2 style={sectionTitle}>Kategori Saya</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '10px' }}>
                        {categories.map(cat => (
                            <div key={cat.id} style={{ ...card, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={iconBox()}><HiOutlineFolder style={{ width: '16px', height: '16px' }} /></div>
                                    <div>
                                        <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{cat.name}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{cat.favorites_count || 0} favorit, {cat.custom_links_count || 0} link</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '2px' }}>
                                    <button onClick={() => { setEditCategory(cat); setCategoryForm({ name: cat.name }); setShowCategoryModal(true) }}
                                        style={{ padding: '4px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlinePencil style={{ width: '14px', height: '14px' }} /></button>
                                    <button onClick={() => { if (confirm('Hapus?')) { categoryAPI.remove(cat.id); loadData() } }}
                                        style={{ padding: '4px', color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlineTrash style={{ width: '14px', height: '14px' }} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Favorites */}
            <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <h2 style={{ ...sectionTitle, marginBottom: 0 }}>Layanan Favorit</h2>
                    <span style={badgePrimary}>{filteredFavorites.length}</span>
                </div>
                {filteredFavorites.length === 0 ? (
                    <div style={{ ...card, padding: '48px 24px', textAlign: 'center' }}>
                        <HiOutlineStar style={{ width: '40px', height: '40px', margin: '0 auto 12px', color: 'var(--text-tertiary)' }} />
                        <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Belum ada layanan favorit</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px' }}>Kunjungi "Semua Layanan" untuk menambahkan</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                        {filteredFavorites.map((fav, i) => (
                            <div key={fav.id} className="animate-fade-up" style={{ ...card, padding: '18px', transition: 'box-shadow 0.2s, transform 0.2s', animationDelay: `${i * 40}ms` }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'none' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#0F2B5B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700' }}>
                                        {fav.service?.name?.[0]}
                                    </div>
                                    <button onClick={() => removeFavorite(fav.id)} style={{ padding: '4px', color: '#F59E0B', background: 'none', border: 'none', cursor: 'pointer' }}>
                                        <HiStar style={{ width: '18px', height: '18px' }} />
                                    </button>
                                </div>
                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{fav.service?.name}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{fav.service?.description}</div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={badgePrimary}>{fav.service?.division?.name?.split(' - ')[0]}</span>
                                    <a href={fav.service?.url} target="_blank" rel="noopener noreferrer"
                                        style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--accent)', textDecoration: 'none' }}>
                                        Buka <HiOutlineExternalLink style={{ width: '12px', height: '12px' }} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Custom Links */}
            {filteredLinks.length > 0 && (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                        <h2 style={{ ...sectionTitle, marginBottom: 0 }}>Link Custom</h2>
                        <span style={badgePrimary}>{filteredLinks.length}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                        {filteredLinks.map(link => (
                            <div key={link.id} style={{ ...card, padding: '18px', transition: 'box-shadow 0.2s, transform 0.2s' }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'none' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <div style={iconBox('var(--accent)', 'rgba(59,130,246,0.1)')}><HiOutlineLink style={{ width: '18px', height: '18px' }} /></div>
                                    <div style={{ display: 'flex', gap: '2px' }}>
                                        <button onClick={() => { setEditLink(link); setLinkForm({ name: link.name, url: link.url, category_id: link.category_id || '' }); setShowLinkModal(true) }}
                                            style={{ padding: '4px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlinePencil style={{ width: '14px', height: '14px' }} /></button>
                                        <button onClick={() => { if (confirm('Hapus?')) { customLinkAPI.remove(link.id); loadData() } }}
                                            style={{ padding: '4px', color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}><HiOutlineTrash style={{ width: '14px', height: '14px' }} /></button>
                                    </div>
                                </div>
                                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{link.name}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{link.url}</div>
                                <a href={link.url} target="_blank" rel="noopener noreferrer"
                                    style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--accent)', textDecoration: 'none' }}>
                                    Buka <HiOutlineExternalLink style={{ width: '12px', height: '12px' }} />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Category Modal */}
            <Modal open={showCategoryModal} onClose={() => setShowCategoryModal(false)} title={editCategory ? 'Edit Kategori' : 'Kategori Baru'}>
                <form onSubmit={handleCategorySubmit}>
                    <label style={label}>Nama Kategori</label>
                    <input value={categoryForm.name} onChange={(e) => setCategoryForm({ name: e.target.value })}
                        placeholder="Contoh: Akademik" required style={{ ...input, marginBottom: '16px' }} />
                    <button type="submit" style={{ ...btnPrimary, width: '100%' }}>
                        {editCategory ? 'Simpan' : 'Buat Kategori'}
                    </button>
                </form>
            </Modal>

            {/* Link Modal */}
            <Modal open={showLinkModal} onClose={() => setShowLinkModal(false)} title={editLink ? 'Edit Link' : 'Tambah Link Custom'}>
                <form onSubmit={handleLinkSubmit}>
                    <div style={{ marginBottom: '14px' }}><label style={label}>Nama</label>
                        <input value={linkForm.name} onChange={e => setLinkForm({ ...linkForm, name: e.target.value })} placeholder="Nama layanan" required style={input} /></div>
                    <div style={{ marginBottom: '14px' }}><label style={label}>URL</label>
                        <input value={linkForm.url} onChange={e => setLinkForm({ ...linkForm, url: e.target.value })} placeholder="https://..." type="url" required style={input} /></div>
                    <div style={{ marginBottom: '16px' }}><label style={label}>Kategori</label>
                        <CustomSelect
                            value={linkForm.category_id}
                            onChange={(val) => setLinkForm({ ...linkForm, category_id: val })}
                            options={[{ value: '', label: 'Tanpa Kategori' }, ...categories.map(cat => ({ value: cat.id, label: cat.name }))]}
                            placeholder="Pilih Kategori"
                        /></div>
                    <button type="submit" style={{ ...btnPrimary, width: '100%' }}>{editLink ? 'Simpan' : 'Tambah Link'}</button>
                </form>
            </Modal>
        </div>
    )
}

