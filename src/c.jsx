import { useState } from 'react'

export function C() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div>C {count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
