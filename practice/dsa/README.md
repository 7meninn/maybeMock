# DSA Practice (GC level)

GC mein DSA LeetCode-hard nahi hota. Ye **JS mein practical problem solving** hota hai, jahan edge cases, clean code aur complexity batana zaroori hai. Is set mein 3 cheezein hain:
- SME-style questions
- Blind 75 ke sabse kaam ke patterns
- JS mein data structures khud implement karna

| File | Kya hai | Problems |
|---|---|---|
| `01-sme-problems.js` | 🔴 SME-style JS problems: flatten (bina inbuilt), frequency via `reduce`, longest string, salary sum, longest consecutive, group anagrams, search range, reverse string, second largest, first non-repeating, remove duplicates, move zeroes, two sum, missing number, rotate array, subarray sum = K | 16 |
| `02-blind75-core.js` | 🟠 Blind 75 patterns: 217, 242, 347 (hashing) · 238 (prefix/suffix) · 121, 53 (greedy/Kadane) · 125, 15, 11 (two pointers) · 3 (sliding window) · 704 (binary search) | 11 |
| `03-data-structures.js` | 🔴 Khud implement karo: Stack, Valid Parentheses, MinStack, LinkedList (+ reverse, merge, cycle), BST (insert, traversals, height), HashMap (bina `Map`), localStorage, LRU Cache | 13 |

EventEmitter `polyfills/` mein hai.

## Run
```bash
node --test practice/dsa/01-sme-problems.test.js
node --test practice/dsa/02-blind75-core.test.js
node --test practice/dsa/03-data-structures.test.js
```
Ek problem ke tests:
```bash
node --test --test-name-pattern="groupAnagrams" practice/dsa/01-sme-problems.test.js
```

Kuch tests complexity bhi check karte hain:
- `searchRange` aur `binarySearch` count karte hain ki tumne kitne index padhe. Linear scan fail hoga.
- `subarraySum` pe 50k items ka time limit hai. O(n²) fail hoga.

Apne answers alag rakhne hain (polyfills jaisa)? To file copy karke `01-sme-problems.solutions.js` banao, aur test aise chalao:
```bash
SOLUTIONS=1 node --test practice/dsa/01-sme-problems.test.js
```

## Kaise practice karna hai (interview mode)
1. **Pehle bolo, phir likho.** Approach zor se bolo: brute force kya hai, phir optimize kaise karoge.
2. Har problem ke liye **10–15 min ka timer** lagao.
3. Test pass hone ke baad **time aur space complexity** bolo.
4. Edge cases khud socho: empty input, ek element, duplicates, negatives, `null`.
5. 15 min mein na bane to pattern ka naam yaad karo (neeche table). Phir bhi na bane to hint maango.

| Pattern | Kab lagta hai | Problems |
|---|---|---|
| HashMap / Set | "dekha hai kya?", count, lookup O(1) | twoSum, groupAnagrams, longestConsecutive, firstNonRepeating, containsDuplicate, isAnagram, topK |
| Prefix sum + HashMap | "subarray ka sum = k" | subarraySum |
| Prefix / suffix | "baaki sab ka product/sum" | productExceptSelf |
| Two pointers | sorted array, palindrome, in-place | moveZeroes, isPalindrome, threeSum, maxArea, rotate (reverse trick) |
| Sliding window | "longest substring/subarray jisme condition ho" | lengthOfLongestSubstring |
| Binary search | sorted + O(log n) | binarySearch, searchRange |
| Kadane / greedy | max subarray, buy-sell | maxSubArray, maxProfit |
| Stack | brackets, "last seen" | isValidParentheses, MinStack |
| Slow / fast pointers | linked list cycle, middle | hasCycle |
| Recursion | nested data, trees | flatten, BST traversals, height |

## Priority (time kam ho to)
1. 🔴 `01` poora karo, kyunki SME ne yahi bheja hai
2. 🔴 `03` mein Stack, LinkedList, BST, HashMap, localStorage, LRU
3. 🟠 `02` mein pehle 121, 3, 238, 15, 53, phir baaki
