import './TagComp.css'

const types = {
  primary: 'trade-tag--primary',
  success: 'trade-tag--success',
  warning: 'trade-tag--warning',
  danger: 'trade-tag--danger',
  info: 'trade-tag--info',
}

function TradeTag({ type = 'primary', children }) {
  return <span className={`trade-tag ${types[type]}`}>{children}</span>
}

export default TradeTag
