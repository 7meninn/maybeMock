// =============================================================
//  DSA 03: Data structures JS mein khud banao (SME list)
//  Stack, Linked List, Tree (BST), HashMap, localStorage, LRU Cache
//  (EventEmitter already polyfills mein hai.)
//  Test chalao:   node --test practice/dsa/03-data-structures.test.js
//  Ek hi topic:   node --test --test-name-pattern="LRUCache" practice/dsa/03-data-structures.test.js
// =============================================================

const todo = (name) => {
  throw new Error(`${name}: Not implemented`);
};

// ---------- Stack ----------

// push(x) -> nayi size return karo | pop() -> top item, ya undefined agar empty
// peek() -> top item bina hataye | isEmpty() | size (getter)
class Stack {
  push(item) { todo("Stack.push"); }
  pop() { todo("Stack.pop"); }
  peek() { todo("Stack.peek"); }
  isEmpty() { todo("Stack.isEmpty"); }
  get size() { return todo("Stack.size"); }
}

// LC 20: "()[]{}" -> true, "(]" -> false, "([)]" -> false
function isValidParentheses(s) {
  todo("isValidParentheses");
}

// LC 155: push / pop / top / getMin. SAB O(1).
class MinStack {
  push(val) { todo("MinStack.push"); }
  pop() { todo("MinStack.pop"); }
  top() { todo("MinStack.top"); }
  getMin() { todo("MinStack.getMin"); }
}

// ---------- Linked List ----------

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// head: pehla ListNode ya null
// append(val), prepend(val) -> chainable (this return karo). append O(1) hona chahiye (hint: tail)
// size (getter), toArray() -> nodes se naya array, reverse() -> in-place, chainable
// LinkedList.fromArray([1,2,3]) -> nayi list, O(n)
class LinkedList {
  constructor() {
    this.head = null;
  }
  append(val) { todo("LinkedList.append"); }
  prepend(val) { todo("LinkedList.prepend"); }
  get size() { return todo("LinkedList.size"); }
  toArray() { todo("LinkedList.toArray"); }
  reverse() { todo("LinkedList.reverse"); }
  static fromArray(arr) { todo("LinkedList.fromArray"); }
}

// LC 206: head lo, list reverse karke naya head return karo (iterative karo, phir recursive try karo)
function reverseList(head) {
  todo("reverseList");
}

// LC 21: do sorted lists merge karo, naya head return karo. Naye nodes mat banao: existing nodes ko jodo (splice).
function mergeTwoLists(l1, l2) {
  todo("mergeTwoLists");
}

// LC 141: list mein cycle hai? O(1) space (hint: slow/fast pointers)
function hasCycle(head) {
  todo("hasCycle");
}

// ---------- Tree (Binary Search Tree) ----------

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

// root: TreeNode ya null
// insert(val) -> chainable, duplicate ignore | contains(val) -> boolean
// inOrder() / preOrder() -> array | levelOrder() -> [[root], [level 1...], ...] (BFS)
// height() -> empty 0, sirf root 1
class BST {
  constructor() {
    this.root = null;
  }
  insert(val) { todo("BST.insert"); }
  contains(val) { todo("BST.contains"); }
  inOrder() { todo("BST.inOrder"); }
  preOrder() { todo("BST.preOrder"); }
  levelOrder() { todo("BST.levelOrder"); }
  height() { todo("BST.height"); }
}

// ---------- HashMap ----------

// Khud ka hash table: buckets ka array + hash function + collision handling (chaining).
// Map / Set / WeakMap use karna ALLOWED NAHI.
// set(key, value) -> chainable | get(key) -> value ya undefined | has(key) | delete(key) -> boolean
// size (getter) | keys() -> array
// Note: 1 aur "1" ALAG keys hain.
class MyHashMap {
  set(key, value) { todo("MyHashMap.set"); }
  get(key) { todo("MyHashMap.get"); }
  has(key) { todo("MyHashMap.has"); }
  delete(key) { todo("MyHashMap.delete"); }
  get size() { return todo("MyHashMap.size"); }
  keys() { todo("MyHashMap.keys"); }
}

// ---------- localStorage ----------

// Browser ke localStorage jaisa (Web Storage API):
// setItem(key, value) -> value hamesha STRING banke store hoti hai (String(value))
// getItem(key) -> string, ya null agar nahi hai | removeItem(key) | clear()
// length (getter) | key(index) -> us index ki key, ya null
class LocalStorage {
  setItem(key, value) { todo("LocalStorage.setItem"); }
  getItem(key) { todo("LocalStorage.getItem"); }
  removeItem(key) { todo("LocalStorage.removeItem"); }
  clear() { todo("LocalStorage.clear"); }
  get length() { return todo("LocalStorage.length"); }
  key(index) { todo("LocalStorage.key"); }
}

// ---------- Caching: LRU Cache (LC 146) ----------

// new LRUCache(capacity)
// get(key) -> value, ya -1. Get karne se wo key "recently used" ho jati hai.
// put(key, value) -> capacity full ho to LEAST recently used key nikaalo.
// Dono O(1). (hint: Map insertion order yaad rakhta hai)
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
  }
  get(key) { todo("LRUCache.get"); }
  put(key, value) { todo("LRUCache.put"); }
}

module.exports = {
  Stack,
  isValidParentheses,
  MinStack,
  ListNode,
  LinkedList,
  reverseList,
  mergeTwoLists,
  hasCycle,
  TreeNode,
  BST,
  MyHashMap,
  LocalStorage,
  LRUCache,
};
