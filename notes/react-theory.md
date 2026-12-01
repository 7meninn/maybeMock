# React theory (interview ke 2-line answers)

Har drill ke baad uski theory yahan judti hai. Answer bolne layak rakho: 2 line, phir example.

## Drill 1: Counter (component, JSX, useState, events, props)

**Component kya hai?**
Ek JS function jo JSX return karta hai. Naam Capital se shuru hota hai, warna React use HTML tag samjhta hai.

**JSX kya hai?**
HTML jaisa syntax jo build ke time `React.createElement()` calls mein badal jaata hai. `{}` mein sirf expression chalta hai (statement nahi), ek hi parent ya `<>` Fragment hona chahiye, aur `class` ki jagah `className` likhte hain.

**`useState` kya karta hai?**
Component ko memory deta hai jo renders ke beech bachi rehti hai. `setX` call karne pe React component ko re-render karta hai, yaani function dobara chalta hai aur nayi value milti hai.

**Normal `let` variable se kaam kyun nahi chalta?**
Do wajah hain: (1) usko badalne se re-render trigger nahi hota, aur (2) re-render pe function dobara chalta hai, to `let count = 0` phir se 0 ho jaata hai, value bachti hi nahi.

**State snapshot kya hai?**
Ek render ke andar state ki value fixed rehti hai. `setCount(count + 1)` ke turant baad `console.log(count)` purani value hi deta hai, nayi value agle render mein milti hai.

**`setCount(count + 1)` 3 baar call karo to +1 hi kyun hota hai? Fix kya hai?**
Teeno calls same snapshot (`0`) padhti hain, to teeno "1 kar do" bolti hain. Fix hai functional updater `setCount(prev => prev + 1)`: React in functions ko queue mein chalata hai aur har ek ko pichla result deta hai. Rule: jab nayi value purani pe depend kare, `prev =>` use karo.

**Batching kya hai?**
React 18+ ek event ke saare `setState` calls jama karke sirf ek re-render karta hai. React 18 se ye `setTimeout`, promises aur native events mein bhi automatic hota hai.

**Parent re-render hua to child?**
By default saare children bhi re-render hote hain, chahe unke props na badle hon. Re-render ka matlab DOM update nahi hai: React diff karta hai aur DOM mein sirf badla hua hissa chhoota hai. Inline `onClick={() => ...}` har render pe **naya function** banata hai, to child ke props technically badal jaate hain (ye baat `React.memo`/`useCallback` mein kaam aayegi).

**Rules of Hooks, aur hook `if` ke andar kyun nahi?**
Hooks sirf top level pe call karo, condition, loop ya early `return` ke baad nahi. React har component ke hooks ko **call order** se pehchanta hai (1st `useState`, 2nd `useState`, ...). Condition badli to order shift ho jaata hai aur state galat hook ko mil jaati hai.

**Events: `onClick={fn}` vs `onClick={fn()}`?**
`fn` function pass karta hai jo click pe chalega. `fn()` render ke waqt hi call ho jaata hai. Agar wo `setState` karta hai to infinite re-render loop ban jaata hai. Argument bhejna ho to `onClick={() => fn("x")}`.

**Props kya hain?**
Parent se child ko jaane wale arguments, jo ek object mein milte hain. Ye read-only hain aur data upar se neeche jaata hai (one-way data flow). Best practice: signature mein destructure karo aur default value do: `function Button({ children, disabled = false })`.

**Props vs State?**
Props bahar se aate hain aur parent unhe control karta hai, read-only hote hain. State component ki apni memory hai jo `setX` se badalti hai. Dono ke badalne pe re-render hota hai.

**Child parent ki state kaise badle? (lifting state up)**
Parent state rakhta hai aur child ko callback prop deta hai (`onSave`). Child sirf callback chalata hai. Do siblings ko same data chahiye to state unke common parent mein rakho. Naming: prop ka naam `onX`, handler ka naam `handleX`.

**`children` prop?**
Component ke opening aur closing tag ke beech ka content: `<Button>+1</Button>`. Wrapper components (Button, Card, Modal) mein `label` prop se zyada flexible hai, kyunki text, icon ya koi bhi JSX daal sakte ho.

**Anti-pattern: prop ko state mein copy karna**
`useState(props.value)` sirf pehle render pe chalta hai, to parent baad mein value badle to child purani value dikhata hai. Prop seedha use karo. Copy tabhi karo jab wo initial value ho (`initialCount`).

**Custom component ke prop names?**
Native naam rakho (`disabled`, `onClick`, `type`), taaki use karne wala kuch naya na seekhe aur `{...rest}` spread seedha kaam kare.

## Drill 2: Stopwatch (useEffect, cleanup, mount/unmount, useRef, stale closure)

**Mount / Update / Unmount?**
Mount: component pehli baar screen pe aaya. Update: state ya props badle to re-render hua. Unmount: component hata diya gaya aur uski state khatam. Conditional rendering (`{show && <Modal />}`) aur type badalna (`Counter` → `Stopwatch`) bhi mount/unmount hi hai.

**Side effect kya hai, `useEffect` kyun?**
Render ke bahar ki duniya ko chhoone wala kaam (timer, API, listener, `document.title`). Render pure rehna chahiye, isliye effect commit (DOM update) ke **baad** chalta hai.

**Dependency array ⭐**
Bina array: har render ke baad. `[]`: sirf mount pe. `[a, b]`: mount pe aur jab `a` ya `b` badle (React `Object.is` se compare karta hai). Class mapping: `[]` = `componentDidMount`, `[x]` = `componentDidUpdate`, aur cleanup = `componentWillUnmount`.

**Cleanup kab chalta hai? Order kya hai?**
Agle effect se **pehle** (jab deps badlein), aur unmount pe. Order: render → DOM update → purane effect ka cleanup → naya effect. Mount pe koi purana effect nahi hota, to cleanup nahi chalta. Agar effect ne early `return` kiya tha, to us run ka cleanup hai hi nahi.

**Cleanup bhool gaye to?**
Memory leak, unmount ke baad bhi timer chalta rehta hai. Bina deps + bina cleanup ke har render pe naya interval banta hai, phir 2, 4, 8..., aur speed bhaagti hai. Dev mode mein React 18+ StrictMode effects ko jaan-bujhkar 2 baar chalata hai (mount → unmount → mount), taaki missing cleanup pakda jaaye.

**Stale closure kya hai?**
Function (interval ya callback) jis render mein bana, usi render ki state ko closure mein pakad ke rakhta hai. `[isRunning]` + `setElapsed(elapsed + 10)` likho to `elapsed` hamesha 0 dikhta hai, aur screen `00:00.01` pe atak jaati hai. Fix: functional updater `setElapsed(p => p + 10)`.

**Stale closure ko `elapsed` dependency mein daal ke "fix" kyun na karein?**
Chalega, par har 10ms pe `elapsed` badlega, to cleanup → naya interval, yaani har tick pe interval band karke naya banana pad raha hai. Ye wasteful hai aur `setInterval` asal mein `setTimeout` jaisa ban jaata hai. Behtar: functional updater use karo aur deps minimum rakho.

**`setInterval(fn, 10)` accurate hai?**
Nahi. Delay **minimum** hota hai, guarantee nahi. Agar call stack busy ho to callback late chalta hai, aur background tab mein browser timer ko ≥1s tak throttle karta hai. Ye har baar thoda late hona jud ke drift ban jaata hai. Accurate stopwatch: Start pe `startRef.current = Date.now() - elapsed`, aur har tick pe `setElapsed(Date.now() - startRef.current)`. Tick sirf re-render karata hai, sahi time clock se aata hai.

**`useState` vs `useRef`?**
State badle to re-render hota hai, aur wo value screen ke liye hai. Ref (`{ current }`) renders ke beech bachta hai, badalne pe re-render **nahi** hota, aur turant (synchronously) update hota hai. Ref ke use: interval/timeout id, DOM element (`ref={inputRef}`), previous value, start time. Render ke dauraan `ref.current` padhna/likhna anti-pattern hai.

**Interval id ref mein kyun, `let` ya state mein kyun nahi?**
`let id` har render pe dobara ban jaata hai, to Pause handler ko purana id milta hi nahi. State mein rakho to bekaar re-render hoga, aur state async hai: Start pe jaldi do baar click karo to doosre click ko abhi bhi `null` dikhega aur do interval ban jaayenge. Ref turant update hota hai.

**Derived value**
Jo state/props se calculate ho sakta hai (`const Drill = drills[current]`, formatted time), use alag state mat banao. Har render pe calculate kar lo, warna do state ko sync rakhna padega.

**Reconciliation basics**
Re-render ke baad React naye aur purane tree ko compare karta hai. Same position pe type same ho to update karta hai (state bachti hai). Type alag ho to unmount + mount (state reset). Isiliye component ko kabhi doosre component ke andar define mat karo: har render pe naya type banta hai, aur har baar remount hota hai.

**Pure helper component ke bahar**
`formatTime` state/props use nahi karta, to use file level pe rakho. Har render pe naya function nahi banega, aur use alag se test bhi kar sakte ho.

---

## Drill 3: Filter + Sort (controlled input, derived state, keys, immutability)

**Controlled vs uncontrolled input?**
Controlled: value React state se aati hai (`value` + `onChange`), aur state hi source of truth hai, to validate, reset ya transform kar sakte ho. Uncontrolled: value DOM ke paas rehti hai, aur submit pe `useRef` se padhte ho (`defaultValue` deke). Simple form ya file input ke liye theek hai. Sirf `value` diya aur `onChange` nahi, to input read-only ho jaata hai.

**`<select>` React mein?**
Wo bhi controlled hai: `<select value={x} onChange={...}>`. `<option selected>` mat likho. Agar `value` kisi option se match na kare, to browser pehla option dikhata hai, aur UI state se jhooth bolta hai.

**Derived state ⭐**
Jo state/props se calculate ho sakta hai (filtered list, count, unique categories), use state mat banao, render mein calculate karo. `useState(list)` + `useEffect(() => setFiltered(...))` anti-pattern hai: double render, do sources of truth, aur bugs (filter chhoti list pe chalta rehta hai, backspace pe items wapas nahi aate).

**Faceted filter: options kis list se?**
Search ke baad, category filter se pehle wali list se. Final list se nikaaloge to category chunte hi dropdown mein sirf wahi bachegi aur user lock ho jaayega.

**Invalid selection (chuni hui category ab options mein nahi)?**
Derived fix: `const active = options.includes(sel) ? sel : "All"`, aur state ko mat chhedo. Isse search khaali karne pe purani selection apne aap wapas aa jaati hai. `useEffect` mein `setCategory` = extra render + sync bug. Agar reset hi chahiye to search ke event handler mein karo.

**`key` kyun? Index kab galat hai? ⭐**
Key reconciliation mein batata hai ki kaunsa item kaunsa hai. List filter, sort ya insert hoti ho to index key se React galat item ki state/DOM reuse karta hai (input text ya checkbox shift ho jaata hai). Index tabhi chalta hai jab list static ho, kabhi reorder na ho, aur items ki apni state na ho. `Math.random()` kabhi nahi, kyunki har render pe sab remount hoga.

**`sort()` trap / immutability**
`sort()` original array ko mutate karta hai. Props/state/constants pe `[...arr].sort()` ya `arr.toSorted()` (ES2023) use karo. React reference compare karta hai: mutate kiya to "kuch nahi badla" samjhega. `filter`/`map` hamesha naya array dete hain.

**`{count && <X/>}` trap**
`count = 0` hua to screen pe `0` print hoga (`0` falsy hai par valid React child hai). `count > 0 && ...`, `!!count &&`, ya ternary use karo.

**10,000 items pe filter/sort har keystroke pe?**
Pehle measure karo. Slow ho to `useMemo(() => ..., [query, category, sortKey])` lagao, taaki sirf deps badalne pe hi recompute ho. Input lag ke liye debounce (Drill 5) ya `useDeferredValue`, aur DOM bhaari ho to pagination ya virtualization. `useMemo` har jagah mat lagao, uska bhi cost hai.

**Reusable component**
Generic `Select({ options, value, onChange })` category aur sort dono ke liye chala. Display label ko logic ki key mat banao: `{ value: "price-asc", label: "Price: low → high" }`. Defaults ek constant mein rakho, aur comparators ka lookup object component ke bahar.

## Drill 4: Pagination (derived page data, reset in handler, ellipsis)

**Pagination mein state kitni?**
Sirf `page` (aur `pageSize`, `query`). `totalPages = ceil(total / size)`, `start = (page − 1) × size`, `end = min(start + size, total)`, `slice(start, end)`, aur active button: ye sab derived hain. Order: pehle filter/search, phir slice.

**Search ya page size badle to page range se bahar?**
Handler mein `setPage(1)` karo, kyunki user action → handler. `useEffect` se reset karoge to extra render hoga aur ek pal galat page dikhega. Defensive option: `goTo` mein clamp, `Math.min(Math.max(p, 1), totalPages)`. `isLast = page >= totalPages`, taaki 0 results pe bhi Next disabled rahe.

**`<select>` ki value?**
Hamesha string aati hai. Number chahiye to `Number(v)` ya `parseInt(v, 10)`, warna `0 + "10"` = `"010"`.

**Page buttons + ellipsis?**
`Array.from({ length: n }, (_, i) => i + 1)` se pages ka array banao, phir map karke button banao, aur click pe `setPage(n)`. Ellipsis ek pure function `getPageList(page, total)` se aata hai: max 7 slots (first, last, current ± 1, "…"), aur 3 case hain: shuru, beech, end. "…" do baar aa sakta hai, to uski key mein position jodo.

**Pure helper component ke bahar kyun?**
Ye state/props use nahi karta, to har render pe dobara banane ka koi fayda nahi. Logic UI se alag rehta hai (separation of concerns), aur React ke bina plain unit test ho jaata hai: `expect(getPageList(10, 20)).toEqual([1, "…", 9, 10, 11, "…", 20])`.

**Client vs server pagination?**
Client: saara data aa chuka hai, sirf `slice`. Server: `?page=2&limit=10`, aur DB mein `LIMIT 10 OFFSET 10` / `.skip().limit()`, jo bade data ke liye zaroori hai. Bahut bade ya live data pe offset slow hota hai aur rows skip/duplicate ho sakti hain, to cursor-based (`?after=lastId`) use karte hain, jaise infinite scroll mein.

**Bootstrap `disabled` class vs attribute**
Class sirf dikhne mein grey karti hai, button phir bhi clickable rehta hai. Asli rok ke liye `<button disabled>` attribute lagao.

## Drill 5: Debounced search (project setup, folder structure, TS, custom hook, useMemo)

**Project setup kaise karoge?**
`pnpm create vite app --template react-ts` (npm mein `npm create vite@latest app -- --template react-ts`), phir `install` aur `dev`. Pehle boilerplate saaf karo. CRA deprecated hai (Feb 2025). Vite dev mein native ESM serve karta hai, to start aur HMR tez hain, aur production build Rollup se hota hai.

**npm vs pnpm?**
pnpm ek global content-addressable store aur hard links use karta hai, to disk kam lagti aur install tez hota hai. Strict `node_modules` phantom dependencies rokta hai. Wahi use karo jo team/CI use karti hai, aur ek project mein ek hi lock file rakho.

**Folder structure?**
`components/` (UI, PascalCase `.tsx`), `hooks/` (`useX.ts`), `utils/` (pure functions, React nahi), `data/` ya `api/`, `types/`. Ek file mein ek component. Bade app ke liye feature-based (`features/search/...`). Components patle rakho: logic hooks mein, aur pure logic utils mein, taaki test ho sake.

**React + TS basics?**
Props ka `type` banao (`onChange: (v: string) => void`, optional ke liye `?`). `useState` mein type inference chalta hai, `useState<Product[]>([])` / `useState<User | null>(null)` tab likho jab initial value se type pata na chale. Type-only import ke liye `import type`, jo `verbatimModuleSyntax` mein zaroori hai. Vite dev type-check nahi karta, sirf types strip karta hai. Type-check `build` (`tsc -b`) ya editor mein hota hai.

**Debounce vs throttle?**
Debounce: user ruk jaaye tab ek baar chalao, aur har naye trigger pe timer reset hota hai (search, autosave). Throttle: kitni bhi baar trigger ho, max ek baar har X ms mein chalao (scroll, resize).

**`useDebounce` kaise kaam karta hai?**
`useEffect` value badalne pe `setTimeout` lagata hai. Cleanup purana timer `clearTimeout` karta hai, isliye 400ms ke andar naya value aaye to pichla cancel ho jaata hai. Ye cancel hi debounce hai. Cleanup hata do to har value bas delay se set hogi, debounce nahi hoga.

**Custom hook kya hai?**
`use` se shuru hone wala function jo andar doosre hooks use kare, aur stateful logic reuse karne ke liye hota hai, UI ke liye nahi. Har component ko apni alag state milti hai, share nahi hoti. Rules of Hooks iske andar bhi lagte hain. Generic `useDebounce<T>(value: T): T` kisi bhi type ke saath chalta hai.

**Input ko debounce karein ya search ko?**
Do values rakho: `query` (input turant update hota hai, typing smooth rehti hai) aur `debouncedQuery` (search/API isi pe chalti hai). Input ko debounce karoge to typing atkegi.

**`useMemo` yahan kyun?**
Har keystroke pe `App` re-render hota hai. Agar search render mein seedha likha hai, to wo har keystroke pe chalegi aur debounce bekaar ho jaayega. `useMemo(() => search(...), [debouncedQuery])` sirf debounced value badalne pe chalta hai. API call ho to wo `useEffect([debouncedQuery])` mein jaati hai. StrictMode dev mein `useMemo` ka function 2 baar chalta hai, isliye log double dikhte hain.

**Presentational component**
`SearchBox` ke paas state nahi hai, wo `value` + `onChange(string)` leta hai. Parent ko DOM event ki details nahi jaanni padti, ye abstraction hai. Accessibility ke liye `aria-label` lagao jab visible label na ho.

## Drill 6: Fetch with loading/error (API layer, AbortController, status union)

**`fetch` 404/500 pe reject karta hai?** ⭐
Nahi. Sirf network failure ya abort pe reject karta hai. HTTP error pe bhi promise resolve hota hai, isliye `if (!res.ok) throw new Error(...)` khud likhna padta hai. axios 4xx/5xx pe khud reject karta hai.

**`useEffect(async () => ...)` kyun nahi?**
Async function Promise lautata hai, jabki React effect se sirf cleanup function ya `undefined` expect karta hai. Andar ek async function banake call karo, ya `.then/.catch` use karo.

**API layer alag kyun?**
Components ko URL, params ya response ka shape nahi pata hona chahiye. API badli to sirf `api/` file badlegi. Query string ke liye `URLSearchParams` use karo, jo encoding khud kar deta hai. API function error throw karta hai, catch nahi karta, kyunki error pe kya dikhana hai ye UI decide karta hai.

**Loading/error/data: teen boolean ya ek status?**
Ek `status` union (`"idle" | "loading" | "error" | "success"`) rakho, taaki impossible states (loading + error dono true) ban hi na sakein. TS discriminated union mein `products` sirf success mein aur `error` sirf error mein hota hai, aur `status` check karte hi TS type narrow kar deta hai.

**Race condition kya hai, fix kya hai?** ⭐
"mou" ki slow response "mouse" ke baad aaye to wo naye results ko overwrite kar deti hai, aur input aur list match nahi karte. Fix: effect mein `new AbortController()`, `fetch(url, { signal })`, aur cleanup mein `controller.abort()`, jisse purani request network se cancel ho jaati hai. Alternative: `let ignore = false`, cleanup mein `ignore = true`, aur response pe `if (!ignore) setState`.

**Abort ka error?**
Abort hone pe fetch `AbortError` se reject karta hai. Ise ignore karo (`if (controller.signal.aborted) return`), warna har keystroke pe error flash hoga. Catch mein `err` ka type `unknown` hota hai, to `.message` padhne se pehle `err instanceof Error` check karo.

**Effect mein `setLoading(true)`? (React 19 lint)**
`eslint-plugin-react-hooks` v7 ka `set-state-in-effect` rule effect body mein synchronous `setState` ko flag karta hai, kyunki usse cascading render hota hai. Modern pattern: result ke saath uski `key` (query + attempt) save karo, aur loading derive karo (`result.key !== requestKey`). State sirf async callback mein set karo. Retry: `attempt` counter badhao, key badlegi aur effect dobara chalega.

**Production mein?**
TanStack Query / RTK Query caching, dedupe, retry, background refetch, race conditions aur stale data sab sambhal lete hain. Hand-written version yeh dikhane ke liye hai ki andar kya hota hai.

## Theory-only (drill nahi, sirf bolna aana chahiye)

**SSR vs CSR vs SSG, aur Next.js kyun?**
CSR (Vite/CRA): browser khaali HTML + JS bundle leta hai, phir render karta hai, isliye first paint slow hai aur SEO kamzor. SSR: server har request pe HTML banata hai, phir client "hydrate" karke interactive banata hai. SSG: HTML build time pe banta hai (blogs/docs). Next.js ye teeno deta hai, file-based routing aur API routes ke saath.

**React Server Components (RSC) kya hain?**
Ye components sirf server pe chalte hain: DB/API seedha padh sakte hain aur unka JS browser mein jaata hi nahi (bundle chhota). Interactivity (state, onClick) chahiye to file ke top pe `"use client"`. Next.js App Router mein default server component hota hai.

**Hydration kya hai? Hydration mismatch?**
Server ka HTML aur client ka pehla render same hona chahiye; React existing DOM pe event handlers jodta hai. Mismatch tab hota hai jab render mein `Date.now()`, `Math.random()` ya `window` use ho. Fix: aisi cheez `useEffect` mein karo.

**React 19 mein naya kya hai?**
- Actions: `<form action={fn}>`, `useActionState` (pending + result), `useFormStatus`
- `useOptimistic`: UI turant update, server fail ho to wapas
- `use(promise | context)`: Suspense ke saath promise padhna, aur condition ke andar bhi chal sakta hai
- `ref` ab normal prop hai, `forwardRef` ki zaroorat kam
- React Compiler: memo/useCallback apne aap lagata hai (build step)
- `<title>`/`<meta>` component ke andar likh sakte ho

**Bade React app ka folder structure?**
Feature-based (by domain) rakho, type-based (saare components ek folder) nahi:
`src/features/cart/{components, hooks, api, cartSlice.js}`, `src/shared/{ui, hooks, utils}`, `src/app/{routes, store, providers}`. Rule: feature apne andar ki cheezein export kare (`index.js`), dusra feature andar ki files seedha import na kare.

**Custom hook design ke rules?**
Naam `use` se. Ek kaam kare. Object return karo jab 3+ values hon (`{ data, loading, error }`), array jab 2 hon aur rename karna common ho (`[value, setValue]`). Andar side effects ka cleanup khud kare. Hook logic share karta hai, state nahi.

**State kahan rakhein? (decision order)**
1. Ek component ka hai → `useState`
2. Do siblings ko chahiye → common parent mein lift karo
3. Bahut door tak, kam badalta hai (theme, user, locale) → Context
4. Bahut jagah, baar baar badalta hai, complex updates → Redux Toolkit / Zustand
5. Server se aaya data → TanStack Query / RTK Query (cache, refetch, dedupe)
6. URL mein rakhne layak (filters, page, tab) → search params
