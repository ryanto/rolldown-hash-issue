import { useState } from 'react'

export function A() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div>A {count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
