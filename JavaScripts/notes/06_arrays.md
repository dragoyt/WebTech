# 06 — Arrays

> **Level:** Intermediate · **Stage:** Stage 2 — Built-in Data Types & Methods  
> **Overview:** Ordered indexed lists, basic and advanced mutating methods, non-mutating & conversion methods, searching, higher-order methods, spread operator, and destructuring.  
> **Practice File:** [`array.js`](../array.js)

### In This Note (Basic → Advanced)
1. Part 1: Basics (Declaration, Indexing, `.length`)
2. Part 2: Basic Mutating Methods — Ends (`push`, `pop`, `unshift`, `shift`)
3. Part 3: Non-Mutating & Conversion (`slice`, `concat`, `join`, `toString`)
4. Part 4: Advanced Mutating (`splice`, `reverse`, `sort`)
5. Part 5: Searching (`indexOf`, `includes`, `find`, `findIndex`)
6. Part 6: Higher-Order Methods (`forEach`, `map`, `filter`, `reduce`)
7. Part 7: Modern ES6 Syntax (Spread Operator & Destructuring)
8. Quick Reference Table

---

An array is an **ordered, indexed list** of values. Arrays can hold any mix of types.

---

## Part 1: Basics (Declaration, Indexing, `.length`)

```js
let arr = [10, 20, 30, 40, 50];

console.log(arr[0]);       // 10  (index starts at 0)
console.log(arr[2]);       // 30
console.log(arr.length);   // 5

// Last element (dynamic)
console.log(arr[arr.length - 1]); // 50
```

---

## Part 2: Basic Mutating Methods — Ends *(modify the original array)*

### 1. `push(item)` — Add to end

```js
let fruits = ["apple", "banana"];
fruits.push("cherry");
console.log(fruits); // ["apple", "banana", "cherry"]
```

### 2. `pop()` — Remove from end, returns removed item

```js
let fruits = ["apple", "banana", "cherry"];
let removed = fruits.pop();
console.log(removed); // "cherry"
console.log(fruits);  // ["apple", "banana"]
```

### 3. `unshift(item)` — Add to start

```js
let fruits = ["banana", "cherry"];
fruits.unshift("apple");
console.log(fruits); // ["apple", "banana", "cherry"]
```

### 4. `shift()` — Remove from start, returns removed item

```js
let fruits = ["apple", "banana", "cherry"];
let first = fruits.shift();
console.log(first);  // "apple"
console.log(fruits); // ["banana", "cherry"]
```

---

## Part 3: Non-Mutating & Conversion *(return a new value)*

### 5. `slice(start, end)` — Extract a portion

```js
let arr = [1, 2, 3, 4, 5];
console.log(arr.slice(1, 3)); // [2, 3]
console.log(arr.slice(2));    // [3, 4, 5]
console.log(arr.slice(-2));   // [4, 5]
console.log(arr);             // [1, 2, 3, 4, 5] ← original unchanged
```

### 6. `concat(arr)` — Merge arrays

```js
let a = [1, 2];
let b = [3, 4];
let c = a.concat(b);
console.log(c); // [1, 2, 3, 4]
console.log(a); // [1, 2] ← unchanged
```

### 7. `join(separator)` — Array to string

```js
let arr = ["Bangalore", "India"];
console.log(arr.join(", ")); // "Bangalore, India"
console.log(arr.join(" - ")); // "Bangalore - India"
console.log(arr.join(""));   // "BangaloreIndia"
```

### 8. `toString()` — Array to comma-separated string

```js
let arr = [1, 2, 3];
console.log(arr.toString()); // "1,2,3"
```

---

## Part 4: Advanced Mutating *(modify the original array)*

### 9. `splice(start, deleteCount, ...items)` — Add/remove at position

```js
let arr = [1, 2, 3, 4, 5];

// Remove 2 elements starting at index 1
arr.splice(1, 2);
console.log(arr); // [1, 4, 5]

// Insert without removing
let arr2 = [1, 2, 4, 5];
arr2.splice(2, 0, 3);
console.log(arr2); // [1, 2, 3, 4, 5]

// Replace
let arr3 = [1, 2, 99, 4];
arr3.splice(2, 1, 3);
console.log(arr3); // [1, 2, 3, 4]
```

### 10. `reverse()` — Reverses in place

```js
let arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr); // [5, 4, 3, 2, 1]
```

### 11. `sort()` — Sorts in place

```js
// Default: alphabetical (converts to strings)
let letters = ["banana", "apple", "cherry"];
letters.sort();
console.log(letters); // ["apple", "banana", "cherry"]

// Numbers WRONG way (default sort treats as strings)
let nums = [10, 1, 21, 2];
nums.sort();
console.log(nums); // [1, 10, 2, 21] ← wrong!

// Numbers CORRECT way — comparator function
nums.sort((a, b) => a - b);       // ascending
console.log(nums); // [1, 2, 10, 21]

nums.sort((a, b) => b - a);       // descending
console.log(nums); // [21, 10, 2, 1]
```

> [!TIP]
> Always pass `(a, b) => a - b` to `sort()` when sorting numbers.

---

## Part 5: Searching

### 12. `indexOf(item)` — First index of item (-1 if not found)

```js
let arr = [10, 20, 30, 20, 40];
console.log(arr.indexOf(20));  // 1 (first occurrence)
console.log(arr.indexOf(99));  // -1
```

### 13. `includes(item)` — Returns `true`/`false`

```js
let arr = [1, 2, 3];
console.log(arr.includes(2)); // true
console.log(arr.includes(9)); // false
```

### 14. `find(callback)` — First element matching condition

```js
let nums = [5, 12, 8, 130, 44];
let found = nums.find(n => n > 10);
console.log(found); // 12 (first match)
```

### 15. `findIndex(callback)` — Index of first match

```js
let nums = [5, 12, 8, 130, 44];
let idx = nums.findIndex(n => n > 10);
console.log(idx); // 1
```

---

## Part 6: Higher-Order Methods

### 16. `forEach(callback)` — Iterate, returns `undefined`

```js
let nums = [1, 2, 3];
nums.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});
// Index 0: 1
// Index 1: 2
// Index 2: 3

// forEach does NOT return anything — don't try to store its result
```

### 17. `map(callback)` — Transform each element, returns new array

```js
let nums = [1, 2, 3, 4];
let doubled = nums.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8]
console.log(nums);    // [1, 2, 3, 4] ← original unchanged

let names = ["alice", "bob"];
let upper = names.map(name => name.toUpperCase());
console.log(upper); // ["ALICE", "BOB"]
```

### 18. `filter(callback)` — Keep elements where callback returns `true`

```js
let nums = [1, 2, 3, 4, 5, 6];
let evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6]

let words = ["apple", "banana", "apricot", "cherry"];
let aWords = words.filter(w => w.startsWith("a"));
console.log(aWords); // ["apple", "apricot"]
```

### 19. `reduce(callback, initialValue)` — Accumulate to a single value

```js
let nums = [1, 2, 3, 4, 5];

// Sum
let sum = nums.reduce((accumulator, current) => accumulator + current, 0);
console.log(sum); // 15

// Product
let product = nums.reduce((acc, cur) => acc * cur, 1);
console.log(product); // 120

// Tracing how reduce works:
// acc=0, cur=1 → 1
// acc=1, cur=2 → 3
// acc=3, cur=3 → 6
// acc=6, cur=4 → 10
// acc=10, cur=5 → 15
```

---

## Part 7: Modern ES6 Syntax

### Spread Operator

Expands an array into individual elements.

```js
let a = [1, 2, 3];
let b = [4, 5, 6];

// Merge arrays
let merged = [...a, ...b];
console.log(merged); // [1, 2, 3, 4, 5, 6]

// Copy an array (not the same reference)
let copy = [...a];
copy.push(99);
console.log(a);    // [1, 2, 3] ← unchanged
console.log(copy); // [1, 2, 3, 99]

// Pass array as function arguments
function sum(x, y, z) { return x + y + z; }
console.log(sum(...a)); // 6
```

### Destructuring

Extract array elements into variables.

```js
let arr = [10, 20, 30, 40];

// Basic destructuring
const [a, b, c] = arr;
console.log(a); // 10
console.log(b); // 20
console.log(c); // 30

// Skip elements
const [first, , third] = arr;
console.log(first); // 10
console.log(third); // 30

// Rest in destructuring
const [head, ...tail] = arr;
console.log(head); // 10
console.log(tail); // [20, 30, 40]

// Swap variables
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1
```

---

## Quick Reference

| Method | Mutates? | Returns |
|---|---|---|
| `push()` | ✅ | new length |
| `pop()` | ✅ | removed item |
| `unshift()` | ✅ | new length |
| `shift()` | ✅ | removed item |
| `slice()` | ❌ | new array |
| `concat()` | ❌ | new array |
| `join()` | ❌ | string |
| `toString()` | ❌ | comma-separated string |
| `splice()` | ✅ | removed items array |
| `reverse()` | ✅ | modified array |
| `sort()` | ✅ | modified array |
| `indexOf()` | ❌ | number |
| `includes()` | ❌ | boolean |
| `find()` | ❌ | element or undefined |
| `findIndex()` | ❌ | number |
| `forEach()` | ❌ | undefined |
| `map()` | ❌ | new array |
| `filter()` | ❌ | new array |
| `reduce()` | ❌ | single value |

---

**Navigation:** ← [Previous: 05 — Strings](05_strings.md) | [🏠 Master Index](../../README.md) | [Next: 07 — Objects](07_objects.md) →
