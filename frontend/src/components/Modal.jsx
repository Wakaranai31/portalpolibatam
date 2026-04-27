import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { HiOutlineX } from 'react-icons/hi'

/**
 * Premium shared Modal component — rendered via Portal to document.body.
 * This ensures the modal is always centered on the full viewport,
 * regardless of parent layout containers.
 *
 * Usage:
 *   <Modal open={show} onClose={close} title="Judul">
 *     ...children...
 *   </Modal>
 */
export default function Modal({ open, onClose, title, children, maxWidth = '440px' }) {
    const panelRef = useRef(null)

    // Lock body scroll when open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden'
            return () => { document.body.style.overflow = '' }
        }
    }, [open])

    // Close on Escape
    useEffect(() => {
        if (!open) return
        const handler = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [open, onClose])

    if (!open) return null

    return createPortal(
        <div style={styles.overlay} onClick={onClose}>
            <div
                ref={panelRef}
                style={{ ...styles.panel, maxWidth }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Accent top bar */}
                <div style={styles.accentBar} />

                {/* Header */}
                <div style={styles.header}>
                    <h3 style={styles.title}>{title}</h3>
                    <button
                        onClick={onClose}
                        style={styles.closeBtn}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--bg-input)'
                            e.currentTarget.style.color = 'var(--text-primary)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent'
                            e.currentTarget.style.color = 'var(--text-tertiary)'
                        }}
                        aria-label="Tutup modal"
                    >
                        <HiOutlineX style={{ width: '20px', height: '20px' }} />
                    </button>
                </div>

                {/* Divider */}
                <div style={styles.divider} />

                {/* Body */}
                <div style={styles.body}>
                    {children}
                </div>
            </div>
        </div>,
        document.body
    )
}

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        animation: 'modalOverlayIn 0.2s ease-out both',
    },
    panel: {
        position: 'relative',
        width: '100%',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        animation: 'modalPanelIn 0.25s ease-out both',
    },
    accentBar: {
        height: '3px',
        background: 'linear-gradient(90deg, #0F2B5B 0%, #3B82F6 50%, #0F2B5B 100%)',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 24px 0 24px',
    },
    title: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-primary)',
        letterSpacing: '-0.01em',
        lineHeight: '1.3',
    },
    closeBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: 'transparent',
        color: 'var(--text-tertiary)',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        flexShrink: 0,
    },
    divider: {
        height: '1px',
        backgroundColor: 'var(--border)',
        margin: '16px 24px 0 24px',
    },
    body: {
        padding: '20px 24px 24px 24px',
    },
}
