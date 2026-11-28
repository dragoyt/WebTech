# 07 — Objects

> **Level:** Intermediate · **Stage:** Stage 2 — Built-in Data Types & Methods  
> **Overview:** Key-value object literals, property access and mutation, nested objects, iteration, built-in `Object` methods (`keys`, `values`, `entries`, `assign`, `seal`, `freeze`), destructuring, and spread syntax.  
> **Practice File:** [`objects.js`](../objects.js)

### In This Note (Basic → Advanced)
1. Part 1: Basics (Object Literal, Dot vs Bracket, Add/Update/Delete, Nested Objects)
2. Part 2: Iteration & Built-in Methods (`for...in`, `Object.keys`, `values`, `entries`, `assign`, `seal`, `freeze`)
3. Part 3: Modern ES6 Syntax (Object Destructuring & Spread Operator)
4. Quick Reference Summary

---

An object is a collection of **key-value pairs** (properties). Keys are strings (or Symbols); values can be anything.

---

## Part 1: Basics

### Object Literal Syntax

```js
const person = {
  name: "Drago",
  age: 21,
  city: "Bangalore",
  isStudent: true
};
```

### Accessing Properties

```js
const person = { name: "Drago", age: 21 };

// Dot notation — clean, most common
console.log(person.name);  // "Drago"
console.log(person.age);   // 21

// Bracket notation — use when key is dynamic or has spaces
console.log(person["name"]); // "Drago"

const key = "age";
console.log(person[key]);    // 21

// Undefined for missing keys
console.log(person.phone);   // undefined
```

### Add / Update / Delete Properties

```js
const car = { brand: "Toyota", year: 2020 };

// Add new property
car.color = "red";
console.log(car); // { brand: "Toyota", year: 2020, color: "red" }

// Update existing property
car.year = 2024;
console.log(car.year); // 2024

// Delete a property
delete car.color;
console.log(car); // { brand: "Toyota", year: 2024 }
```

### Nested Objects

Objects can contain other objects.

```js
const student = {
  name: "Drago",
  address: {
    city: "Bangalore",
    pincode: 560001
  },
  marks: {
    math: 90,
    english: 85
  }
};

console.log(student.address.city);    // "Bangalore"
console.log(student.marks.math);      // 90
console.log(student["address"]["pincode"]); // 560001
```

---

## Part 2: Iteration & Built-in Methods

### `for...in` Loop

Iterates over an object's **enumerable keys**.

```js
const person = { name: "Drago", age: 21, city: "Bangalore" };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// name: Drago
// age: 21
// city: Bangalore
```

### `Object.keys(obj)` — Array of keys

```js
const person = { name: "Drago", age: 21 };
console.log(Object.keys(person));   // ["name", "age"]
```

### `Object.values(obj)` — Array of values

```js
console.log(Object.values(person)); // ["Drago", 21]
```

### `Object.entries(obj)` — Array of `[key, value]` pairs

```js
console.log(Object.entries(person));
// [["name", "Drago"], ["age", 21]]

// Useful with destructuring in a loop
for (let [key, value] of Object.entries(person)) {
  console.log(`${key} → ${value}`);
}
// name → Drago
// age → 21
```

### `Object.assign(target, source)` — Copy properties into target

```js
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);
console.log(target); // { a: 1, b: 2, c: 3 }

// Clone an object (same as spread)
const clone = Object.assign({}, person);
```

### `Object.seal(obj)` — Prevent adding/deleting properties

Existing properties can still be **updated**, but no new ones can be added and none can be deleted.

```js
const config = { env: "production" };
Object.seal(config);

config.env = "development"; // ✅ update works
config.debug = true;        // ❌ silently fails (strict: TypeError)
delete config.env;           // ❌ silently fails

console.log(config); // { env: "development" }
```

### `Object.freeze(obj)` — Make object completely immutable

No adding, deleting, or updating properties.

```js
const settings = { theme: "dark" };
Object.freeze(settings);

settings.theme = "light"; // ❌ silently fails (strict: TypeError)
settings.newProp = "x";   // ❌ silently fails

console.log(settings); // { theme: "dark" }
console.log(Object.isFrozen(settings)); // true
```

---

## Part 3: Modern ES6 Syntax

### Object Destructuring

Extract properties into variables in one clean line.

```js
const person = { name: "Drago", age: 21, city: "Bangalore" };

// Basic destructuring
const { name, age } = person;
console.log(name); // "Drago"
console.log(age);  // 21

// Rename while destructuring
const { name: fullName, city: location } = person;
console.log(fullName);  // "Drago"
console.log(location);  // "Bangalore"

// Default value if property doesn't exist
const { country = "India" } = person;
console.log(country); // "India"

// Nested destructuring
const { address: { city } } = { address: { city: "Mumbai" } };
console.log(city); // "Mumbai"

// In function parameters
function greet({ name, age }) {
  console.log(`${name} is ${age} years old`);
}
greet(person); // "Drago is 21 years old"
```

### Spread Operator with Objects

Copies or merges object properties.

```js
const user = { name: "Drago", age: 21 };

// Copy an object (shallow)
const copy = { ...user };
copy.age = 99;
console.log(user.age); // 21 ← original unchanged

// Merge objects — later keys override earlier ones
const defaults = { theme: "dark", lang: "en", fontSize: 14 };
const userPrefs = { lang: "hi", fontSize: 16 };
const settings = { ...defaults, ...userPrefs };
console.log(settings);
// { theme: "dark", lang: "hi", fontSize: 16 }

// Add properties while copying
const updated = { ...user, city: "Bangalore", age: 22 };
console.log(updated); // { name: "Drago", age: 22, city: "Bangalore" }
```

---

## Quick Reference Summary

### `Object.seal()` vs `Object.freeze()`

| Method | Add? | Delete? | Update? |
|---|---|---|---|
| `Object.seal()` | ❌ | ❌ | ✅ |
| `Object.freeze()` | ❌ | ❌ | ❌ |

### Object Methods & Syntax

| Feature / Method | Purpose | Returns |
|---|---|---|
| `for...in` | Loop over enumerable keys | — |
| `Object.keys(obj)` | Get all property keys | Array of keys |
| `Object.values(obj)` | Get all property values | Array of values |
| `Object.entries(obj)` | Get `[key, value]` pairs | Nested array |
| `Object.assign(target, src)` | Copy/merge properties into `target` | Modified `target` |
| `Object.seal(obj)` | Allow updates, block add/delete | Sealed object |
| `Object.freeze(obj)` | Make shallowly immutable | Frozen object |
| `const { a } = obj` | Extract properties into variables | — |
| `{ ...obj1, ...obj2 }` | Shallow copy / merge objects | New object |

---

**Navigation:** ← [Previous: 06 — Arrays](06_arrays.md) | [🏠 Master Index](../../README.md) | [Next: 08 — DOM (Document Object Model)](08_dom.md) →
