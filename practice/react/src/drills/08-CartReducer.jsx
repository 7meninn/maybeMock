// Drill 8: Shopping cart with useReducer. Khud likho, bina dekhe.
// Apna solution 08-CartReducer.mine.jsx mein likho (gitignored).
//
// Kab useReducer? Jab state ke kai hisse saath badlein aur update logic bada ho.
// Saara "kya badla" logic ek PURE function (reducer) mein, component sirf dispatch kare.
//
// Requirements:
// 1. PRODUCTS list, har ek ke saath "Add to cart"
// 2. State: { items: [{ id, name, price, qty }] }
// 3. Actions: ADD (same item dobara = qty+1), REMOVE, INCREMENT, DECREMENT (qty 0 pe item hatao), CLEAR
// 4. Cart mein har item: name, qty, - / + buttons, line total
// 5. Total items aur grand total dikhao. Ye DERIVED hain: state mein MAT rakho
// 6. Reducer pure ho: state mutate NAHI (push/splice nahi), naya object/array return karo
// 7. Unknown action pe error throw karo (default case)
// 8. Bonus: reducer ko component ke bahar likho aur console mein 2-3 asserts se test karo
//    (pure function hai, React ke bina test ho sakta hai: yahi iska fayda hai)
// 9. Bonus: Drill 7 jaisa CartContext banao jo { state, dispatch } de, taaki Header mein cart count dikhe
//    (Context + useReducer = "chhota Redux")
//
// Hint: import { useReducer } from "react";
//       const [state, dispatch] = useReducer(reducer, initialState);

const PRODUCTS = [
  { id: 1, name: "Pen", price: 20 },
  { id: 2, name: "Notebook", price: 60 },
  { id: 3, name: "Bag", price: 900 },
];

export default function CartReducer() {
  return <h2>Cart (useReducer): abhi banana hai. Products: {PRODUCTS.length}</h2>;
}
