import React, { useEffect } from 'react'
import styles from '../styles/Toast.module.css'
import Icon from './Icon'

export default function Toast({ type, message, onClose }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClose && onClose(), 4200)
    return () => clearTimeout(t)
  }, [message, onClose])

  if (!message) return null

  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.toast + ' ' + (type === 'success' ? styles.success : styles.error)}>
        <span className={styles.icon}>{type === 'success' ? <Icon name="check" /> : '!'}</span>
        <div className={styles.msg}>{message}</div>
        <button className={styles.close} onClick={onClose} aria-label="Close notification">
          ×
        </button>
      </div>
    </div>
  )
}

