import { useState } from 'react'
import './home.css'

function Home() {
  const [count, setCount] = useState(0)

  return <div>{count}</div>
}

export default Home
