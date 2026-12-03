import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './MessageBox.css'

function MessageBoxBox({ title, message, type, confirmText, cancelText, showCancel, onResolve }) {
  const [closing, setClosing] = useState(false)

  const finish = action => {
    setClosing(true)
    onResolve(action)
  }

  useEffect(() => {
    const handler = e => {
      if (e.key !== 'Escape') return
      setClosing(true)
      onResolve('cancel')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onResolve])

  return (
    <div
      className={`messagebox-overlay${closing ? ' closing' : ''}`}
      onClick={e => {
        if (e.target === e.currentTarget && showCancel) finish('cancel')
      }}
    >
      <div className='messagebox-panel'>
        <div className='messagebox-header'>
          <span className='messagebox-title'>{title}</span>
          {showCancel && (
            <button className='messagebox-close' onClick={() => finish('cancel')}>
              ×
            </button>
          )}
        </div>
        <div className='messagebox-body'>
          <span className={`messagebox-icon ${type}`}>
            {type === 'success' ? '✓' : type === 'warning' ? '!' : '?'}
          </span>
          <span className='messagebox-message'>{message}</span>
        </div>
        <div className='messagebox-footer'>
          {showCancel && (
            <button className='messagebox-btn' onClick={() => finish('cancel')}>
              {cancelText}
            </button>
          )}
          <button className='messagebox-btn primary' onClick={() => finish('confirm')}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

function open(options) {
  const {
    title = '提示',
    message = '',
    type = 'warning',
    confirmText = '确定',
    cancelText = '取消',
    showCancel = true,
  } = options

  return new Promise(resolve => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)

    const onResolve = action => {
      setTimeout(() => {
        root.unmount()
        container.remove()
      }, 200)
      resolve(action)
    }

    root.render(
      <MessageBoxBox
        title={title}
        message={message}
        type={type}
        confirmText={confirmText}
        cancelText={cancelText}
        showCancel={showCancel}
        onResolve={onResolve}
      />,
    )
  })
}

function normalize(args) {
  const [first, second, third] = args

  if (typeof first === 'string') {
    const overrides =
      (second && typeof second === 'object' && second) ||
      (third && typeof third === 'object' && third) ||
      {}
    const title = typeof second === 'string' ? { title: second } : null
    return { ...overrides, ...title, message: first }
  }

  return first || {}
}

function MessageBox(...args) {
  return open(normalize(args))
}

MessageBox.confirm = (...args) => open({ ...normalize(args), showCancel: true })
MessageBox.alert = (...args) => open({ ...normalize(args), showCancel: false })

export default MessageBox
