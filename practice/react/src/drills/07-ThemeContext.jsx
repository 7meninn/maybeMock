// Drill 7: Theme + User via Context (useContext). Khud likho, bina dekhe.
// Apna solution 07-ThemeContext.mine.jsx mein likho (gitignored); App use pehle uthata hai.
//
// Problem jo solve karna hai: "prop drilling". Theme ko App → Layout → Header → Button
// tak har level pe prop bana ke bhejna padta hai, chahe beech wale use na karein.
//
// Requirements:
// 1. ThemeContext banao (createContext). Value: { theme: "light" | "dark", toggleTheme }
// 2. ThemeProvider component: state andar rakhe, children ko wrap kare
// 3. Teen level ka tree: Page → Header → ThemeButton. Header ko theme prop NAHI milna chahiye
// 4. ThemeButton toggle kare; Page ka background/color theme ke hisaab se badle
// 5. Custom hook useTheme(): andar useContext. Provider ke bahar use ho to
//    clear error throw kare ("useTheme must be used inside ThemeProvider")
// 6. Doosra context: UserContext { user, login(name), logout }. Header mein "Hi, Bimal" / "Login"
// 7. Bonus: provider ki value ko useMemo se wrap karo. Kyun? (cross-question: naya object har render
//    pe = saare consumers re-render)
// 8. Bonus: theme localStorage mein save, reload pe wahi aaye (useState lazy initializer)
//
// Cross-questions ke liye socho: Context vs Redux kab? Context value badli to kaun re-render hota hai?
// Hint: import { createContext, useContext, useState, useMemo } from "react";

export default function ThemeContextDrill() {
  return <h2>Theme Context: abhi banana hai</h2>;
}
