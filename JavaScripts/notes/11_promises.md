# 11 — Promises

> **Level:** Advanced · **Stage:** Stage 4 — Asynchronous JS & APIs  
> **Overview:** Managing async results with Promises — states, creating and consuming promises, chaining, combinators (`Promise.all`, `Promise.race`), and modern `async` / `await` with `try/catch`.  
> **Practice File:** [`Promise.html`](../Promise.html)

### In This Note (Basic → Advanced)
1. Part 1: Promise Basics & 3 States (`pending` → `fulfilled` / `rejected`)
2. Part 2: Creating & Consuming Promises (`new Promise`, `.then`, `.catch`, `.finally`, Chaining, Simulating Async)
3. Part 3: Promise Combinators (`Promise.all`, `Promise.race`)
4. Part 4: Modern `async` / `await`, `try/catch`, & Comparison
5. Summary Table

---

A Promise represents a **future value** — something that hasn't arrived yet but will (or will fail).

---

## Part 1: Promise Basics & 3 States

### 3 States

```
pending → (success) → fulfilled
        → (failure) → rejected
```

Once settled (fulfilled or rejected), a promise **cannot change state**.

---

## Part 2: Creating & Consuming Promises

### Creating a Promise

```js
const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data loaded successfully!"); // fulfills the promise
  } else {
    reject("Something went wrong!");      // rejects the promise
  }
});
```

### `.then()` — On success

```js
myPromise.then(result => {
  console.log(result); // "Data loaded successfully!"
});
```

### `.catch()` — On failure

```js
const failPromise = new Promise((resolve, reject) => {
  reject("Network error");
});

failPromise.catch(error => {
  console.log("Error:", error); // "Error: Network error"
});
```

### `.finally()` — Always runs

Runs after the promise settles regardless of success or failure. Great for cleanup (e.g. hide a spinner).

```js
myPromise
  .then(result => console.log("Success:", result))
  .catch(err => console.log("Error:", err))
  .finally(() => console.log("Done — always runs"));
```

### Chaining `.then()`

Each `.then()` receives the return value of the previous one.

```js
const p = new Promise(resolve => resolve(10));

p.then(value => {
    console.log(value);    // 10
    return value * 2;
  })
  .then(value => {
    console.log(value);    // 20
    return value + 5;
  })
  .then(value => {
    console.log(value);    // 25
  });
```

### Simulating Async with `setTimeout`

```js
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Drago" });
      } else {
        reject("Invalid ID");
      }
    }, 1000);
  });
}

fetchUser(1)
  .then(user => console.log("User:", user))   // User: { id: 1, name: "Drago" }
  .catch(err => console.log("Error:", err));
```

---

## Part 3: Promise Combinators

### `Promise.all([p1, p2, ...])` — Wait for ALL

Runs promises **in parallel**. Resolves when all resolve. Rejects immediately if **any** rejects.

```js
const p1 = Promise.resolve("User data");
const p2 = Promise.resolve("Orders data");
const p3 = new Promise(resolve => setTimeout(() => resolve("Cart data"), 500));

Promise.all([p1, p2, p3])
  .then(results => {
    console.log(results); // ["User data", "Orders data", "Cart data"]
  })
  .catch(err => console.log("One failed:", err));
```

### `Promise.race([p1, p2, ...])` — First to resolve wins

```js
const slow = new Promise(resolve => setTimeout(() => resolve("slow"), 2000));
const fast = new Promise(resolve => setTimeout(() => resolve("fast"), 500));

Promise.race([slow, fast])
  .then(result => console.log(result)); // "fast"
```

---

## Part 4: Modern `async` / `await` & Error Handling

### `async` / `await`

Cleaner syntax for working with promises — write async code that **reads like synchronous code**.

- `async` makes a function always return a Promise
- `await` pauses execution **inside** the async function until the promise settles

```js
async function fetchUser() {
  return "Drago";  // automatically wrapped in a resolved promise
}

fetchUser().then(console.log); // "Drago"
```

```js
function getUser() {
  return new Promise(resolve => {
    setTimeout(() => resolve({ name: "Drago", age: 21 }), 1000);
  });
}

async function main() {
  console.log("Fetching...");
  const user = await getUser(); // waits here until resolved
  console.log("Got user:", user.name); // "Got user: Drago"
  console.log("Done");
}

main();
// Fetching...
// (1 second later)
// Got user: Drago
// Done
```

### `try/catch` with `async/await`

Handle errors cleanly without chaining `.catch()`.

```js
function riskyOperation() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject("Server Error 500"), 1000);
  });
}

async function run() {
  try {
    const result = await riskyOperation();
    console.log("Result:", result);
  } catch (error) {
    console.log("Caught error:", error); // "Caught error: Server Error 500"
  } finally {
    console.log("Cleanup done"); // always runs
  }
}

run();
```

### Comparison: Promises vs `async/await`

```js
// Promise chain
function loadData() {
  fetch("/api/data")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}

// async/await (cleaner)
async function loadData() {
  try {
    const res = await fetch("/api/data");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
```

---

## Summary

| Feature | Description |
|---|---|
| `new Promise((resolve, reject) => {})` | Create a promise |
| `.then(fn)` | Runs on success |
| `.catch(fn)` | Runs on failure |
| `.finally(fn)` | Always runs |
| `Promise.all([])` | Wait for all to resolve |
| `Promise.race([])` | First settled wins |
| `async function` | Returns a promise |
| `await promise` | Pause until promise settles |
| `try/catch` | Error handling with async/await |

---

**Navigation:** ← [Previous: 10 — Synchronous vs Asynchronous JS](10_sync_async.md) | [🏠 Master Index](../../README.md) | [Next: 12 — Fetch API](12_fetch_api.md) →
