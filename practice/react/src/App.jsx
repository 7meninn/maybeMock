import { useState } from "react";

// drills/ ki saari files apne aap load hoti hain. Naya drill = nayi file "NN-Name.jsx".
// Agar "NN-Name.mine.jsx" (tumhara gitignored solution) hai, to stub ki jagah wo dikhta hai.
const modules = import.meta.glob("./drills/*.jsx", { eager: true });
const drills = {};
for (const path of Object.keys(modules).sort()) {
  const name = path.match(/\d+-(\w+)(\.mine)?\.jsx$/)[1]; // "./drills/02-Stopwatch.mine.jsx" → "Stopwatch"
  if (!drills[name] || path.includes(".mine.")) drills[name] = modules[path].default;
}

export default function App() {
  const names = Object.keys(drills);
  const [current, setCurrent] = useState(names[0]);
  const Drill = drills[current];
  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      {names.map((name) => (
        <button key={name} onClick={() => setCurrent(name)} disabled={name === current}>
          {name}
        </button>
      ))}
      <hr />
      <Drill />
    </div>
  );
}
