const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const m = require(process.env.SOLUTIONS ? "./01-sme-problems.solutions" : "./01-sme-problems");

// Sorted array ka proxy jo gin-ta hai ki kitne index padhe gaye (O(log n) check ke liye)
function countingArray(arr) {
  const counter = { reads: 0 };
  const proxy = new Proxy(arr, {
    get(target, prop, receiver) {
      if (typeof prop === "string" && /^\d+$/.test(prop)) counter.reads++;
      return Reflect.get(target, prop, receiver);
    },
  });
  return { proxy, counter };
}

describe("1. flatten", () => {
  test("SME example", () => {
    assert.deepEqual(m.flatten([1, 2, [3, 4, [5]]]), [1, 2, 3, 4, 5]);
  });
  test("deep nesting and empty arrays", () => {
    assert.deepEqual(m.flatten([1, [2, [3, [4, [5]]]]]), [1, 2, 3, 4, 5]);
    assert.deepEqual(m.flatten([]), []);
    assert.deepEqual(m.flatten([[[]], []]), []);
  });
  test("does not mutate input", () => {
    const input = [1, [2, [3]]];
    m.flatten(input);
    assert.deepEqual(input, [1, [2, [3]]]);
  });
  test("no inbuilt flat/flatMap/concat/push/reduce", () => {
    assert.deepEqual(m.flatten([[1]]), [1]);
    assert.doesNotMatch(m.flatten.toString(), /\.(flat|flatMap|concat|push|reduce)\s*\(/);
  });
});

describe("2. frequencyCount", () => {
  test("counts strings and numbers", () => {
    assert.deepEqual(m.frequencyCount(["a", "b", "a"]), { a: 2, b: 1 });
    assert.deepEqual(m.frequencyCount([1, 1, 2]), { 1: 2, 2: 1 });
  });
  test("empty array", () => {
    assert.deepEqual(m.frequencyCount([]), {});
  });
  test("uses reduce", () => {
    assert.match(m.frequencyCount.toString(), /\.reduce\s*\(/);
  });
});

describe("3. longestString", () => {
  test("basic", () => {
    assert.equal(m.longestString(["a", "abc", "ab"]), "abc");
  });
  test("empty / null / undefined input", () => {
    assert.equal(m.longestString([]), null);
    assert.equal(m.longestString(null), null);
    assert.equal(m.longestString(undefined), null);
  });
  test("ignores non-strings", () => {
    assert.equal(m.longestString(["ab", null, undefined, "abcd", 123456]), "abcd");
    assert.equal(m.longestString([null, undefined]), null);
  });
  test("tie returns the first one", () => {
    assert.equal(m.longestString(["abc", "xyz", "a"]), "abc");
  });
});

describe("4. sumSalariesStartingWith", () => {
  const employees = [
    { name: "Aishwarya", salary: 1000, dept: "HR" },
    { name: "Avinash", salary: 2000, dept: "Account" },
    { name: "Nilesh", salary: 1000, dept: "IT" },
  ];
  test("SME example", () => {
    assert.equal(m.sumSalariesStartingWith(employees, "A"), 3000);
  });
  test("case-insensitive letter", () => {
    assert.equal(m.sumSalariesStartingWith(employees, "n"), 1000);
  });
  test("no match / empty list", () => {
    assert.equal(m.sumSalariesStartingWith(employees, "Z"), 0);
    assert.equal(m.sumSalariesStartingWith([], "A"), 0);
  });
});

describe("5. longestConsecutive", () => {
  test("SME example", () => {
    assert.deepEqual(m.longestConsecutive([0, 1, 10, 6, 5, 2, 3, 7, 8, 9]), [5, 6, 7, 8, 9, 10]);
  });
  test("LeetCode example + duplicates + negatives", () => {
    assert.deepEqual(m.longestConsecutive([100, 4, 200, 1, 3, 2]), [1, 2, 3, 4]);
    assert.deepEqual(m.longestConsecutive([1, 2, 2, 3]), [1, 2, 3]);
    assert.deepEqual(m.longestConsecutive([-1, 1, 0]), [-1, 0, 1]);
  });
  test("empty and tie", () => {
    assert.deepEqual(m.longestConsecutive([]), []);
    assert.deepEqual(m.longestConsecutive([10, 11, 1, 2]), [1, 2]);
  });
});

describe("6. groupAnagrams", () => {
  test("LeetCode example, order preserved", () => {
    assert.deepEqual(m.groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [
      ["eat", "tea", "ate"],
      ["tan", "nat"],
      ["bat"],
    ]);
  });
  test("edge cases", () => {
    assert.deepEqual(m.groupAnagrams([""]), [[""]]);
    assert.deepEqual(m.groupAnagrams(["a"]), [["a"]]);
    assert.deepEqual(m.groupAnagrams([]), []);
  });
  test("number-like strings keep first-appearance order", () => {
    assert.deepEqual(m.groupAnagrams(["b", "1"]), [["b"], ["1"]]);
    assert.deepEqual(m.groupAnagrams(["ab", "21", "ba", "12"]), [["ab", "ba"], ["21", "12"]]);
  });
});

describe("7. searchRange", () => {
  test("found / not found", () => {
    assert.deepEqual(m.searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4]);
    assert.deepEqual(m.searchRange([5, 7, 7, 8, 8, 10], 6), [-1, -1]);
  });
  test("edge cases", () => {
    assert.deepEqual(m.searchRange([], 0), [-1, -1]);
    assert.deepEqual(m.searchRange([1], 1), [0, 0]);
    assert.deepEqual(m.searchRange([2, 2, 2, 2], 2), [0, 3]);
  });
  test("is O(log n): reads very few indexes", () => {
    const arr = [];
    for (let i = 0; i < 100000; i++) arr.push(i < 30000 ? 1 : i < 70000 ? 5 : 9);
    const { proxy, counter } = countingArray(arr);
    assert.deepEqual(m.searchRange(proxy, 5), [30000, 69999]);
    assert.ok(counter.reads < 200, `read ${counter.reads} indexes, binary search needs ~40`);
  });
});

describe("8. reverseString", () => {
  test("basic", () => {
    assert.equal(m.reverseString("hello"), "olleh");
    assert.equal(m.reverseString(""), "");
    assert.equal(m.reverseString("a"), "a");
  });
  test("no .reverse()", () => {
    assert.equal(m.reverseString("ab"), "ba");
    assert.doesNotMatch(m.reverseString.toString(), /\.reverse\s*\(/);
  });
});

describe("9. secondLargest", () => {
  test("basic", () => {
    assert.equal(m.secondLargest([1, 5, 3, 9, 7]), 7);
  });
  test("duplicates of largest", () => {
    assert.equal(m.secondLargest([5, 5, 3]), 3);
    assert.equal(m.secondLargest([2, 2]), null);
  });
  test("too small / negatives", () => {
    assert.equal(m.secondLargest([5]), null);
    assert.equal(m.secondLargest([]), null);
    assert.equal(m.secondLargest([-1, -5, -3]), -3);
  });
});

describe("10. firstNonRepeatingChar", () => {
  test("basic", () => {
    assert.equal(m.firstNonRepeatingChar("leetcode"), "l");
    assert.equal(m.firstNonRepeatingChar("loveleetcode"), "v");
  });
  test("none / empty / case-sensitive", () => {
    assert.equal(m.firstNonRepeatingChar("aabb"), null);
    assert.equal(m.firstNonRepeatingChar(""), null);
    assert.equal(m.firstNonRepeatingChar("aAa"), "A");
  });
  test("non-ASCII characters", () => {
    assert.equal(m.firstNonRepeatingChar("é"), "é");
    assert.equal(m.firstNonRepeatingChar("ééü"), "ü");
  });
});

describe("11. removeDuplicates", () => {
  test("keeps first-seen order", () => {
    assert.deepEqual(m.removeDuplicates([1, 2, 2, 3, 1]), [1, 2, 3]);
    assert.deepEqual(m.removeDuplicates(["a", "b", "a"]), ["a", "b"]);
    assert.deepEqual(m.removeDuplicates([]), []);
  });
  test("does not mutate input", () => {
    const input = [1, 1, 2];
    m.removeDuplicates(input);
    assert.deepEqual(input, [1, 1, 2]);
  });
});

describe("12. moveZeroes", () => {
  test("in place, order kept", () => {
    const nums = [0, 1, 0, 3, 12];
    const out = m.moveZeroes(nums);
    assert.equal(out, nums, "must return the same array");
    assert.deepEqual(nums, [1, 3, 12, 0, 0]);
  });
  test("edge cases", () => {
    assert.deepEqual(m.moveZeroes([0]), [0]);
    assert.deepEqual(m.moveZeroes([1, 2]), [1, 2]);
    assert.deepEqual(m.moveZeroes([0, 0, 1]), [1, 0, 0]);
  });
});

describe("13. twoSum", () => {
  test("LeetCode examples", () => {
    assert.deepEqual(m.twoSum([2, 7, 11, 15], 9), [0, 1]);
    assert.deepEqual(m.twoSum([3, 2, 4], 6), [1, 2]);
    assert.deepEqual(m.twoSum([3, 3], 6), [0, 1]);
  });
  test("no answer", () => {
    assert.equal(m.twoSum([1, 2], 10), null);
  });
});

describe("14. missingNumber", () => {
  test("LeetCode examples", () => {
    assert.equal(m.missingNumber([3, 0, 1]), 2);
    assert.equal(m.missingNumber([0, 1]), 2);
    assert.equal(m.missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
    assert.equal(m.missingNumber([1]), 0);
  });
});

describe("15. rotate", () => {
  test("in place right rotation", () => {
    const nums = [1, 2, 3, 4, 5, 6, 7];
    const out = m.rotate(nums, 3);
    assert.equal(out, nums, "must return the same array");
    assert.deepEqual(nums, [5, 6, 7, 1, 2, 3, 4]);
  });
  test("k = 0, k > length, empty", () => {
    assert.deepEqual(m.rotate([1, 2, 3], 0), [1, 2, 3]);
    assert.deepEqual(m.rotate([1, 2], 3), [2, 1]);
    assert.deepEqual(m.rotate([], 2), []);
  });
});

describe("16. subarraySum", () => {
  test("LeetCode examples", () => {
    assert.equal(m.subarraySum([1, 1, 1], 2), 2);
    assert.equal(m.subarraySum([1, 2, 3], 3), 2);
  });
  test("negatives and zeros", () => {
    assert.equal(m.subarraySum([1, -1, 0], 0), 3);
    assert.equal(m.subarraySum([], 0), 0);
  });
  test("fast enough for 50k items (O(n^2) is too slow)", () => {
    const nums = Array.from({ length: 50000 }, (_, i) => (i % 7) - 3);
    const start = performance.now();
    m.subarraySum(nums, 3);
    assert.ok(performance.now() - start < 300, "use prefix sum + hashmap");
  });
});
