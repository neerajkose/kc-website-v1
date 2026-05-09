import React, { useEffect } from 'react'
import styles from '../styles/Lightbox.module.css'

export default function Lightbox({ open, src, alt, onClose }) {
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close image">
          ×
        </button>
        <img className={styles.img} src={src} alt={alt} />
      </div>
    </div>
  )
}

