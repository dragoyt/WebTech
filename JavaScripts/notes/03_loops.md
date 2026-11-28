# 03 — Loops

> **Level:** Basic · **Stage:** Stage 1 — Core JS Foundations  
> **Overview:** Repeating code execution with `for`, `while`, `do...while`, loop control (`break` / `continue`), nested loops, and iteration loops (`for...of` / `for...in`).  
> **Practice File:** [`looping.js`](../looping.js)

### In This Note (Basic → Advanced)
1. `for` Loop
2. `while` Loop
3. `do...while` Loop
4. Loop Control (`break` & `continue`)
5. Nested Loops
6. Iteration Loops (`for...of` & `for...in`)
7. Comparison Table

---

Loops repeat a block of code while a condition holds.

---

## 1. `for` Loop — Classic counter loop

**Syntax:**
```js
for (initialization; condition; update) {
  // body
}
```

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
// 0
// 1
// 2
// 3
// 4

// Counting down
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
// 5 4 3 2 1
```

---

## 2. `while` Loop — Condition-based

Checks the condition **before** each iteration. May never run if condition is false initially.

```js
let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}
// 0 1 2 3 4

// Infinite loop guard — always make sure the condition eventually becomes false
let n = 10;
while (n > 0) {
  console.log(n);
  n -= 3;
}
// 10 7 4 1
```

---

## 3. `do...while` Loop — Runs at least once

Executes the body **first**, then checks the condition.

```js
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 3);
// 0
// 1
// 2

// Even if the condition is false from the start, it runs ONCE
let x = 10;
do {
  console.log("Runs once!");
} while (x < 5);
// Runs once!
```

---

## 4. Loop Control (`break` and `continue`)

### `break` — Exit the loop immediately

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i);
}
// 0 1 2 3 4
```

### `continue` — Skip to next iteration

```js
for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) continue;  // skip even numbers
  console.log(i);
}
// 1 3 5
```

---

## 5. Nested Loops — Multiplication Table

A loop inside a loop. The inner loop runs **fully** for each iteration of the outer loop.

```js
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}
// 1 x 1 = 1
// 1 x 2 = 2
// 1 x 3 = 3
// 2 x 1 = 2
// 2 x 2 = 4
// 2 x 3 = 6
// 3 x 1 = 3
// 3 x 2 = 6
// 3 x 3 = 9

// 5×5 times table
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += `${i * j}\t`;
  }
  console.log(row);
}
// 1  2  3  4  5
// 2  4  6  8  10
// 3  6  9  12 15
// 4  8  12 16 20
// 5  10 15 20 25
```

---

## 6. Iteration Loops (`for...of` & `for...in`)

### `for...of` — Iterate over iterable values

Best for arrays, strings, Maps, Sets. Gives you the **value** directly.

```js
let fruits = ["apple", "banana", "cherry"];

for (let fruit of fruits) {
  console.log(fruit);
}
// apple
// banana
// cherry

// Works on strings too
for (let char of "hello") {
  console.log(char);
}
// h e l l o
```

### `for...in` — Iterate over object keys

Gives you the **key** (property name). Use with objects; avoid with arrays.

```js
const person = { name: "Drago", age: 21, city: "Bangalore" };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// name: Drago
// age: 21
// city: Bangalore

// With an array (gives indices as strings — not ideal)
let arr = [10, 20, 30];
for (let index in arr) {
  console.log(index, arr[index]);
}
// "0" 10
// "1" 20
// "2" 30
```

> [!TIP]
> Use `for...of` for arrays and `for...in` for plain objects.

---

## Quick Reference Comparison Table

| Loop / Statement | Use when | Condition check / Behavior |
|---|---|---|
| `for` | Known iteration count | Before each iteration |
| `while` | Unknown count, check first | Before each iteration |
| `do...while` | Must run at least once | After each iteration |
| `for...of` | Iterate over values | Built-in |
| `for...in` | Iterate over object keys | Built-in |
| `break` | Need to stop early | Exits loop immediately |
| `continue` | Need to skip current step | Jumps to next iteration |

---

**Navigation:** ← [Previous: 02 — Operators](02_operators.md) | [🏠 Master Index](../../README.md) | [Next: 04 — Functions](04_functions.md) →
