// Drill 4: Pagination (mentor ka example: "grid mein 100 items, 10 per page,
// neeche next/prev + kisi bhi page pe jao"). Khud likho, bina dekhe.
// Apna solution 04-Pagination.mine.jsx mein likho (gitignored); App use pehle uthata hai.
//
// Requirements:
// 1. ITEMS (100 items) ko grid mein dikhao, ek page pe 10
// 2. Neeche: "Prev", page numbers (1 2 3 ... 10), "Next"
// 3. Current page ka button highlighted/disabled
// 4. Page 1 pe Prev disabled, last page pe Next disabled
// 5. Upar "Showing 11–20 of 100"
// 6. "Per page" dropdown: 5 / 10 / 20. Badalne pe totalPages sahi ho, aur page range mein rahe
// 7. Bonus: search box. Search badle to page 1 pe wapas jao (Drill 3 se jodo)
// 8. Bonus: bahut pages hon to "1 … 4 5 6 … 20" (ellipsis)
//
// Rules: sirf `page` (aur perPage) state. Current page ke items, totalPages: sab DERIVED.
// Hint: import { useState } from "react";

const ITEMS = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, title: `Item ${i + 1}` }));

export default function Pagination() {
  return <h2>Pagination: abhi banana hai ({ITEMS.length} items)</h2>;
}
