# Mistakes Log (GC se pehle ye file zaroor revise karni hai)

## Day 1: JS core, Round 1 (hoisting, scope, coercion): 5.75 / 8

### ❌ Block scope + TDZ (shadowing)
```js
let x = 1;
{ console.log(x); let x = 2; }   // ReferenceError, 1 NAHI
```
Block ke andar `let x` **poore block** ke liye hoist hota hai aur bahar wale `x` ko shadow kar deta hai. Line 1 tak wo TDZ mein hai, isliye ReferenceError aata hai. JS ye nahi dekhta ki "abhi tak declare nahi hua to bahar wala le lo".

### ❌ `[] == false` → `true`
Loose equality mein dono taraf **number** mein convert hote hain: `[]` → `""` → `0`, aur `false` → `0`, to `0 == 0` → `true`.
Par `if ([])` phir bhi chalta hai, kyunki truthiness check mein conversion nahi hota, wahan object hamesha truthy hai. Isiliye `===` use karo.

### ❌ `&&` / `||` / `??` kya return karte hain
Ye boolean nahi, **operand khud** return karte hain:
- `a || b` → pehla **truthy** value, warna last value
- `a && b` → pehla **falsy** value, warna last value
- `a ?? b` → `a`, jab tak wo `null`/`undefined` na ho
```js
"" && "hello"   // ""
"hi" && "hello" // "hello"
0 || "default"  // "default"
0 ?? "default"  // 0
```
Real use: `user && user.name` (guard), `count ?? 10` (jab 0 bhi valid value ho).

### ⚠️ Falsy values: poori list (8)
`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.
Inke alawa sab truthy hai, jaise `[]`, `{}`, `"0"`, `"false"`.

### ⚠️ Precise wording
- `var`: hoist hota hai **aur `undefined` se initialize** bhi ho jata hai. `let`/`const` hoist hote hain par uninitialized rehte hain (TDZ).
- `NaN === NaN` → `false`. Ye bug nahi hai, IEEE-754 spec yahi kehta hai. Check ke liye `Number.isNaN(x)` ya `Object.is(x, NaN)` use karo.
- `const` ka matlab hai ki **binding reassign nahi ho sakti** (primitive ho ya object, dono pe). Object ke andar ka data mutate ho sakta hai. Use rokna ho to `Object.freeze` (sirf shallow).

## Day 1: JS core, Round 2 (closures, `this`): 4 / 8

### ❌ Method ko variable mein nikaalne se `this` kho jata hai
```js
const fn = obj.regular;  // regular() { return this.name }
fn();  // strict mode: this = undefined → TypeError (undefined nahi!)
```
Non-strict mode mein `this` = globalThis hota hai, aur result `undefined` aata hai. Par class/ESM mein default strict mode hai, isliye crash. Fix: `obj.regular.bind(obj)`.

### ❌ `bind` hard binding hai, dobara nahi badalti
```js
const a = show.bind({x:1});
a.bind({x:2})();     // 1
a.call({x:3});       // 1
```
Pehla `bind` jeet jata hai. Uske baad `bind`/`call`/`apply` us `this` ko nahi badal sakte. Sirf `new` override kar sakta hai.

### ❌ `var` loop + setTimeout ko 0 1 2 print karwana
```js
// 1. IIFE: har iteration ka apna scope
for (var i = 0; i < 3; i++) ((j) => setTimeout(() => console.log(j), 0))(i);
// 2. setTimeout ka 3rd argument callback ko pass hota hai
for (var i = 0; i < 3; i++) setTimeout((j) => console.log(j), 0, i);
// 3. bind
for (var i = 0; i < 3; i++) setTimeout(console.log.bind(null, i), 0);
```

### ⚠️ Closure: interview wali definition
"Closure = function + uska lexical environment. Function apne bahar ke variables **yaad rakhta hai, outer function return hone ke baad bhi**."
Use cases: data privacy (counter, module pattern, `#private` se pehle), `once`/`memoize`/`debounce` (timer id closure mein), function factories (`multiplyBy(2)`), event handlers.
Gotcha: closure badi cheezein pakde rahe to memory leak ho sakta hai, jaise listener ko remove na karna.

### ⚠️ `new` ke 4 steps (order matter karta hai)
1. Naya khaali object banta hai
2. Uska `[[Prototype]]` = `Constructor.prototype`
3. Constructor `this` = wo object leke chalta hai
4. Wo object return hota hai, **jab tak constructor khud koi object return na kare**

### ❌ `this` ke 4 rules (priority high → low)
1. **`new`** → naya object
2. **Explicit**: `call`/`apply`/`bind` → diya hua object (bind hard hai)
3. **Implicit**: `obj.method()` → dot se pehle wala object
4. **Default**: plain call `fn()` → strict mein `undefined`, warna `globalThis`

**Arrow function**: iska apna `this` hota hi nahi. Ye lexical hai, yaani jahan likha gaya wahan ka `this`. `call`/`bind`/`new` kuch nahi badal sakte, aur `new` lagao to TypeError aata hai.

## Day 1: JS core, Round 3 (event loop, promises): 5 / 8

### ❌ `.catch` ke baad chain **chalti rehti hai**
```js
.then(() => { throw new Error("boom") })
.then(() => console.log("never"))         // skip
.catch(e => { console.log(e.message); return 10; })  // "boom"
.then(x => console.log(x))                // 10 ✅ chalega
.finally(() => console.log("done"))       // "done"
```
`catch` error ko **handle** karke ek naya resolved promise deta hai (jo bhi return kiya, wahi value). Isliye uske baad wale `then` chalte hain. `then` ki return value tabhi print hogi jab koi use `console.log` kare (`2` kabhi print nahi hua).
`finally` ko koi argument nahi milta, aur ye value ko pass-through kar deta hai.

### ❌ `resolve()` function ko rokta nahi
```js
new Promise(res => { console.log("exec"); res("ok"); res("again"); console.log("after resolve"); })
// exec → after resolve → sync → ok
```
Executor **synchronously** chalta hai. `resolve` sirf state set karta hai, `return` nahi karta. Pehla `resolve` jeet jata hai, baaki ignore hote hain.

### ⚠️ try/catch sirf `await` kiye gaye promise ko pakadta hai
`Promise.reject()` bina `await` ke chalaoge to try/catch se bahar nikal jayega. Node 15+ mein ye **unhandled rejection → process crash** hai. Fix: `await Promise.reject(...)` (ya `return await`).

### ❌ `forEach` async ka wait nahi karta
```js
[1,2,3].forEach(async id => { await delay(100); console.log(id); });
console.log("done");   // "done" TURANT, phir ~100ms baad 1 2 3 ek saath
```
```js
for (const id of ids) await fetchUser(id);           // sequential (~300ms)
await Promise.all(ids.map(id => fetchUser(id)));     // parallel (~100ms)
```

### ⚠️ Theory card (interview mein bol ke batana padega)
- **Microtask**: `.then/catch/finally`, `await` ke baad ka code, `queueMicrotask`, `MutationObserver`. **Macrotask**: `setTimeout`, `setInterval`, I/O, UI events, `setImmediate` (Node).
- Order: poora sync code → **saare** microtasks (beech mein naye microtask bane to wo bhi) → **ek** macrotask → phir se saare microtasks → …
- `all`: sab pass hone chahiye, pehla reject aate hi fail (dashboard jahan sab data zaroori ho). `allSettled`: kabhi reject nahi hota, sabka status deta hai (bulk email ya partial dashboard). `any`: pehla success, sab fail hon to `AggregateError` (multiple CDN/mirror). `race`: pehla jo settle ho, chahe pass ya fail (timeout lagana).

---

## Round 4 (Sat 28 Nov): weak-spot re-drill, ~5.7/9 (63%)

✅ Sahi: `.catch` chain flow (Q4), same promise pe do `.then` (Q5), event loop puzzle A C G D F B E (Q6), sequential vs parallel code (Q8). Round 3 ke `.catch` aur event-loop galtiyan fix ho gayi.

### ⚠️ Lost `this` ka exact output bolo
```js
const handler = new Btn().click; handler();
// TypeError: Cannot read properties of undefined (reading 'label')
```
Sirf "this kho jayega" kaafi nahi. Class body **strict** hoti hai, isliye `this` = `undefined` (global nahi), aur `undefined.label` = **TypeError**.

### ❌ Lost `this` fix karne ke 3 tareeke
```js
class Btn {
  constructor() { this.label = "Save"; this.click = this.click.bind(this); } // 1. constructor mein bind
  // 2. arrow class field: har instance ki apni copy, this lexical
  clickArrow = () => this.label;
}
const b = new Btn();
button.addEventListener("click", () => b.click());               // 3. call-site pe wrapper arrow
```
Trade-off: arrow field har instance pe nayi function banata hai (prototype pe nahi hota). React class components mein ye hi pattern tha.

### ❌ Arrow function ko `new` nahi kar sakte
```js
const Person = (name) => { this.name = name; };
new Person("A");   // TypeError: Person is not a constructor
```
Arrow ke paas apna `this` nahi, `prototype` nahi, `[[Construct]]` nahi. `new` ke 4 steps arrow pe chal hi nahi sakte. (`arguments` aur `super` bhi nahi hote.)

### ❌ try/catch bina `await` ke async error nahi pakadta
```js
function run1() { try { fail(); } catch { console.log("caught 1"); } }   // ❌ nahi pakda
async function run2() { try { await fail(); } catch (e) { console.log("caught 2", e.message); } } // ✅ caught 2 boom
```
`async` function kabhi **throw** nahi karta: wo ek **rejected promise return** karta hai. `run1` mein try block sync khatam ho gaya, rejection baad mein aaya → **unhandled rejection**, Node crash.
- `return fail()` try ke andar → error caller ko jayega, ye catch nahi chalega.
- `return await fail()` → yahi catch pakdega. Isliye try ke andar `return await` likho.

### ❌ `Promise.all` reject hone pe baaki promises chalte rehte hain
Promise "run" nahi hota, wo ek already-chal-rahe kaam ka **result** hai. `fetchUser(1)` call hote hi request chali gayi. `Promise.all` pehle reject pe **turant reject** hota hai, lekin baaki requests chalti rehti hain, bas unke results ignore hote hain. Rokna ho to `AbortController` (`fetch(url, { signal })`).
Baaki results bhi chahiye → `Promise.allSettled`.

### 💡 Q8 polish
- `return await Promise.all(...)` mein `await` faltu hai (try/catch na ho to): `return Promise.all(ids.map(fetchUser))`.
- Lekin `ids.map(fetchUser)` se careful: `map` `(value, index, arr)` bhejta hai. `parseInt` wala bug yahi hai (`["1","2"].map(parseInt)` → `[1, NaN]`).
- Error case: sequential mein pehli fail pe loop ruk jata hai (aage fetch nahi honge); parallel mein `Promise.all` reject. Fix: loop ke andar try/catch, ya `allSettled`.

## React Drill 1: Counter (Sun 29 Nov), cross-q 3.5 / 5

### ❌ Hook `if` ke andar kyun nahi?
"if allowed nahi hai" wajah nahi hai. **Asli wajah:** React hooks ko **call order** se pehchanta hai. Condition false hui to ek hook skip ho jaata hai, aur uske baad ke saare hooks ko galat state mil jaati hai. Early `return` ke baad hook likhna bhi isi wajah se galat hai.

### ⚠️ `let count` kyun nahi chalta: dono wajah bolo
(1) Re-render trigger nahi hota. (2) Re-render pe `let count = 0` dobara chalta hai aur value reset ho jaati hai.

### ⚠️ Re-render: ek line aur jodo
"1 re-render" ke saath **batching** shabd bolo. Child re-render wale sawaal mein ye bhi bolo: inline `() => ...` har render pe naya function hai, to child ke props technically badal jaate hain.

### 💡 Code habits
- `cond ? true : false` → seedha `cond`
- `==` → `===` (3 baar tokna pada)
- Updater mein outer state ka naam mat lo: `setCount(prev => prev + 1)`, `count => count + 1` nahi (shadowing)
- Custom prop ka naam native jaisa: `disabled`, `disable` nahi

## React Drill 2: Stopwatch (Sun 29 Nov), cross-q 2 / 4

### ⚠️ Start pe cleanup chalta hai ya nahi?
Start **pehla render nahi hai**. Mount pehle ho chuka tha, aur us effect ne `!isRunning` pe early `return` kiya tha, to uska cleanup `undefined` tha. Start pe: re-render → purana cleanup (kuch nahi) → naya effect (interval bana). Pause pe: re-render → cleanup (`clearInterval`) → naya effect (early return).

### ⚠️ `setElapsed(elapsed + 10)`: "kyun" bhi bolo
`00:00.01` pe atakta hai, kyunki interval pehle render mein bana tha aur closure mein `elapsed = 0` pakda hua hai (**stale closure**). Har tick `0 + 10` set karta hai.

### ❌ `elapsed` ko deps mein daalne ka nuksaan
"Complex ho jaayega" jawab nahi hai. Asli baat: har 10ms pe effect cleanup + naya interval banata hai. Ye wasteful hai aur asal mein setTimeout jaisa ban jaata hai. Functional updater se deps minimum rakho.

### ⚠️ Drift: wajah aur fix dono bolo
Wajah: timer delay minimum hota hai (busy call stack, background tab throttling ≥1s). Fix: `startRef = Date.now() - elapsed`, aur har tick pe `Date.now() - startRef.current`.

### ❌ Bug ko chala ke nahi dekha
Bina deps/cleanup wala bug khud chala ke dekhna tha. Jo bug dekh liya, wo yaad rehta hai.

## React Drill 3: Filter + Sort (Sun 29 Nov), cross-q skip kiye

### ❌ Derived state ko `useState` + `useEffect` mein daala
Pehla version: `useState(PRODUCTS)` + effect mein `setList(list.filter(...))`. Ye already filtered list pe filter karta tha, to backspace pe items wapas nahi aate the. Deps bhi `query` likha tha, `[query]` nahi. **Rule:** jo calculate ho sakta hai, wo render mein `const` hai.

### ❌ Child mein parent ka variable use kiya
`Select` ke andar `value={category}` likha, jabki `category` parent ki state thi, to `ReferenceError`. Child ko parent ka data **sirf props** se milta hai.

### ⚠️ Har product ka option bana diya (duplicates), "All" nahi tha, `<li>`/`<option>` pe key nahi thi
Fix: `["All", ...new Set(list.map(p => p.category))]`, aur `key={p.id}`.

### ⚠️ Edge case miss: chuni hui category search ke baad options se gayab
Dropdown "All" dikhata tha par list khaali thi. Fix: derived `activeCategory`.

### 💡 Cross-q ke jawab nahi diye (#2 `0 &&`, #3 index key, #4 10k items/useMemo, #5 uncontrolled)
Answers `react-theory.md` ke Drill 3 section mein hain. GC se pehle zaroor padhna.

## React Drill 5: Debounced search (Tue 1 Dec), cross-q 2.5 / 4

### ❌ API call `useMemo` mein?
Nahi, `useEffect` mein. `useMemo` render ke dauraan chalne wali **pure, synchronous** calculation ke liye hai. `fetch` side effect hai aur async hai: `useMemo` sirf Promise lautayega, data nahi. Cleanup/abort ka koi tareeka nahi, aur StrictMode/cache drop pe double request jaati hai. Sahi: `useEffect(() => { fetch... }, [debouncedQuery])` + data/loading/error state, ya TanStack Query.

### ⚠️ Race condition: "screen pe kya dikhega" bhi bolo
Pehli ("mou") response baad mein aayi to "mouse" ke results ko **overwrite** kar degi, aur input "mouse" dikhega par list "mou" ki. Fix: cleanup mein `controller.abort()`, ya `let ignore = false` + cleanup mein `ignore = true`.

### ⚠️ Custom hook state: "kyun" bhi bolo
Har component mein hook call ki apni alag state hoti hai. Hook logic share karta hai, state nahi. State share karni ho to lift up karo ya Context use karo.

### 💡 Throttle hook: implementation detail
`useRef` mein last run time rakho. Gap ≥ interval ho to turant update karo (leading). Warna bache hue time ka timer lagao, taaki aakhri value bhi aaye (trailing).

## React Drill 6: Fetch + loading/error (Tue 1 Dec), cross-q ~2.75 / 5

### ⚠️ 404 → poori chain bolo
`fetch` resolve hota hai → `!res.ok` pe `throw` → `searchProducts` ka promise reject → hook ka `.catch` → error result → `status: "error"` → UI mein message + Retry.

### ⚠️ Race condition "thode time" ke liye nahi
Debounce ke baad bhi race hoti hai: user "pho" ke baad 400ms ruka (request gayi), phir "ne" likha. Agar purani response **baad mein** aayi, to classic code mein galat data **hamesha ke liye** reh jaata hai, thodi der ke liye nahi. Hamare key-based code mein galat data nahi dikhta, par bina abort ke "Loading…" atak sakta hai. Isliye abort zaroori hai.

### ❌ 3 alag `useState` ka problem "3 render" nahi hai
Batching (React 18+) teeno set calls ko ek hi render bana deta hai (Drill 1!). Asli problem **impossible states** hai: `isLoading` aur `isError` dono `true`, ya error ke saath purana `data`. Har jagah teeno ko sahi order mein reset karna yaad rakhna padta hai. Status union se ye bug ban hi nahi sakta.

### ❌ "Production mein khud likhoge?" → "AI likhega" mat bolo
SME list mein "vibe coding ya human-in-the-loop?" explicitly hai. Jawab: *"Nahi. Production mein TanStack Query / RTK Query use karunga, jo caching, dedupe, retry, race conditions aur refetch on focus sambhalta hai. Hand-written version sirf ye dikhane ke liye hai ki andar kya hota hai. AI se code likhwaun to bhi khud review aur test karke hi merge karta hoon."*
