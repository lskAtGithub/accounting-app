import './Dialog.css'

function Dialog({ visible, title = '提示', onConfirm, onCancel, footer, children }) {
  if (!visible) return null

  return (
    <div
      className='dialog-overlay'
      onClick={e => {
        if (e.target === e.currentTarget) onCancel?.()
      }}
    >
      <div className='dialog-panel'>
        <div className='dialog-header'>
          <span className='dialog-title'>{title}</span>
          <button className='dialog-close' onClick={onCancel}>
            ×
          </button>
        </div>
        <div className='dialog-body'>{children}</div>
        {footer === null ? null : (
          <div className='dialog-footer'>
            {footer ?? (
              <>
                <button className='dialog-btn' onClick={onCancel}>
                  取消
                </button>
                <button className='dialog-btn primary' onClick={onConfirm}>
                  确定
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dialog
