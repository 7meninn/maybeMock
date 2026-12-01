# GC Prep: Final Interview, Monday 30 Nov 2026 (date abhi confirm nahi)

**Bacha time:** Fri 27 (afternoon) → Sat 28 → Sun 29.

**GC mein kya aayega:**
- Template ke L1/L2 topics: JS, TS, React, Node, DB, Git, CI/CD, AWS
- Official AI/system-design list
- DSA (SME-style)
- **PBE project (code-combat)** pe technical questions
- Behavioral

**Rule:** Highest-ROI pehle. Date confirm nahi hai, isliye jo sabse zyada marks dilaye, wahi sabse pehle karna.

**Sources:**
- `View Template.mhtml` (mentor ka template)
- `notes/gc-intel.md` (official topics + SME questions; private aur gitignored)
- Blind plan review (27 Nov)

---

## 📊 GC Readiness Tracker

Har session ke baad update hoga. Weight = interview mein us area ka andaazan hissa (total 100).

| # | Area | Priority | Weight | Status | Confidence |
|---|---|---|---|---|---|
| 1 | JS core Q&A (`this`, closures, promises, event loop, coercion, prototypes) | 🔴 P1 | 14 | 🟡 Round 4: 63%. `.catch` flow + event loop ✅. Weak: arrow + `new`, try/catch bina `await`, `Promise.all` cancel nahi karta, `this` fix ke 3 tareeke | 🟡 |
| 2 | Polyfills | 🔴 P1 | 5 | ✅ 42/42 | 🟢 |
| 3 | JS coding tasks (data processing + async) | 🔴 P1 | 6 | ✅ T01–T03 done (T01 mein `module.exports` fix baaki) | 🟢 |
| 4 | DSA: SME problems + DS implementations | 🔴 P1 | 15 | 🟡 01 SME: 43/43 ✅. 03 DS: Stack + LinkedList 15/15 ✅, BST/HashMap/LS/LRU baaki. 02 baaki | 🟡 |
| 5 | PBE project deep-dive (architecture, auth, data, infra, stories) | 🔴 P1 | 10 | ⬜ | — |
| 6 | React (hooks, re-render, memo, context, Redux, forms, router, ErrorBoundary/lazy) | 🔴 P1 | 12 | 🟡 Core drills 1–6 ✅ (Counter 3.5/5, Stopwatch 2/4, Filter+Sort, Pagination, Debounce 2.5/4, Fetch ~2.75/5). Drill 5+ apne Vite + TS project mein (pnpm, components/hooks/utils/api/types). Weak: Rules of Hooks ki wajah, cleanup order, useMemo vs useEffect, 3 boolean vs status union, "production mein khud likhoge?" answer. Baaki: memo/context/Redux/router (drills 07–14) | 🟡 |
| 7 | Node + Express + REST/HTTP | 🟠 P2 | 8 | ⬜ | — |
| 8 | Gen AI / agents / MCP / RAG / AI validation | 🟠 P2 | 7 | ⬜ | — |
| 9 | Databases: SQL by hand, MongoDB/Mongoose, PG vs Mongo, ORM/ODM | 🟠 P2 | 6 | ⬜ | — |
| 10 | TypeScript (generics, utility types, interface vs type, abstract, modifiers) | 🟠 P2 | 5 | ⬜ | — |
| 11 | System design + SOLID / patterns / DI | 🟠 P2 | 5 | ⬜ | — |
| 12 | CI/CD, Docker, AWS (EC2/S3/VPC/Lambda), Git commands, testing, Agile | 🟡 P3 | 4 | ⬜ | — |
| 13 | Behavioral (STAR, production bug, AI-code ownership) | 🔴 P1 | 3 | 🟡 3 stories drafted: 525 bug (6.5/10), intro (7/10), AI ownership (7/10). Baaki: conflict, urgent change, code review, story points | 🟡 |

**GC readiness: 32 / 100** (JS core 9 + polyfills 5 + tasks 5 + DSA 7 + React 6). Last update: Tue 1 Dec, React core drills 1–6.
Ye number pehle 22 tha. Naye areas (PBE, AI, DB, behavioral) add hone se weights re-balance hue hain, isliye kam dikh raha hai.

Confidence: 🔴 kamzor · 🟡 theek-thaak · 🟢 interview-ready

---

## Fri 27 Nov (~5h)

| Time | Kya | Kaise |
|---|---|---|
| 1.5h | **SME DSA, pehle 8:** flatten, frequencyCount, longestString, salary sum, longestConsecutive, groupAnagrams, searchRange, twoSum | `practice/dsa/01-sme-problems.js`. Har problem ki complexity zor se bolo |
| 1h | **JS weak-spot re-drill** with me | `notes/mistakes.md` se: `this` rules, bind, `.catch` flow, `forEach` + async, try/catch + `await`, event loop puzzles |
| 1.25h | **PBE 1: auth + backend architecture** | `backend/src/modules/auth`, `middleware/`, `app.ts`. JWT/cookies/CSRF/OAuth, bcrypt, middleware order, controller → service → repository, DI, SOLID, central error handler. Concept-level samjho, kyunki auth module tumne nahi likha |
| 1h | **STAR stories** | ⭐ Production bug: late-submission race condition (results snapshot). "Tell me about yourself". AI-code ownership: agentic commits ko kaise validate kiya (tests, promptfoo evals, review) |

## Sat 28 Nov (re-planned shaam ko)

✅ Ho gaya: DSA 01 fixes, JS Round 4, 3 STAR stories, Stack + LinkedList.

**Kyun badla:** mentor ki 27 Nov call (`notes/gc-intel.md`): problem-solving mein React component banwa sakte hain (stopwatch, pagination, filter/sort, debounce/throttle), aur React zero se seekhna hai. Mock ~Sun.

| Time | Kya | Kaise |
|---|---|---|
| 3.5h | ⭐ **React: build karte hue seekho** (`practice/react`) | 1. Counter (JSX, component, `useState`, events) → 2. **Stopwatch** (`useEffect`, `setInterval`, cleanup, `useRef`) → 3. Filter + sort list (keys, controlled input, derived state) → 4. **Pagination** → 5. Debounced search (custom hook `useDebounce`) → 6. Fetch with loading/error. Har drill ke saath sirf uski interview theory |
| +5h | **React extended scope** (drills 07–14, Tier A pehle) | **Tier A (GC se pehle):** 07 Context → 08 useReducer cart → 09 memo/useCallback/useMemo → 14 lazy + ErrorBoundary. **Tier B (time ho to):** 10 forms → 11 Router → 12 Redux Toolkit + Zustand → 13 useFetch + TanStack Query. **Theory-only:** SSR/Next.js/RSC, React 19, folder structure, state kahan rakhein (`notes/react-theory.md` end) |
| 1h | **React theory card** | Virtual DOM + reconciliation + keys, re-render kab hota hai, props vs state, lifting state, controlled vs uncontrolled, lifecycle ↔ `useEffect`, `useMemo`/`useCallback`/`React.memo`, Context vs Redux (3 principles, thunk), ErrorBoundary, lazy/Suspense, Router basics |

## Sun 29 Nov (mock ka din)

| Time | Kya |
|---|---|
| 1h | **PBE: submit flow end-to-end** (button → API → queue → worker → Lambda → DB → socket) + **auth/JWT** detail mein |
| 1.5h | **PBE: AI problem generation** jaise tumne hi banaya: stages, edge cases, cost, tokens, embeddings, agent vs workflow, MCP |
| 0.5h | AWS basics: EC2, S3, Lambda, project mein kahan |
| — | ⭐ **Mock with mentor** |
| 1h | Mock ki galtiyan fix |
| 1.5h | Gen AI 60 questions (`notes/gc-intel.md`) |
| 1h | Node + Express (middleware, error handling, REST) + DB basics |

## Mon 30 Nov: GC 💪

Subah 30 min: `notes/mistakes.md`, `notes/qa-bank.md` ke weak answers, aur production bug wali STAR story ek baar bolo. Bas, aur kuch naya nahi.

---

## Q&A bank (banana hai)

`notes/qa-bank.md`: reviewer ke **25 likely tech-stack questions** + SME behavioral, har ek ka crisp 2-line answer. Har session ke baad us topic ke answers add honge. Sunday re-mock isi se hoga.

## Cut list (time na bache to skip)

- BST, MyHashMap, LocalStorage, LRU (03 Part C + D) — sabse pehle wapas, agar time bache

- Blind 75 ke baaki: 217, 242, 347, 238, 125, 11, 704
- MinStack · mergeTwoLists · hasCycle
- T04–T06
- Alag React/Express app banana
- TS conversion practice
- Decorators deep
- Streams deep
- MobX · Swagger deep
