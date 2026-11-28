// Drill 1: Counter (worked example, padho aur chhed-chhaad karo)
import { useState } from "react";

// Component = ek function jo JSX return karta hai. Naam Capital letter se.
export default function Counter() {
  // useState: [current value, usse badalne wala function] = useState(initial value)
  const [count, setCount] = useState(0);

  // JSX = HTML jaisa dikhta hai, par JS hai. {} ke andar koi bhi JS expression.
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
