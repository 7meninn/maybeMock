const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const m = require(process.env.SOLUTIONS ? "./03-data-structures.solutions" : "./03-data-structures");

// Test helpers use the ListNode exported by YOUR file
const build = (arr) => arr.reduceRight((next, val) => new m.ListNode(val, next), null);
const toArr = (head) => {
  const out = [];
  for (let n = head; n; n = n.next) out.push(n.val);
  return out;
};

describe("Stack", () => {
  test("push / pop / peek / size (LIFO)", () => {
    const s = new m.Stack();
    assert.equal(s.isEmpty(), true);
    assert.equal(s.push(1), 1);
    assert.equal(s.push(2), 2);
    assert.equal(s.peek(), 2);
    assert.equal(s.size, 2);
    assert.equal(s.pop(), 2);
    assert.equal(s.pop(), 1);
    assert.equal(s.isEmpty(), true);
  });
  test("pop / peek on empty give undefined", () => {
    const s = new m.Stack();
    assert.equal(s.pop(), undefined);
    assert.equal(s.peek(), undefined);
    assert.equal(s.size, 0);
  });
  test("two stacks don't share data", () => {
    const a = new m.Stack();
    const b = new m.Stack();
    a.push(1);
    assert.equal(b.size, 0);
  });
});

describe("isValidParentheses (LC 20)", () => {
  test("valid", () => {
    for (const s of ["()", "()[]{}", "{[]}", "", "([{}])"]) assert.equal(m.isValidParentheses(s), true, s);
  });
  test("invalid", () => {
    for (const s of ["(]", "([)]", "((", ")", "(()"]) assert.equal(m.isValidParentheses(s), false, s);
  });
});

describe("MinStack (LC 155)", () => {
  test("LeetCode example", () => {
    const s = new m.MinStack();
    s.push(-2);
    s.push(0);
    s.push(-3);
    assert.equal(s.getMin(), -3);
    s.pop();
    assert.equal(s.top(), 0);
    assert.equal(s.getMin(), -2);
  });
  test("duplicate minimums", () => {
    const s = new m.MinStack();
    s.push(1);
    s.push(1);
    s.push(2);
    s.pop();
    s.pop();
    assert.equal(s.getMin(), 1);
  });
});

describe("LinkedList", () => {
  test("append / prepend are chainable, size and toArray", () => {
    const list = new m.LinkedList();
    assert.equal(list.size, 0);
    assert.deepEqual(list.toArray(), []);
    assert.equal(list.append(2).append(3).prepend(1), list);
    assert.deepEqual(list.toArray(), [1, 2, 3]);
    assert.equal(list.size, 3);
    assert.ok(list.head instanceof m.ListNode);
    assert.equal(list.head.val, 1);
  });
  test("reverse in place", () => {
    const list = m.LinkedList.fromArray([1, 2, 3, 4]);
    assert.equal(list.reverse(), list);
    assert.deepEqual(list.toArray(), [4, 3, 2, 1]);
    assert.deepEqual(m.LinkedList.fromArray([]).reverse().toArray(), []);
  });
  test("toArray reads the real nodes (no shadow array)", () => {
    const list = m.LinkedList.fromArray([1, 2, 3]);
    list.head.next.val = 20;
    assert.deepEqual(list.toArray(), [1, 20, 3]);
    list.head = m.reverseList(list.head);
    assert.deepEqual(list.toArray(), [3, 20, 1]);
    list.toArray().push(99);
    assert.deepEqual(list.toArray(), [3, 20, 1], "toArray must return a fresh array");
  });
  test("fromArray is O(n) for 50k items (hint: tail pointer)", () => {
    const arr = Array.from({ length: 50000 }, (_, i) => i);
    const start = performance.now();
    const list = m.LinkedList.fromArray(arr);
    assert.ok(performance.now() - start < 200, "append walks the whole list every time = O(n^2)");
    assert.equal(list.size, 50000);
  });
});

describe("reverseList (LC 206)", () => {
  test("examples", () => {
    assert.deepEqual(toArr(m.reverseList(build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
    assert.deepEqual(toArr(m.reverseList(build([1]))), [1]);
    assert.equal(m.reverseList(null), null);
  });
});

describe("mergeTwoLists (LC 21)", () => {
  test("examples", () => {
    assert.deepEqual(toArr(m.mergeTwoLists(build([1, 2, 4]), build([1, 3, 4]))), [1, 1, 2, 3, 4, 4]);
    assert.deepEqual(toArr(m.mergeTwoLists(null, build([0]))), [0]);
    assert.equal(m.mergeTwoLists(null, null), null);
  });
  test("splices the existing nodes (no new nodes, O(1) extra space)", () => {
    const a = build([1, 3]);
    const b = build([2, 4]);
    const [n1, n3, n2, n4] = [a, a.next, b, b.next];
    const head = m.mergeTwoLists(a, b);
    assert.equal(head, n1);
    assert.equal(head.next, n2);
    assert.equal(head.next.next, n3);
    assert.equal(head.next.next.next, n4);
  });
});

describe("hasCycle (LC 141)", () => {
  test("with and without cycle", () => {
    const head = build([3, 2, 0, -4]);
    assert.equal(m.hasCycle(head), false);
    head.next.next.next.next = head.next; // -4 -> 2
    assert.equal(m.hasCycle(head), true);
    assert.equal(m.hasCycle(null), false);
    const one = build([1]);
    one.next = one;
    assert.equal(m.hasCycle(one), true);
  });
});

describe("BST", () => {
  const make = () => new m.BST().insert(8).insert(3).insert(10).insert(1).insert(6).insert(14).insert(4);
  test("insert is chainable, contains", () => {
    const t = make();
    assert.ok(t.root instanceof m.TreeNode);
    assert.equal(t.root.val, 8);
    assert.equal(t.contains(6), true);
    assert.equal(t.contains(7), false);
  });
  test("traversals", () => {
    const t = make();
    assert.deepEqual(t.inOrder(), [1, 3, 4, 6, 8, 10, 14]);
    assert.deepEqual(t.preOrder(), [8, 3, 1, 6, 4, 10, 14]);
    assert.deepEqual(t.levelOrder(), [[8], [3, 10], [1, 6, 14], [4]]);
  });
  test("height and empty tree", () => {
    assert.equal(make().height(), 4);
    const empty = new m.BST();
    assert.equal(empty.height(), 0);
    assert.deepEqual(empty.inOrder(), []);
    assert.deepEqual(empty.levelOrder(), []);
    assert.equal(new m.BST().insert(5).height(), 1);
  });
  test("duplicates are ignored", () => {
    assert.deepEqual(new m.BST().insert(2).insert(2).insert(1).inOrder(), [1, 2]);
  });
});

describe("MyHashMap", () => {
  test("set / get / has / delete / size", () => {
    const map = new m.MyHashMap();
    assert.equal(map.set("a", 1).set("b", 2), map);
    assert.equal(map.get("a"), 1);
    assert.equal(map.has("b"), true);
    assert.equal(map.get("zzz"), undefined);
    assert.equal(map.size, 2);
    map.set("a", 100);
    assert.equal(map.get("a"), 100);
    assert.equal(map.size, 2, "overwrite must not grow size");
    assert.equal(map.delete("a"), true);
    assert.equal(map.delete("a"), false);
    assert.equal(map.has("a"), false);
    assert.equal(map.size, 1);
  });
  test("1 and '1' are different keys", () => {
    const map = new m.MyHashMap();
    map.set(1, "number").set("1", "string");
    assert.equal(map.get(1), "number");
    assert.equal(map.get("1"), "string");
    assert.equal(map.size, 2);
  });
  test("handles many keys (collisions)", () => {
    const map = new m.MyHashMap();
    for (let i = 0; i < 2000; i++) map.set(`key${i}`, i);
    for (let i = 0; i < 2000; i++) assert.equal(map.get(`key${i}`), i);
    assert.equal(map.size, 2000);
    assert.equal(map.keys().length, 2000);
  });
  test("does not use built-in Map / Set", () => {
    assert.equal(new m.MyHashMap().set("k", 1).get("k"), 1);
    assert.doesNotMatch(m.MyHashMap.toString(), /new\s+(Map|Set|WeakMap)\b/);
  });
});

describe("LocalStorage", () => {
  test("stores everything as strings", () => {
    const ls = new m.LocalStorage();
    ls.setItem("n", 5);
    ls.setItem("o", { a: 1 });
    ls.setItem("b", true);
    assert.equal(ls.getItem("n"), "5");
    assert.equal(ls.getItem("o"), "[object Object]");
    assert.equal(ls.getItem("b"), "true");
  });
  test("missing key gives null, not undefined", () => {
    assert.equal(new m.LocalStorage().getItem("nope"), null);
  });
  test("length / key / removeItem / clear", () => {
    const ls = new m.LocalStorage();
    ls.setItem("x", "1");
    ls.setItem("y", "2");
    assert.equal(ls.length, 2);
    assert.equal(ls.key(0), "x");
    assert.equal(ls.key(5), null);
    ls.removeItem("x");
    assert.equal(ls.length, 1);
    assert.equal(ls.getItem("x"), null);
    ls.clear();
    assert.equal(ls.length, 0);
  });
  test("JSON round trip (how real apps store objects)", () => {
    const ls = new m.LocalStorage();
    ls.setItem("user", JSON.stringify({ id: 1 }));
    assert.deepEqual(JSON.parse(ls.getItem("user")), { id: 1 });
  });
});

describe("LRUCache (LC 146)", () => {
  test("LeetCode example", () => {
    const c = new m.LRUCache(2);
    c.put(1, 1);
    c.put(2, 2);
    assert.equal(c.get(1), 1); // 1 is now most recent
    c.put(3, 3); // evicts 2
    assert.equal(c.get(2), -1);
    c.put(4, 4); // evicts 1
    assert.equal(c.get(1), -1);
    assert.equal(c.get(3), 3);
    assert.equal(c.get(4), 4);
  });
  test("updating an existing key refreshes it, no eviction", () => {
    const c = new m.LRUCache(2);
    c.put(1, 1);
    c.put(2, 2);
    c.put(1, 10); // update, 1 is most recent
    c.put(3, 3); // evicts 2
    assert.equal(c.get(1), 10);
    assert.equal(c.get(2), -1);
  });
  test("capacity 1", () => {
    const c = new m.LRUCache(1);
    c.put(1, 1);
    c.put(2, 2);
    assert.equal(c.get(1), -1);
    assert.equal(c.get(2), 2);
  });
});
