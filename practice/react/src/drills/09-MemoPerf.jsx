// Drill 9: Performance: React.memo, useCallback, useMemo. Khud likho, bina dekhe.
// Apna solution 09-MemoPerf.mine.jsx mein likho (gitignored).
//
// Pehle problem BANAO, phir fix karo. Bina measure kiye memo lagana = galat jawab interview mein.
//
// Requirements:
// 1. Parent mein do state: `count` (button +1) aur `query` (search input)
// 2. 5000 items ki list (Array.from) jo `query` se filter hoti hai. Filter function mein
//    jaan-bujh ke thoda slow kaam karo (jaise har item pe chhota loop)
// 3. Child <List items onSelect /> aur <Row item onSelect />. Har component render count dikhaye
//    (useRef se gino, ya console.log). `count` badhao: dekho List/Row bhi re-render ho rahe hain
// 4. Fix 1: List ko React.memo mein wrap karo. Kaam kiya? Nahi kiya to KYUN? (onSelect naya function hai)
// 5. Fix 2: onSelect ko useCallback. Ab `count` badhane pe List re-render nahi honi chahiye
// 6. Fix 3: filtered list ko useMemo([query]) mein. `count` badhane pe filter dobara na chale
// 7. Typing slow lag rahi ho to: useDeferredValue(query) ya startTransition try karo (React 18+)
// 8. React DevTools Profiler (browser extension) se pehle/baad ka render time dekho
//
// Cross-questions: memo har jagah kyun nahi lagate? (comparison ka cost + complexity)
// useMemo vs useCallback? React Compiler (React 19) kya karta hai?
// Hint: import { memo, useCallback, useMemo, useRef, useState } from "react";

export default function MemoPerf() {
  return <h2>Memo / Performance: abhi banana hai</h2>;
}
