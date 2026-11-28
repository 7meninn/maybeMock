// =============================================================
//  DSA 01: SME-style JS problems (GC mein isi level ke aate hain)
//  Har function ka body khud likho. Stub sirf "Not implemented" throw karta hai.
//  Test chalao:   node --test practice/dsa/01-sme-problems.test.js
//  Ek hi problem: node --test --test-name-pattern="flatten" practice/dsa/01-sme-problems.test.js
//  Har problem ke baad khud se poochho: time complexity? space? edge cases?
// =============================================================

const todo = (name) => {
  throw new Error(`${name}: Not implemented`);
};

// 1. flatten([1, 2, [3, 4, 5]]) -> [1, 2, 3, 4, 5]
//    Kisi bhi depth tak. BINA inbuilt ke: flat, flatMap, concat, push, reduce allowed nahi.
//    Input mutate nahi hona chahiye.
function flatten(arr) {
  todo("flatten");
}

// 2. frequencyCount(["a", "b", "a"]) -> { a: 2, b: 1 }
//    Sirf `reduce` use karke.
function frequencyCount(arr) {
  todo("frequencyCount");
}

// 3. longestString(["a", "abc", "ab"]) -> "abc"
//    - input null/undefined ya empty -> null
//    - non-string items (null, undefined, numbers) ignore karo
//    - tie ho to jo PEHLE aaya wahi
function longestString(arr) {
  todo("longestString");
}

// 4. sumSalariesStartingWith(employees, "A") -> naam jo "A" se shuru ho, unki salary ka sum
//    employees: [{ name, salary, dept }]. Letter match case-insensitive hai.
function sumSalariesStartingWith(employees, letter) {
  todo("sumSalariesStartingWith");
}

// 5. longestConsecutive([0, 1, 10, 6, 5, 2, 3, 7, 8, 9]) -> [5, 6, 7, 8, 9, 10]
//    Sequence khud return karo (length nahi). Duplicates ignore. Empty -> [].
//    Tie ho to jo chhote number se shuru ho. Target: O(n) (hint: Set). (LC 128)
function longestConsecutive(nums) {
  todo("longestConsecutive");
}

// 6. groupAnagrams(["eat","tea","tan","ate","nat","bat"])
//    -> [["eat","tea","ate"], ["tan","nat"], ["bat"]]
//    Groups first appearance ke order mein, aur andar ke words input order mein. (LC 49)
function groupAnagrams(strs) {
  todo("groupAnagrams");
}

// 7. searchRange([5, 7, 7, 8, 8, 10], 8) -> [3, 4];  nahi mila -> [-1, -1]
//    Sorted array hai. O(log n) chahiye. Test count karta hai ki tumne kitne index padhe. (LC 34)
function searchRange(nums, target) {
  todo("searchRange");
}

// ---------- SME ki "at least 10 problems" list ----------

// 8. reverseString("hello") -> "olleh"   (`.reverse()` allowed nahi)
function reverseString(str) {
  todo("reverseString");
}

// 9. secondLargest([1, 5, 3, 9, 7]) -> 7
//    Distinct values ke hisaab se: [5, 5, 3] -> 3. Na ho to null. Ek hi loop mein try karo.
function secondLargest(arr) {
  todo("secondLargest");
}

// 10. firstNonRepeatingChar("leetcode") -> "l";  koi nahi -> null   (case-sensitive)
function firstNonRepeatingChar(str) {
  todo("firstNonRepeatingChar");
}

// 11. removeDuplicates([1, 2, 2, 3, 1]) -> [1, 2, 3]
//     Naya array, order same. Input mutate nahi.
const removeDuplicates = (arr) => todo("removeDuplicates");

// 12. moveZeroes([0, 1, 0, 3, 12]) -> [1, 3, 12, 0, 0]
//     IN-PLACE (wahi array return karo), non-zero ka order same. (LC 283)
function moveZeroes(nums) {
  todo("moveZeroes");
}

// 13. twoSum([2, 7, 11, 15], 9) -> [0, 1]   (indices, chhota pehle; na mile to null) (LC 1)
//     Target: O(n)
function twoSum(nums, target) {
  todo("twoSum");
}

// 14. missingNumber([3, 0, 1]) -> 2   (0..n mein se ek missing hai) (LC 268)
function missingNumber(nums) {
  todo("missingNumber");
}

// 15. rotate([1,2,3,4,5,6,7], 3) -> [5,6,7,1,2,3,4]
//     Right rotate, IN-PLACE (wahi array return karo). k > length bhi handle karo. (LC 189)
function rotate(nums, k) {
  todo("rotate");
}

// 16. subarraySum([1, 1, 1], 2) -> 2
//     Kitne continuous subarrays ka sum k hai? Negatives bhi ho sakte hain.
//     Target: O(n) (hint: prefix sum + hashmap). (LC 560)
function subarraySum(nums, k) {
  todo("subarraySum");
}

module.exports = {
  flatten,
  frequencyCount,
  longestString,
  sumSalariesStartingWith,
  longestConsecutive,
  groupAnagrams,
  searchRange,
  reverseString,
  secondLargest,
  firstNonRepeatingChar,
  removeDuplicates,
  moveZeroes,
  twoSum,
  missingNumber,
  rotate,
  subarraySum,
};
