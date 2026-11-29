// Drill 3: Filter + Sort list. Khud likho, bina dekhe.
// Apna solution 03-FilterSort.mine.jsx mein likho (gitignored); App use pehle uthata hai.
//
// Requirements:
// 1. PRODUCTS ko list mein dikhao: "name · category · ₹price"
// 2. Search box (controlled input): naam se filter, case-insensitive ("PEN" → "Pen", "Pencil")
// 3. Category dropdown: "All" + har unique category (list hardcode NAHI, PRODUCTS se nikaalo)
// 4. Sort dropdown: "Price: low → high", "Price: high → low", "Name: A → Z"
// 5. Teeno saath kaam karein (search + category + sort)
// 6. Kuch match na ho to "No products found"
// 7. Upar "Showing X of Y" dikhao
// 8. PRODUCTS array kabhi mutate NAHI hona chahiye
// 9. Bonus: "Clear filters" button jo teeno ko default pe le aaye
//
// Rules: filtered list ke liye alag state MAT banao. Har <li> pe sahi key.
// Hint: import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Pen", category: "Stationery", price: 20 },
  { id: 2, name: "Notebook", category: "Stationery", price: 60 },
  { id: 3, name: "Headphones", category: "Electronics", price: 1500 },
  { id: 4, name: "Mouse", category: "Electronics", price: 700 },
  { id: 5, name: "Pencil", category: "Stationery", price: 10 },
  { id: 6, name: "T-shirt", category: "Clothing", price: 499 },
  { id: 7, name: "Keyboard", category: "Electronics", price: 1200 },
  { id: 8, name: "Jeans", category: "Clothing", price: 1299 },
  { id: 9, name: "Eraser", category: "Stationery", price: 5 },
  { id: 10, name: "Cap", category: "Clothing", price: 299 },
];

export default function FilterSort() {
  return <h2>Filter + Sort: abhi banana hai ({PRODUCTS.length} products)</h2>;
}
