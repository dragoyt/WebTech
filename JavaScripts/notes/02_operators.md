# 02 — Operators

> **Level:** Basic · **Stage:** Stage 1 — Core JS Foundations  
> **Overview:** Arithmetic, increment/decrement, assignment, comparison, logical, ternary, type, and modern ES2020 operators (`??`, `?.`).  
> **Practice File:** [`operators.js`](../operators.js)

### In This Note (Basic → Advanced)
1. Arithmetic Operators
2. Increment & Decrement (`i++`, `++i`, `i--`, `--i`)
3. Assignment Operators
4. Comparison Operators (`==` vs `===`)
5. Logical Operators (`&&`, `||`, `!` & Falsy Values)
6. Ternary Operator (`? :`)
7. Type Operators (`typeof`, `instanceof`)
8. Modern ES2020 Operators (`??` Nullish Coalescing, `?.` Optional Chaining)
9. Quick Reference Summary

---

## 1. Arithmetic Operators

```js
let a = 10, b = 3;

console.log(a + b);   // 13  — addition
console.log(a - b);   // 7   — subtraction
console.log(a * b);   // 30  — multiplication
console.log(a / b);   // 3.333... — division
console.log(a % b);   // 1   — modulus (remainder)
console.log(a ** b);  // 1000 — exponentiation (10³)
```

---

## 2. Increment & Decrement

```js
let i = 5;

// Post-increment (i++) — returns CURRENT value, THEN increments
console.log(i++); // 5  ← returns 5 first
console.log(i);   // 6  ← now incremented

// Pre-increment (++i) — increments FIRST, THEN returns new value
let j = 5;
console.log(++j); // 6  ← increments first, then returns
console.log(j);   // 6

// Same logic for decrement
let k = 5;
console.log(k--); // 5  ← returns 5, then becomes 4
console.log(--k); // 3  ← decrements first (4→3), returns 3
```

| Expression | Returns | Then |
|---|---|---|
| `i++` | current value | increments |
| `++i` | incremented value | already done |
| `i--` | current value | decrements |
| `--i` | decremented value | already done |

---

## 3. Assignment Operators

```js
let x = 10;

x += 5;   // x = x + 5  → 15
x -= 3;   // x = x - 3  → 12
x *= 2;   // x = x * 2  → 24
x /= 4;   // x = x / 4  → 6
x %= 4;   // x = x % 4  → 2
x **= 3;  // x = x ** 3 → 8
```

---

## 4. Comparison Operators (`==` vs `===`)

```js
// Loose equality (==) — coerces types before comparing
console.log("5" == 5);    // true
console.log(0 == false);  // true
console.log(null == undefined); // true

// Strict equality (===) — no coercion
console.log("5" === 5);   // false
console.log(0 === false); // false

// Inequality
console.log(5 != "5");    // false  (loose)
console.log(5 !== "5");   // true   (strict)

// Relational
console.log(10 > 5);      // true
console.log(10 < 5);      // false
console.log(5 >= 5);      // true
console.log(4 <= 3);      // false
```

> [!TIP]
> Always use `===` and `!==`. Loose equality (`==`) causes subtle bugs from type coercion.

---

## 5. Logical Operators (`&&`, `||`, `!`)

```js
// && — AND: true only if BOTH sides are truthy
console.log(true && true);   // true
console.log(true && false);  // false
console.log(5 > 3 && 10 > 7); // true

// || — OR: true if AT LEAST ONE side is truthy
console.log(true || false);  // true
console.log(false || false); // false
console.log(5 > 10 || 3 > 1); // true

// ! — NOT: flips boolean
console.log(!true);  // false
console.log(!false); // true
console.log(!"");    // true  (empty string is falsy)
console.log(!!"hi"); // true  (double NOT → converts to boolean)
```

**Falsy values:** `false`, `0`, `""`, `null`, `undefined`, `NaN`  
Everything else is truthy.

---

## 6. Ternary Operator (`? :`)

**Syntax:** `condition ? valueIfTrue : valueIfFalse`

```js
const age = 18;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"

// Nested ternary (use sparingly)
const score = 75;
const grade = score >= 90 ? "A" : score >= 70 ? "B" : "C";
console.log(grade); // "B"
```

---

## 7. Type Operators (`typeof` and `instanceof`)

```js
// typeof — returns a string of the type
typeof "hello"      // "string"
typeof 42           // "number"
typeof true         // "boolean"
typeof undefined    // "undefined"
typeof null         // "object"  ← JS quirk
typeof {}           // "object"
typeof []           // "object"
typeof function(){} // "function"

// instanceof — checks if an object is an instance of a class/constructor
const arr = [1, 2, 3];
console.log(arr instanceof Array);   // true
console.log(arr instanceof Object);  // true (arrays are objects)
console.log("hi" instanceof String); // false (primitive, not object)
```

---

## 8. Modern ES2020 Operators (`??` & `?.`)

### Nullish Coalescing `??`

Returns the **right-hand side** only when the left is `null` or `undefined` (not for other falsy values like `0` or `""`).

```js
const name = null ?? "Guest";
console.log(name); // "Guest"

const count = 0 ?? 10;
console.log(count); // 0  ← 0 is NOT null/undefined, so left side is kept

const val = undefined ?? "default";
console.log(val);  // "default"

// Compare with ||
const x = 0 || 10;  // 10 — because 0 is falsy
const y = 0 ?? 10;  // 0  — because 0 is not null/undefined
```

### Optional Chaining `?.`

Safely access nested properties without throwing if an intermediate value is `null` or `undefined`.

```js
const user = {
  name: "Drago",
  address: {
    city: "Bangalore"
  }
};

console.log(user.address?.city);     // "Bangalore"
console.log(user.phone?.number);     // undefined (no error)
console.log(user.getAge?.());        // undefined (no error — method doesn't exist)

// Without ?.
// console.log(user.phone.number);   // TypeError: Cannot read properties of undefined
```

---

## Quick Reference Summary

| Category | Operators | Key Notes |
|---|---|---|
| Arithmetic | `+`, `-`, `*`, `/`, `%`, `**` | `%` is remainder; `**` is exponentiation |
| Increment / Decrement | `i++`, `++i`, `i--`, `--i` | Post returns old value; Pre updates first |
| Assignment | `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=` | Shorthand update + assign |
| Comparison | `===`, `!==`, `==`, `!=`, `>`, `<`, `>=`, `<=` | Prefer strict `===` and `!==` |
| Logical | `&&`, `||`, `!` | Short-circuits on truthy / falsy values |
| Ternary | `cond ? a : b` | Inline conditional expression |
| Type | `typeof`, `instanceof` | `typeof` returns string; `instanceof` checks prototype |
| Nullish Coalescing | `??` | Fallback only on `null` or `undefined` |
| Optional Chaining | `?.` | Safe nested access (returns `undefined` instead of `TypeError`) |

---

**Navigation:** ← [Previous: 01 — Variables & Data Types](01_variables_datatypes.md) | [🏠 Master Index](../../README.md) | [Next: 03 — Loops](03_loops.md) →
