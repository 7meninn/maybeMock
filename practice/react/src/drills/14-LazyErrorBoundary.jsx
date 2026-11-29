// Drill 14: Code splitting (lazy/Suspense) + ErrorBoundary. Khud likho, bina dekhe.
// Apna solution 14-LazyErrorBoundary.mine.jsx mein likho (gitignored).
//
// Requirements:
// 1. Ek "heavy" component alag file mein banao: src/components/HeavyChart.jsx
//    (drills/ mein MAT rakhna: wahan har file drill ban jaati hai)
// 2. const Heavy = lazy(() => import("../components/HeavyChart.jsx")); button click pe hi dikhao
// 3. <Suspense fallback={<p>Loading...</p>}>. DevTools Network tab mein dekho: alag JS chunk aaya
// 4. ErrorBoundary CLASS component likho: static getDerivedStateFromError + componentDidCatch
//    (abhi bhi class hi chahiye, hook nahi hai iske liye)
// 5. Ek <Buggy /> component jo button click ke baad render mein throw kare. Boundary fallback dikhaye
//    aur "Try again" button state reset kare
// 6. Test karo: onClick handler ke andar throw → boundary pakadti hai? (nahi! kyun?)
//    setTimeout / fetch error? (nahi). Boundary sirf render/lifecycle errors pakadti hai
// 7. Bonus: react-error-boundary library ka naam yaad rakho (production mein wahi)
//
// Hint: import { lazy, Suspense, Component, useState } from "react";

export default function LazyErrorBoundary() {
  return <h2>lazy / Suspense / ErrorBoundary: abhi banana hai</h2>;
}
