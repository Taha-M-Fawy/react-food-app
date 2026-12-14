import React, { createContext, useCallback, useContext, useState } from 'react'

const ToastContext = createContext(null)

let nextToastId = 1

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success', durationMs = 3200) => {
      const id = nextToastId++
      setToasts((prev) => [...prev.slice(-3), { id, message, type }])
      if (durationMs > 0) {
        setTimeout(() => {
          dismissToast(id)
        }, durationMs)
      }
      return id
    },
    [dismissToast]
  )

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div className="toast-container" role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-item toast-${toast.type}`}>
            <span className="toast-icon" aria-hidden="true">
              {toast.type === 'error' ? (
                <i className="fa-solid fa-circle-exclamation" />
              ) : toast.type === 'info' ? (
                <i className="fa-solid fa-circle-info" />
              ) : (
                <i className="fa-solid fa-circle-check" />
              )}
            </span>
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside ToastProvider')
  }
  return context
}
