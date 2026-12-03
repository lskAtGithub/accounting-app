import { useState } from 'react'
import './trade.css'

function Trade() {
  const [count, setCount] = useState(0)

  return <div>{count}</div>
}

export default Trade
