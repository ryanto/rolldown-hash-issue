import { useState } from 'react'

export function B() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div>B {count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
