// Drill 11: React Router (package "react-router", v7+ mein "react-router-dom" ki zaroorat nahi). Khud likho, bina dekhe.
// Apna solution 11-MiniRouter.mine.jsx mein likho (gitignored).
//
// Note: ye drill browser ka URL badlega. Reload pe App pehle drill pe aa sakta hai; normal hai.
// Isliye MemoryRouter se shuru karo (URL nahi badalta), samajh aa jaye to BrowserRouter try karo.
//
// Requirements:
// 1. Routes: "/" Home, "/products" list, "/products/:id" detail, "/login", "*" NotFound
// 2. Layout route: Navbar (NavLink, active link bold) + <Outlet /> jahan child page aaye
// 3. Products list mein <Link to={`/products/${id}`}>; detail page useParams se id padhe
//    Galat id → "Product not found"
// 4. "/products?sort=price" : useSearchParams se sort padho aur badlo (URL = state)
// 5. Protected route: "/dashboard" sirf logged-in user ke liye, warna <Navigate to="/login" replace />
// 6. Login page: button click → login() → useNavigate() se wapas wahan jahan se aaye the
//    (hint: location.state.from)
// 7. Bonus: detail page lazy load: React.lazy + <Suspense fallback>
//
// Cross-questions: <a href> vs <Link>? (full reload vs client-side) SPA mein server pe 404 kyun aata hai
// direct URL pe? (server ko index.html pe fallback chahiye)
// Hint: import { MemoryRouter, Routes, Route, Link, NavLink, Outlet, useParams,
//                useNavigate, useSearchParams, Navigate, useLocation } from "react-router";

export default function MiniRouter() {
  return <h2>Mini Router: abhi banana hai</h2>;
}
