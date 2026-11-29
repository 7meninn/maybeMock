// Drill 12: Global state: Redux Toolkit vs Zustand. Khud likho, bina dekhe.
// Apna solution 12-GlobalStore.mine.jsx mein likho (gitignored).
//
// Same chhota app do baar banao, taaki fark khud dikhe:
// <CartBadge /> (header mein item count) aur <ProductList /> (Add/Remove) SIBLINGS hain,
// koi prop pass NAHI hoga.
//
// Part A: Redux Toolkit
// 1. cartSlice = createSlice({ name, initialState, reducers: { add, remove, clear } })
//    Reducer mein `state.items.push()` likh sakte ho. Kyun allowed hai? (Immer)
// 2. store = configureStore({ reducer: { cart: cartSlice.reducer } })
// 3. <Provider store={store}> se wrap, useSelector se padho, useDispatch se action bhejo
// 4. Async: createAsyncThunk se fake fetchProducts (pending/fulfilled/rejected → loading/error)
// 5. Selector: selectTotal ko useSelector(state => ...) mein derive karo
//
// Part B: Zustand
// 6. const useCart = create((set) => ({ items: [], add: (p) => set(...), ... }))
// 7. Provider ki zaroorat nahi. CartBadge sirf useCart(s => s.items.length) le, poora store nahi.
//    Kyun? (selector = sirf wo badle to re-render)
//
// Bolna aana chahiye: Redux ke 3 principles (single store, state read-only/actions se badle,
// pure reducers). Context vs Redux vs Zustand kab kya? Server state (API data) ke liye
// TanStack Query, client state ke liye ye.
// Hint: import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";
//       import { Provider, useSelector, useDispatch } from "react-redux";
//       import { create } from "zustand";

export default function GlobalStore() {
  return <h2>Redux Toolkit / Zustand: abhi banana hai</h2>;
}
