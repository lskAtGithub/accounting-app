import './TagComp.css'

const types = {
  primary: 'trade-tag--primary',
  success: 'trade-tag--success',
  warning: 'trade-tag--warning',
  danger: 'trade-tag--danger',
  info: 'trade-tag--info',
}

function toRgba(color, alpha) {
  const hex = color.replace('#', '')
  const full =
    hex.length === 3
      ? hex
          .split('')
          .map(c => c + c)
          .join('')
      : hex
  if (!/^[0-9a-f]{6}$/i.test(full)) return color
  const num = parseInt(full, 16)
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`
}

function EditIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      width='12'
      height='12'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinejoin='round'
    >
      <path d='M4 20h4L20 8l-4-4L4 16v4z' />
    </svg>
  )
}

function DeleteIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      width='12'
      height='12'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13' />
    </svg>
  )
}

function TradeTag({
  type = 'primary',
  size = 'small',
  color,
  editable = false,
  closable = false,
  onEdit,
  onDelete,
  children,
}) {
  const style = color
    ? {
        background: toRgba(color, 0.12),
        borderColor: toRgba(color, 0.35),
        color,
      }
    : undefined

  const fire = fn => e => {
    e.stopPropagation()
    fn?.()
  }

  return (
    <span
      className={`trade-tag ${types[type]} trade-tag--${size}${
        editable || closable ? ' trade-tag--interactive' : ''
      }`}
      style={style}
      onClick={editable ? onEdit : undefined}
    >
      <span className='trade-tag-text'>{children}</span>
      {editable && (
        <button type='button' className='trade-tag-action' aria-label='编辑' onClick={fire(onEdit)}>
          <EditIcon />
        </button>
      )}
      {closable && (
        <button
          type='button'
          className='trade-tag-action trade-tag-action--danger'
          aria-label='删除'
          onClick={fire(onDelete)}
        >
          <DeleteIcon />
        </button>
      )}
    </span>
  )
}

export default TradeTag
