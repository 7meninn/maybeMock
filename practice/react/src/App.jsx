import { useState } from "react";
import Counter from "./drills/01-Counter.jsx";
import Stopwatch from "./drills/02-Stopwatch.jsx";

// Naya drill banao to yahan add karo
const drills = { Counter, Stopwatch };

export default function App() {
  const [current, setCurrent] = useState("Counter");
  const Drill = drills[current];
  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      {Object.keys(drills).map((name) => (
        <button key={name} onClick={() => setCurrent(name)} disabled={name === current}>
          {name}
        </button>
      ))}
      <hr />
      <Drill />
    </div>
  );
}
