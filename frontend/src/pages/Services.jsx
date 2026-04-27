import { useState, useEffect } from 'react'
import { serviceAPI, divisionAPI, favoriteAPI } from '../services/api'
import { HiOutlineSearch, HiOutlineExternalLink, HiOutlineStar } from 'react-icons/hi'
import { HiStar } from 'react-icons/hi'
import { card, inputWithIcon, btnPrimary, badgePrimary } from '../styles'
import CustomSelect from '../components/CustomSelect'

export default function Services() {
    const [services, setServices] = useState([])
    const [divisions, setDivisions] = useState([])
    const [favorites, setFavorites] = useState([])
    const [search, setSearch] = useState('')
    const [divisionFilter, setDivisionFilter] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => { loadData() }, [])

    const loadData = async () => {
        try {
            const [svcRes, divRes, favRes] = await Promise.all([serviceAPI.getAll(), divisionAPI.getAll(), favoriteAPI.getAll()])
            setServices(svcRes.data); setDivisions(divRes.data); setFavorites(favRes.data)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    const toggleFavorite = async (serviceId) => {
        try {
            const res = await favoriteAPI.toggle({ service_id: serviceId })
            if (res.data.is_favorited) setFavorites([...favorites, res.data.favorite])
            else setFavorites(favorites.filter(f => f.service_id !== serviceId))
        } catch (e) { console.error(e) }
    }

    const isFavorited = (id) => favorites.some(f => f.service_id === id)

    const filtered = services.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.description?.toLowerCase().includes(search.toLowerCase())
        const matchDiv = !divisionFilter || s.division_id === parseInt(divisionFilter)
        return matchSearch && matchDiv
    })

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div style={{ width: '32px', height: '32px', border: '2.5px solid var(--border)', borderTopColor: '#0F2B5B', borderRadius: '50%' }} className="animate-spin" />
        </div>
    )

    return (
        <div className="animate-fade-up">
            <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Semua Layanan</h1>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>Temukan dan favoritkan layanan yang Anda butuhkan</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
                    <HiOutlineSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-tertiary)' }} />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari layanan..." style={inputWithIcon} />
                </div>
                <div style={{ minWidth: '200px' }}>
                    <CustomSelect
                        value={divisionFilter}
                        onChange={(val) => setDivisionFilter(val)}
                        options={[{ value: '', label: 'Semua Divisi' }, ...divisions.map(d => ({ value: d.id, label: d.name }))]}
                        placeholder="Semua Divisi"
                    />
                </div>
            </div>

            <p style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-tertiary)', marginBottom: '16px' }}>{filtered.length} layanan ditemukan</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                {filtered.map((svc, i) => (
                    <div key={svc.id} className="animate-fade-up" style={{ ...card, padding: '18px', transition: 'box-shadow 0.2s, transform 0.2s', animationDelay: `${i * 30}ms` }}
                        onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#0F2B5B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700' }}>{svc.name[0]}</div>
                            <button onClick={() => toggleFavorite(svc.id)} style={{ padding: '6px', background: 'none', border: 'none', cursor: 'pointer', color: isFavorited(svc.id) ? '#F59E0B' : 'var(--text-tertiary)', transition: 'color 0.15s' }}>
                                {isFavorited(svc.id) ? <HiStar style={{ width: '18px', height: '18px' }} /> : <HiOutlineStar style={{ width: '18px', height: '18px' }} />}
                            </button>
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{svc.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{svc.description}</div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={badgePrimary}>{svc.division?.name?.split(' - ')[0]}</span>
                            <a href={svc.url} target="_blank" rel="noopener noreferrer"
                                style={{ ...btnPrimary, padding: '4px 12px', fontSize: '11px', borderRadius: '6px' }}>
                                Buka <HiOutlineExternalLink style={{ width: '12px', height: '12px' }} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div style={{ ...card, padding: '48px', textAlign: 'center' }}>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Tidak ada layanan yang cocok dengan pencarian Anda.</p>
                </div>
            )}
        </div>
    )
}
