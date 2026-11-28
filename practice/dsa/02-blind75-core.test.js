const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const m = require(process.env.SOLUTIONS ? "./02-blind75-core.solutions" : "./02-blind75-core");

describe("217 containsDuplicate", () => {
  test("examples", () => {
    assert.equal(m.containsDuplicate([1, 2, 3, 1]), true);
    assert.equal(m.containsDuplicate([1, 2, 3, 4]), false);
    assert.equal(m.containsDuplicate([]), false);
  });
});

describe("242 isAnagram", () => {
  test("examples", () => {
    assert.equal(m.isAnagram("anagram", "nagaram"), true);
    assert.equal(m.isAnagram("rat", "car"), false);
    assert.equal(m.isAnagram("a", "ab"), false);
    assert.equal(m.isAnagram("aab", "abb"), false);
  });
});

describe("347 topKFrequent", () => {
  test("examples", () => {
    assert.deepEqual(m.topKFrequent([1, 1, 1, 2, 2, 3], 2), [1, 2]);
    assert.deepEqual(m.topKFrequent([1], 1), [1]);
  });
  test("tie goes to smaller value", () => {
    assert.deepEqual(m.topKFrequent([4, 4, 1, 1, 2], 2), [1, 4]);
  });
});

describe("238 productExceptSelf", () => {
  const norm = (arr) => arr.map((x) => x + 0); // -0 ko 0 bana do
  test("examples", () => {
    assert.deepEqual(norm(m.productExceptSelf([1, 2, 3, 4])), [24, 12, 8, 6]);
    assert.deepEqual(norm(m.productExceptSelf([-1, 1, 0, -3, 3])), [0, 0, 9, 0, 0]);
  });
  test("two zeros", () => {
    assert.deepEqual(norm(m.productExceptSelf([0, 2, 0])), [0, 0, 0]);
  });
});

describe("121 maxProfit", () => {
  test("examples", () => {
    assert.equal(m.maxProfit([7, 1, 5, 3, 6, 4]), 5);
    assert.equal(m.maxProfit([7, 6, 4, 3, 1]), 0);
    assert.equal(m.maxProfit([]), 0);
  });
});

describe("53 maxSubArray", () => {
  test("examples", () => {
    assert.equal(m.maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
    assert.equal(m.maxSubArray([1]), 1);
    assert.equal(m.maxSubArray([5, 4, -1, 7, 8]), 23);
  });
  test("all negative", () => {
    assert.equal(m.maxSubArray([-3, -1, -2]), -1);
  });
});

describe("125 isPalindrome", () => {
  test("examples", () => {
    assert.equal(m.isPalindrome("A man, a plan, a canal: Panama"), true);
    assert.equal(m.isPalindrome("race a car"), false);
    assert.equal(m.isPalindrome(" "), true);
    assert.equal(m.isPalindrome("0P"), false);
  });
});

describe("15 threeSum", () => {
  const norm = (res) => res.map((t) => [...t].sort((a, b) => a - b)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  test("example", () => {
    assert.deepEqual(norm(m.threeSum([-1, 0, 1, 2, -1, -4])), [
      [-1, -1, 2],
      [-1, 0, 1],
    ]);
  });
  test("no triplets / all zeros (no duplicates in output)", () => {
    assert.deepEqual(m.threeSum([0, 1, 1]), []);
    assert.deepEqual(norm(m.threeSum([0, 0, 0, 0])), [[0, 0, 0]]);
  });
  test("many duplicates", () => {
    assert.deepEqual(norm(m.threeSum([-2, 0, 0, 2, 2, -2, 1, 1])), [
      [-2, 0, 2],
      [-2, 1, 1],
    ]);
  });
});

describe("11 maxArea", () => {
  test("examples", () => {
    assert.equal(m.maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
    assert.equal(m.maxArea([1, 1]), 1);
  });
});

describe("3 lengthOfLongestSubstring", () => {
  test("examples", () => {
    assert.equal(m.lengthOfLongestSubstring("abcabcbb"), 3);
    assert.equal(m.lengthOfLongestSubstring("bbbbb"), 1);
    assert.equal(m.lengthOfLongestSubstring("pwwkew"), 3);
    assert.equal(m.lengthOfLongestSubstring(""), 0);
  });
  test("tricky windows", () => {
    assert.equal(m.lengthOfLongestSubstring("dvdf"), 3);
    assert.equal(m.lengthOfLongestSubstring("abba"), 2);
    assert.equal(m.lengthOfLongestSubstring(" "), 1);
  });
});

describe("704 binarySearch", () => {
  test("examples", () => {
    assert.equal(m.binarySearch([-1, 0, 3, 5, 9, 12], 9), 4);
    assert.equal(m.binarySearch([-1, 0, 3, 5, 9, 12], 2), -1);
    assert.equal(m.binarySearch([], 1), -1);
    assert.equal(m.binarySearch([5], 5), 0);
  });
  test("is O(log n): reads very few indexes", () => {
    const arr = Array.from({ length: 100000 }, (_, i) => i * 2);
    let reads = 0;
    const proxy = new Proxy(arr, {
      get(t, p, r) {
        if (typeof p === "string" && /^\d+$/.test(p)) reads++;
        return Reflect.get(t, p, r);
      },
    });
    assert.equal(m.binarySearch(proxy, 123456), 61728);
    assert.ok(reads < 50, `read ${reads} indexes, binary search needs ~17`);
  });
});
