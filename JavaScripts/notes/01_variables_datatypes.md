# 01 — Variables & Data Types

> **Level:** Basic · **Stage:** Stage 1 — Core JS Foundations  
> **Overview:** Variable declarations (`var`, `let`, `const`), JavaScript's 7 primitive data types, `typeof`, special values (`null`, `undefined`, `NaN`, `Infinity`), template literals, and type coercion.  
> **Practice File:** —

### In This Note (Basic → Advanced)
1. Variables (`var` vs `let` vs `const`)
2. Primitive Data Types (7 Primitives)
3. `typeof` Operator
4. `null` vs `undefined` & Special Numbers (`NaN`, `Infinity`)
5. Template Literals
6. Type Coercion (`==` vs `===`)
7. Quick Reference Summary

---

## 1. Variables: `var` vs `let` vs `const`

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function | Block | Block |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Reassignment | ✅ | ✅ | ❌ |
| Redeclaration | ✅ | ❌ | ❌ |

```js
// var — function scoped, hoisted as undefined
console.log(x); // undefined (hoisted)
var x = 10;

// let — block scoped
{
  let y = 20;
  console.log(y); // 20
}
// console.log(y); // ReferenceError

// const — cannot reassign
const PI = 3.14;
// PI = 3; // TypeError
```

> [!TIP]
> Prefer `const` by default. Use `let` only when you need to reassign. Avoid `var` in modern JS.

---

## 2. Primitive Data Types

JavaScript has **7 primitives** — immutable values stored by value.

```js
let str    = "hello";          // string
let num    = 42;               // number
let bool   = true;             // boolean
let empty  = null;             // null (intentional absence)
let undef  = undefined;        // undefined (not assigned)
let sym    = Symbol("id");     // symbol (unique identifier)
let big    = 9007199254740993n; // bigint (large integers)
```

---

## 3. `typeof` Operator

```js
typeof "hello"       // "string"
typeof 42            // "number"
typeof true          // "boolean"
typeof undefined     // "undefined"
typeof null          // "object"  ← historical JS bug
typeof Symbol("x")   // "symbol"
typeof 42n           // "bigint"
typeof {}            // "object"
typeof []            // "object"
typeof function(){}  // "function"
```

---

## 4. `null` vs `undefined` & Special Numbers (`NaN`, `Infinity`)

### `null` vs `undefined`

```js
// undefined — variable declared but not assigned
let a;
console.log(a);           // undefined
console.log(typeof a);    // "undefined"

// null — explicitly set to "no value"
let b = null;
console.log(b);           // null
console.log(typeof b);    // "object" (quirk)

// Equality
console.log(null == undefined);  // true  (loose)
console.log(null === undefined); // false (strict)
```

| | `null` | `undefined` |
|---|---|---|
| Meaning | Intentionally empty | Not yet assigned |
| Set by | Developer | JavaScript engine |
| typeof | `"object"` | `"undefined"` |

### `NaN` & `Infinity`

```js
// NaN — Not a Number (but typeof NaN === "number")
console.log(0 / 0);           // NaN
console.log("abc" * 2);       // NaN
console.log(isNaN("abc"));    // true
console.log(isNaN(42));       // false
console.log(NaN === NaN);     // false ← NaN is never equal to itself

// Infinity
console.log(1 / 0);           // Infinity
console.log(-1 / 0);          // -Infinity
console.log(isFinite(100));   // true
console.log(isFinite(1 / 0)); // false
```

---

## 5. Template Literals

Backtick strings that support embedded expressions and multiline text.

```js
const name = "Drago";
const age = 21;

// Expression interpolation
console.log(`Hello, ${name}! You are ${age} years old.`);
// Hello, Drago! You are 21 years old.

// Expression inside ${}
console.log(`Next year you'll be ${age + 1}.`);
// Next year you'll be 22.

// Multiline
const msg = `Line 1
Line 2
Line 3`;
console.log(msg);
```

---

## 6. Type Coercion (`==` vs `===`)

JavaScript automatically converts types in certain operations.

```js
// string + number → string (concatenation wins)
"5" + 3        // "53"
"5" + true     // "5true"

// arithmetic other than + → number coercion
"5" - 2        // 3
"5" * "2"      // 10
true + 1       // 2   (true → 1)
false + 1      // 1   (false → 0)
null + 1       // 1   (null → 0)
undefined + 1  // NaN

// Loose equality (==) coerces types
"5" == 5       // true
0 == false     // true
null == undefined // true

// Strict equality (===) does NOT coerce
"5" === 5      // false
0 === false    // false
```

> [!TIP]
> Always use `===` to avoid unexpected coercion bugs.

---

## Quick Reference Summary

| Concept | Key Detail | Example / Result |
|---|---|---|
| `const` / `let` / `var` | Block-scoped (`const`, `let`) vs function-scoped (`var`) | Prefer `const`, then `let` |
| 7 Primitives | `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint` | Immutable, stored by value |
| `typeof null` | Historical JS bug | `"object"` |
| `NaN` | Result of invalid math (`0 / 0`); `NaN === NaN` is `false` | Check with `isNaN()` |
| `Infinity` | Result of dividing non-zero by `0` | Check with `isFinite()` |
| Template Literals | Backticks `` `...` `` with `${expr}` & multiline support | `` `Hi ${name}` `` |
| Coercion (`==` vs `===`) | `==` coerces types; `===` checks value + type | `"5" === 5` → `false` |

---

**Navigation:** ← [Previous Module: CSS 12 — Transitions & Animations](../../CSS/notes/12_transitions_animations.md) | [🏠 Master Index](../../README.md) | [Next: 02 — Operators](02_operators.md) →
