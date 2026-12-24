import { useState } from 'react';
export default function Counter() {
  const [count, setCount] = useState(0);
  return <><h2>Count: {count}</h2>
    <button onClick={() => setCount(c => c + 1)}>+</button>
    <button onClick={() => setCount(c => Math.max(0,c - 1))}>-</button>
    <button onClick={() => setCount(0)}>Reset</button>
    <p>{count >= 5 ? 'Target reached' : count === 0 ? 'Start!' : 'Keep going'}</p></>;
}
