import { useState } from 'react'
import './tag.css'

function Tag() {
  const [count, setCount] = useState(0)

  return <div>{count}</div>
}

export default Tag
