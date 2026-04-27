/**
 * Shared inline style helpers for the Portal UI.
 * Using inline styles to avoid Tailwind v4 layer conflicts.
 */

export const s = {
  // Backgrounds
  bg: { backgroundColor: 'var(--bg)' },
  bgCard: { backgroundColor: 'var(--bg-card)' },
  bgInput: { backgroundColor: 'var(--bg-input)' },
  bgSidebar: { backgroundColor: 'var(--bg-sidebar)' },
  bgPrimary: { backgroundColor: 'var(--primary)' },
  bgPrimarySubtle: { backgroundColor: 'var(--primary-subtle)' },

  // Text
  textPrimary: { color: 'var(--text-primary)' },
  textSecondary: { color: 'var(--text-secondary)' },
  textTertiary: { color: 'var(--text-tertiary)' },
  textAccent: { color: 'var(--accent)' },
  textWhite: { color: '#fff' },
  textDanger: { color: '#EF4444' },

  // Borders
  border: { borderColor: 'var(--border)' },
  borderB: { borderBottom: '1px solid var(--border)' },
  borderR: { borderRight: '1px solid var(--border)' },
  borderT: { borderTop: '1px solid var(--border)' },

  // Shadows
  shadowCard: { boxShadow: 'var(--shadow-card)' },
  shadowHover: { boxShadow: 'var(--shadow-card-hover)' },
  shadowModal: { boxShadow: 'var(--shadow-modal)' },
}

/** Card container */
export const card = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  boxShadow: 'var(--shadow-card)',
}

/** Text input */
export const input = {
  width: '100%',
  padding: '10px 14px',
  backgroundColor: 'var(--bg-input)',
  border: '1.5px solid var(--border)',
  borderRadius: '8px',
  color: 'var(--text-primary)',
  fontSize: '0.933rem',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
}

export const inputWithIcon = {
  ...input,
  paddingLeft: '40px',
}

/** Primary button */
export const btnPrimary = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '10px 20px',
  backgroundColor: '#0F2B5B',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  fontSize: '0.933rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s',
}

/** Accent button */
export const btnAccent = {
  ...btnPrimary,
  backgroundColor: 'var(--accent)',
}

/** Ghost/outline button */
export const btnGhost = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '8px 16px',
  backgroundColor: 'transparent',
  color: 'var(--text-secondary)',
  border: '1.5px solid var(--border)',
  borderRadius: '8px',
  fontSize: '0.867rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s',
}

/** Badge */
export const badge = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 10px',
  borderRadius: '100px',
  fontSize: '0.75rem',
  fontWeight: '500',
}

export const badgePrimary = {
  ...badge,
  backgroundColor: 'var(--primary-subtle)',
  color: 'var(--primary)',
}

export const badgeSuccess = {
  ...badge,
  backgroundColor: '#ECFDF5',
  color: '#059669',
}

export const badgeDanger = {
  ...badge,
  backgroundColor: '#FEF2F2',
  color: '#DC2626',
}

export const badgeWarning = {
  ...badge,
  backgroundColor: '#FEF3C7',
  color: '#B45309',
}

/** Table header cell */
export const th = {
  color: 'var(--text-tertiary)',
  backgroundColor: 'var(--bg-input)',
  fontSize: '0.7rem',
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  padding: '10px 16px',
}

/** Icon container */
export const iconBox = (color = 'var(--primary)', bg = 'var(--primary-subtle)') => ({
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: bg,
  color: color,
  flexShrink: 0,
})

/** Label */
export const label = {
  display: 'block',
  fontSize: '0.867rem',
  fontWeight: '500',
  marginBottom: '6px',
  color: 'var(--text-primary)',
}

/** Alert boxes */
export const alertError = {
  padding: '10px 14px',
  borderRadius: '8px',
  fontSize: '0.867rem',
  backgroundColor: '#FEF2F2',
  color: '#DC2626',
  border: '1px solid #FECACA',
}

export const alertSuccess = {
  padding: '10px 14px',
  borderRadius: '8px',
  fontSize: '0.867rem',
  backgroundColor: '#ECFDF5',
  color: '#059669',
  border: '1px solid #A7F3D0',
}

/** Modal overlay */
export const overlay = {
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px',
  backgroundColor: 'rgba(0,0,0,0.5)',
}

/** Modal content */
export const modal = {
  ...card,
  padding: '24px',
  width: '100%',
  maxWidth: '440px',
  boxShadow: 'var(--shadow-modal)',
}
