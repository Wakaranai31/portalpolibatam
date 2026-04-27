import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { HiOutlineChevronDown, HiOutlineCheck } from 'react-icons/hi'

/**
 * Premium custom select dropdown rendered as a floating popup.
 *
 * Props:
 *   value       - current selected value
 *   onChange     - (value) => void
 *   options      - [{ value, label }]
 *   placeholder  - placeholder text
 *   required     - HTML required attribute (for hidden input)
 *   style        - additional wrapper styles
 *   className    - additional wrapper className
 */
export default function CustomSelect({
    value,
    onChange,
    options = [],
    placeholder = 'Pilih...',
    required = false,
    style = {},
    className = '',
}) {
    const [isOpen, setIsOpen] = useState(false)
    const [search, setSearch] = useState('')
    const triggerRef = useRef(null)
    const dropdownRef = useRef(null)
    const searchRef = useRef(null)
    const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })

    const selectedOption = options.find(o => String(o.value) === String(value))

    // Calculate position when opening
    useEffect(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect()
            const spaceBelow = window.innerHeight - rect.bottom
            const dropdownHeight = Math.min(options.length * 40 + 52, 300)
            const showAbove = spaceBelow < dropdownHeight && rect.top > dropdownHeight

            setPos({
                top: showAbove ? rect.top - dropdownHeight - 4 : rect.bottom + 4,
                left: rect.left,
                width: rect.width,
            })

            // Focus search after opening
            setTimeout(() => searchRef.current?.focus(), 50)
        }
        setSearch('')
    }, [isOpen])

    // Close on outside click
    useEffect(() => {
        if (!isOpen) return
        const handler = (e) => {
            if (
                triggerRef.current && !triggerRef.current.contains(e.target) &&
                dropdownRef.current && !dropdownRef.current.contains(e.target)
            ) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [isOpen])

    // Close on Escape
    useEffect(() => {
        if (!isOpen) return
        const handler = (e) => { if (e.key === 'Escape') setIsOpen(false) }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [isOpen])

    // Close on scroll (reposition would be complex)
    useEffect(() => {
        if (!isOpen) return
        const handler = () => {
            if (triggerRef.current) {
                const rect = triggerRef.current.getBoundingClientRect()
                const spaceBelow = window.innerHeight - rect.bottom
                const dropdownHeight = Math.min(options.length * 40 + 52, 300)
                const showAbove = spaceBelow < dropdownHeight && rect.top > dropdownHeight
                setPos({
                    top: showAbove ? rect.top - dropdownHeight - 4 : rect.bottom + 4,
                    left: rect.left,
                    width: rect.width,
                })
            }
        }
        window.addEventListener('scroll', handler, true)
        return () => window.removeEventListener('scroll', handler, true)
    }, [isOpen])

    const filteredOptions = options.filter(o =>
        o.label.toLowerCase().includes(search.toLowerCase())
    )

    const handleSelect = (val) => {
        onChange(val)
        setIsOpen(false)
    }

    return (
        <>
            {/* Hidden input for form validation */}
            {required && (
                <input
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
                    value={value || ''}
                    required={required}
                    onChange={() => {}}
                />
            )}

            {/* Trigger button */}
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={className}
                style={{
                    ...styles.trigger,
                    ...style,
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                    boxShadow: isOpen ? '0 0 0 3px rgba(59, 130, 246, 0.12)' : 'none',
                }}
            >
                <span style={{
                    color: selectedOption ? 'var(--text-primary)' : 'var(--text-tertiary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                }}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <HiOutlineChevronDown style={{
                    width: '16px',
                    height: '16px',
                    color: 'var(--text-tertiary)',
                    transition: 'transform 0.2s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                    flexShrink: 0,
                }} />
            </button>

            {/* Dropdown via portal */}
            {isOpen && createPortal(
                <div
                    ref={dropdownRef}
                    style={{
                        ...styles.dropdown,
                        top: pos.top + 'px',
                        left: pos.left + 'px',
                        width: pos.width + 'px',
                    }}
                >
                    {/* Search */}
                    {options.length > 5 && (
                        <div style={styles.searchWrap}>
                            <input
                                ref={searchRef}
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari..."
                                style={styles.searchInput}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                    )}

                    {/* Options list */}
                    <div style={styles.optionsList}>
                        {filteredOptions.length === 0 ? (
                            <div style={styles.empty}>Tidak ditemukan</div>
                        ) : (
                            filteredOptions.map((opt, i) => {
                                const isSelected = String(opt.value) === String(value)
                                return (
                                    <button
                                        key={opt.value ?? `opt-${i}`}
                                        type="button"
                                        onClick={() => handleSelect(opt.value)}
                                        style={{
                                            ...styles.option,
                                            backgroundColor: isSelected ? 'var(--primary-subtle)' : 'transparent',
                                            color: isSelected ? 'var(--primary)' : 'var(--text-primary)',
                                            fontWeight: isSelected ? '600' : '400',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isSelected) e.currentTarget.style.backgroundColor = 'var(--bg-input)'
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent'
                                        }}
                                    >
                                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {opt.label}
                                        </span>
                                        {isSelected && (
                                            <HiOutlineCheck style={{ width: '16px', height: '16px', flexShrink: 0, color: 'var(--primary)' }} />
                                        )}
                                    </button>
                                )
                            })
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    )
}

const styles = {
    trigger: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '10px 14px',
        backgroundColor: 'var(--bg-input)',
        border: '1.5px solid var(--border)',
        borderRadius: '8px',
        fontSize: '0.933rem',
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        textAlign: 'left',
        fontFamily: 'inherit',
    },
    dropdown: {
        position: 'fixed',
        zIndex: 10000,
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: '0 12px 40px -8px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.04)',
        overflow: 'hidden',
        animation: 'modalPanelIn 0.15s ease-out both',
    },
    searchWrap: {
        padding: '8px 8px 0 8px',
    },
    searchInput: {
        width: '100%',
        padding: '8px 12px',
        fontSize: '0.867rem',
        backgroundColor: 'var(--bg-input)',
        border: '1.5px solid var(--border)',
        borderRadius: '8px',
        color: 'var(--text-primary)',
        outline: 'none',
        fontFamily: 'inherit',
    },
    optionsList: {
        maxHeight: '240px',
        overflowY: 'auto',
        padding: '6px',
    },
    option: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '9px 12px',
        fontSize: '0.9rem',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background-color 0.12s ease',
        textAlign: 'left',
        fontFamily: 'inherit',
    },
    empty: {
        padding: '16px',
        textAlign: 'center',
        fontSize: '0.867rem',
        color: 'var(--text-tertiary)',
    },
}
