// Drill 2: Stopwatch (mentor ka example). Khud likho, bina dekhe.
// Apna solution 02-Stopwatch.mine.jsx mein likho (gitignored); App use pehle uthata hai.
//
// Requirements:
// 1. Time "mm:ss.cs" format mein dikhao (cs = centiseconds, 1/100 sec). Shuru mein 00:00.00
// 2. Start, Pause, Reset buttons
// 3. Start dabao to time chalne lage, Pause pe ruke, dobara Start pe WAHIN se aage chale
// 4. Reset: time 00:00.00 aur stopwatch ruka hua
// 5. Start ko 2 baar dabane se speed double NAHI honi chahiye (do interval nahi banne chahiye)
// 6. Component hatne pe (doosre drill pe jao) interval saaf ho jaana chahiye
// 7. Bonus: "Lap" button jo current time ki list neeche dikhaye
// 8. Bonus: 1 minute baad bhi accurate rahe (drift nahi). Hint: Date.now()
//
// Pehle "har 10ms pe +10" wala simple version banao. Accuracy baad mein.
// Hint: import { useState, useEffect, useRef } from "react";

export default function Stopwatch() {
  return <h2>Stopwatch: abhi banana hai</h2>;
}
