import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi'

/**
 * Reusable pagination component for server-side paginated tables.
 *
 * Props:
 *   meta - { current_page, last_page, from, to, total }
 *   onPageChange - (page) => void
 */
export default function Pagination({ meta, onPageChange }) {
    if (!meta || meta.last_page <= 1) return null

    const { current_page, last_page, from, to, total } = meta

    // Build page numbers to show (max 5 visible)
    const getPages = () => {
        const pages = []
        let start = Math.max(1, current_page - 2)
        let end = Math.min(last_page, current_page + 2)

        if (current_page <= 3) end = Math.min(5, last_page)
        if (current_page >= last_page - 2) start = Math.max(1, last_page - 4)

        for (let i = start; i <= end; i++) pages.push(i)
        return pages
    }

    return (
        <div style={styles.container}>
            {/* Info */}
            <span style={styles.info}>
                {from}–{to} dari {total}
            </span>

            {/* Page buttons */}
            <div style={styles.buttons}>
                {/* Prev */}
                <button
                    onClick={() => onPageChange(current_page - 1)}
                    disabled={current_page === 1}
                    style={{
                        ...styles.btn,
                        opacity: current_page === 1 ? 0.35 : 1,
                        cursor: current_page === 1 ? 'default' : 'pointer',
                    }}
                    onMouseEnter={e => { if (current_page !== 1) e.currentTarget.style.backgroundColor = 'var(--bg-input)' }}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    <HiOutlineChevronLeft style={{ width: '14px', height: '14px' }} />
                </button>

                {/* Page numbers */}
                {getPages().map(page => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        style={{
                            ...styles.btn,
                            backgroundColor: page === current_page ? '#0F2B5B' : 'transparent',
                            color: page === current_page ? '#fff' : 'var(--text-secondary)',
                            fontWeight: page === current_page ? '600' : '400',
                        }}
                        onMouseEnter={e => { if (page !== current_page) e.currentTarget.style.backgroundColor = 'var(--bg-input)' }}
                        onMouseLeave={e => { if (page !== current_page) e.currentTarget.style.backgroundColor = page === current_page ? '#0F2B5B' : 'transparent' }}
                    >
                        {page}
                    </button>
                ))}

                {/* Next */}
                <button
                    onClick={() => onPageChange(current_page + 1)}
                    disabled={current_page === last_page}
                    style={{
                        ...styles.btn,
                        opacity: current_page === last_page ? 0.35 : 1,
                        cursor: current_page === last_page ? 'default' : 'pointer',
                    }}
                    onMouseEnter={e => { if (current_page !== last_page) e.currentTarget.style.backgroundColor = 'var(--bg-input)' }}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    <HiOutlineChevronRight style={{ width: '14px', height: '14px' }} />
                </button>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderTop: '1px solid var(--border)',
    },
    info: {
        fontSize: '12px',
        color: 'var(--text-tertiary)',
        fontWeight: '500',
    },
    buttons: {
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
    },
    btn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '32px',
        height: '32px',
        padding: '0 6px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: 'transparent',
        color: 'var(--text-secondary)',
        fontSize: '13px',
        cursor: 'pointer',
        transition: 'all 0.12s ease',
        fontFamily: 'inherit',
    },
}
