import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'
import './ThemeSelector.css'

export default function ThemeSelector() {
  return null
  const [open, setOpen] = useState(false) // eslint-disable-line
  const { theme, setTheme, themes } = useTheme() // eslint-disable-line

  return (
    <div className="theme-selector">
      <motion.button
        className="theme-toggle"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Change Theme"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="9" stroke="var(--accent-primary)" strokeWidth="1.5"/>
          <path d="M10 1v18M1 10h18M4 4l12 12M16 4L4 16" stroke="var(--accent-primary)" strokeWidth="1" opacity="0.4"/>
          <circle cx="10" cy="10" r="4" fill="var(--accent-primary)" />
        </svg>
        <span>Theme</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="theme-panel"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="panel-header">
              <span>Choose Theme</span>
              <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="theme-list">
              {themes.map(t => (
                <motion.button
                  key={t.id}
                  className={`theme-option ${theme === t.id ? 'active' : ''}`}
                  onClick={() => { setTheme(t.id); setOpen(false) }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="theme-preview">
                    {t.preview.map((color, i) => (
                      <div key={i} className="preview-swatch" style={{ background: color }} />
                    ))}
                  </div>
                  <div className="theme-info">
                    <span className="theme-name">{t.name}</span>
                    <span className="theme-desc">{t.description}</span>
                  </div>
                  {theme === t.id && (
                    <motion.div className="active-check" layoutId="check" initial={false}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7l3.5 3.5L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
            <div className="panel-footer">
              <span>✨ {themes.find(t => t.id === theme)?.dark ? 'Dark' : 'Light'} Mode Active</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
