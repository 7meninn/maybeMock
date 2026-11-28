// =============================================================
//  DSA 02: Blind 75 ke top patterns (sirf GC ke kaam wale)
//  Test chalao:   node --test practice/dsa/02-blind75-core.test.js
//  Ek hi problem: node --test --test-name-pattern="threeSum" practice/dsa/02-blind75-core.test.js
//  Pattern pehchanna seekho: hashing, two pointers, sliding window, prefix/suffix, Kadane, binary search
// =============================================================

const todo = (name) => {
  throw new Error(`${name}: Not implemented`);
};

// ---------- Hashing ----------

// LC 217: koi value do baar aati hai? -> true/false
function containsDuplicate(nums) {
  todo("containsDuplicate");
}

// LC 242: t, s ka anagram hai? (lowercase letters)
function isAnagram(s, t) {
  todo("isAnagram");
}

// LC 347: k sabse frequent elements.
//   Order: frequency zyada pehle, tie ho to chhoti value pehle.
function topKFrequent(nums, k) {
  todo("topKFrequent");
}

// ---------- Prefix / suffix ----------

// LC 238: har index pe baaki sab ka product. DIVISION allowed nahi. O(n).
function productExceptSelf(nums) {
  todo("productExceptSelf");
}

// ---------- Greedy / Kadane ----------

// LC 121: ek baar buy, baad mein ek baar sell. Max profit (loss ho to 0).
function maxProfit(prices) {
  todo("maxProfit");
}

// LC 53: maximum sum wala continuous subarray ka sum (Kadane's algorithm)
function maxSubArray(nums) {
  todo("maxSubArray");
}

// ---------- Two pointers ----------

// LC 125: sirf letters/digits dekho, case ignore karo. Palindrome hai?
function isPalindrome(s) {
  todo("isPalindrome");
}

// LC 15: saare UNIQUE triplets jinka sum 0 ho. Order matter nahi karta.
function threeSum(nums) {
  todo("threeSum");
}

// LC 11: do lines chuno jo sabse zyada paani rok sakein. Max area.
function maxArea(height) {
  todo("maxArea");
}

// ---------- Sliding window ----------

// LC 3: bina repeating characters ka sabse lamba substring, uski length
function lengthOfLongestSubstring(s) {
  todo("lengthOfLongestSubstring");
}

// ---------- Binary search ----------

// LC 704: sorted array mein target ka index, warna -1. O(log n).
function binarySearch(nums, target) {
  todo("binarySearch");
}

module.exports = {
  containsDuplicate,
  isAnagram,
  topKFrequent,
  productExceptSelf,
  maxProfit,
  maxSubArray,
  isPalindrome,
  threeSum,
  maxArea,
  lengthOfLongestSubstring,
  binarySearch,
};
