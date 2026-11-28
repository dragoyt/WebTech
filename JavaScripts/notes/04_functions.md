# 04 — Functions

> **Level:** Intermediate · **Stage:** Stage 1 — Core JS Foundations  
> **Overview:** Function declarations, return values, default & rest parameters, function expressions, arrow functions, IIFEs, callbacks, higher-order functions, and closures.  
> **Practice File:** [`functions.js`](../functions.js)

### In This Note (Basic → Advanced)
1. Named Function (Function Declaration + Hoisting)
2. Return Values
3. Parameters (Default & Rest `...`)
4. Anonymous Function (Function Expression)
5. Arrow Function
6. IIFE — Immediately Invoked Function Expression
7. Callback Function
8. Higher-Order Function
9. Closures
10. Quick Reference Summary

---

A function is a **reusable block of code** that performs a task.

---

## 1. Named Function (Function Declaration)

Can be **called before it's defined** due to hoisting — the entire function is hoisted to the top of its scope.

```js
// Called BEFORE definition — works because of hoisting
greet("Drago");

function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet("Alice");
// Hello, Drago!
// Hello, Alice!
```

---

## 2. Return Values

Functions return a single value with `return`. Without it, they return `undefined`.

```js
// Returning a primitive
function add(a, b) {
  return a + b;
}
console.log(add(3, 4)); // 7

// Returning an object
function createUser(name, age) {
  return { name, age };  // shorthand: { name: name, age: age }
}
const user = createUser("Drago", 21);
console.log(user); // { name: "Drago", age: 21 }

// No return — returns undefined
function logHello() {
  console.log("Hello");
}
const result = logHello(); // prints "Hello"
console.log(result);       // undefined

// Early return pattern
function isAdult(age) {
  if (age < 0) return "Invalid age";
  return age >= 18 ? "Adult" : "Minor";
}
console.log(isAdult(20));  // "Adult"
console.log(isAdult(-1));  // "Invalid age"
```

---

## 3. Parameters (Default & Rest `...`)

### Default Parameters

Provide a fallback value when an argument is `undefined` or not passed.

```js
function greet(name, greeting = "Hello") {
  console.log(`${greeting}, ${name}!`);
}

greet("Drago");             // "Hello, Drago!"
greet("Alice", "Welcome");  // "Welcome, Alice!"
greet("Bob", undefined);    // "Hello, Bob!" (undefined triggers default)

// Default on 2nd param — first arg is still required
function sum(a, b = 0) {
  return a + b;
}
console.log(sum(5));     // 5  (b defaults to 0)
console.log(sum(5, 3));  // 8
```

### Rest Parameters `...`

Collects all remaining arguments into an **array**. Must be the **last** parameter.

```js
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log(sum(1, 2, 3));          // 6
console.log(sum(10, 20, 30, 40));   // 100

// Mix with named params
function introduce(greeting, ...names) {
  names.forEach(name => console.log(`${greeting}, ${name}!`));
}

introduce("Hello", "Alice", "Bob", "Charlie");
// Hello, Alice!
// Hello, Bob!
// Hello, Charlie!
```

---

## 4. Anonymous Function (Function Expression)

Stored in a variable. **Not hoisted** — must be defined before use. The variable is hoisted but as `undefined`.

```js
// sayHi(); // TypeError: sayHi is not a function (before definition)

const sayHi = function(name) {
  return `Hi, ${name}!`;
};

console.log(sayHi("Bob")); // "Hi, Bob!"
```

---

## 5. Arrow Function

Concise syntax. No own `this`, `arguments`. Great for callbacks.

```js
// Full arrow function
const add = (a, b) => {
  return a + b;
};

// Implicit return — one-liner, no braces, no return keyword
const multiply = (a, b) => a * b;

// Single parameter — parentheses optional
const square = n => n * n;

// No parameters — empty parens required
const greet = () => "Hello!";

console.log(add(3, 4));       // 7
console.log(multiply(3, 4));  // 12
console.log(square(5));       // 25
console.log(greet());         // "Hello!"
```

> [!TIP]
> Arrow functions don't have their own `this`. Avoid using them as object methods or constructors.

---

## 6. IIFE — Immediately Invoked Function Expression

A function that runs **immediately** after being defined. Used to create a private scope and avoid polluting the global namespace.

```js
// IIFE — wrap in parens, call with ()
(function() {
  let secret = "I am private";
  console.log("IIFE ran!", secret);
})();
// IIFE ran! I am private

// console.log(secret); // ReferenceError — not accessible outside

// Arrow IIFE
(() => {
  console.log("Arrow IIFE!");
})();
```

---

## 7. Callback Function

A function **passed as an argument** to another function, to be called later.

```js
// The callback
function sayResult(result) {
  console.log(`Result: ${result}`);
}

// The function that RECEIVES the callback
function calculate(a, b, callback) {
  const result = a + b;
  callback(result);  // calling the callback
}

calculate(5, 3, sayResult);  // Result: 8

// More commonly — inline arrow function as callback
calculate(10, 20, result => console.log(`Sum is ${result}`));
// Sum is 30

// Real-world: setTimeout uses a callback
setTimeout(() => console.log("1 second later"), 1000);
```

---

## 8. Higher-Order Function

A function that **takes a function as an argument** OR **returns a function**. `map`, `filter`, `reduce` are all higher-order functions.

```js
// Takes a function
function applyTwice(fn, value) {
  return fn(fn(value));
}

const double = x => x * 2;
console.log(applyTwice(double, 3)); // 12 (3 → 6 → 12)

// Returns a function (function factory)
function multiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const triple = multiplier(3);
const tenTimes = multiplier(10);

console.log(triple(5));   // 15
console.log(tenTimes(4)); // 40

// Built-in higher-order functions
const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]
```

---

## 9. Closures

A function that **remembers variables from its outer scope** even after the outer function has returned.

```js
function counter() {
  let count = 0;  // This is remembered by the inner function

  return function() {
    count++;
    console.log(`Count: ${count}`);
  };
}

const increment = counter();
increment(); // Count: 1
increment(); // Count: 2
increment(); // Count: 3

// count is not accessible from outside
// console.log(count); // ReferenceError

// Another closure example — data privacy
function makeAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) { balance += amount; },
    withdraw(amount) { balance -= amount; },
    getBalance() { return balance; }
  };
}

const account = makeAccount(100);
account.deposit(50);
account.withdraw(30);
console.log(account.getBalance()); // 120
```

---

## Quick Reference Summary

| Type | Hoisted? | `this` | Best For |
|---|---|---|---|
| Function Declaration | ✅ Full | Own | General purpose |
| Function Expression | ⚠️ var only | Own | Conditionally defined |
| Arrow Function | ❌ | Inherited | Callbacks, one-liners |
| IIFE | N/A | Own | Private scope |

| Concept | Key Behavior |
|---|---|
| `return` | Outputs one value; omitting returns `undefined` |
| Default Params (`a = 0`) | Fallback when argument is missing or `undefined` |
| Rest Params (`...args`) | Collects remaining args into an array (must be last) |
| Callback | Function passed into another function to run later |
| Higher-Order Function | Accepts a function or returns a function |
| Closure | Inner function retains access to outer function variables |

---

**Navigation:** ← [Previous: 03 — Loops](03_loops.md) | [🏠 Master Index](../../README.md) | [Next: 05 — Strings](05_strings.md) →
