// Drill 13: Custom hook useFetch, phir TanStack Query. Khud likho, bina dekhe.
// Apna solution 13-UseFetchQuery.mine.jsx mein likho (gitignored).
// Drill 6 (fetch with loading/error) ke BAAD karo.
//
// Part A: useFetch(url) custom hook
// 1. Return { data, loading, error, refetch }
// 2. url badle to dobara fetch. Purana request AbortController se cancel (cleanup mein abort)
// 3. Race condition: jaldi jaldi url badlo, purana slow response naye ko overwrite NA kare
// 4. Simple cache: same url dobara aaye to Map se turant do (module level Map)
// 5. Do alag components mein use karo: hook logic share hota hai, STATE share nahi hoti. Kyun?
//
// Part B: same cheez TanStack Query se
// 6. QueryClientProvider se wrap, useQuery({ queryKey: ["user", id], queryFn })
// 7. Dekho kya free mila: caching, dedupe, refetch on window focus, retry, isLoading/isError
// 8. useMutation se ek POST (fake), success pe invalidateQueries
//
// API: https://jsonplaceholder.typicode.com/users/1 (id 1..10)
// Bolna aana chahiye: custom hook kab banate ho? (logic 2+ jagah repeat) Naam "use" se kyun?
// (Rules of Hooks lint ke liye) Server state vs client state.
// Hint: import { QueryClient, QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";

export default function UseFetchQuery() {
  return <h2>useFetch / TanStack Query: abhi banana hai</h2>;
}
