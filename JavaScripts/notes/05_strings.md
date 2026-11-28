# 05 — Strings

> **Level:** Basic / Intermediate · **Stage:** Stage 2 — Built-in Data Types & Methods  
> **Overview:** Immutable string handling in JavaScript — character access, case & whitespace methods, searching, slicing/modifying, padding, and splitting.  
> **Practice File:** [`string.js`](../string.js)

### In This Note (Basic → Advanced)
1. Part 1: Basics & Character Access (`.length`, `charAt()`, `charCodeAt()` + `String.fromCharCode`)
2. Part 2: Case & Whitespace (`toUpperCase()`, `toLowerCase()`, `trim()`, `trimStart()`, `trimEnd()`)
3. Part 3: Searching & Checking (`indexOf()`, `includes()`, `startsWith()`, `endsWith()`)
4. Part 4: Extracting & Modifying (`slice()`, `replace()` & `replaceAll()`, `concat()`, `repeat()`)
5. Part 5: Padding & Splitting (`padStart()`, `padEnd()`, `split()`)
6. Quick Reference Table

---

Strings are **immutable** sequences of characters. String methods always return a new string — the original is never changed.

---

## Part 1: Basics & Character Access

### 1. `.length` *(property, not a method)*

Returns the number of characters.

```js
let str = "BANGALORE";
console.log(str.length); // 9
```

### 2. `charAt(index)`

Returns the character at a specific index.

```js
let str = "BANGALORE";
console.log(str.charAt(0));  // "B"
console.log(str.charAt(4));  // "A"
console.log(str.charAt(99)); // "" (out of range returns empty string)
// Alternative: str[0] (bracket notation) — returns undefined if out of range
```

### 3. `charCodeAt(index)`

Returns the **Unicode (UTF-16) code** of the character at that index.

```js
console.log("A".charCodeAt(0));          // 65
console.log("a".charCodeAt(0));          // 97
console.log("BANGALORE".charCodeAt(0));  // 66 (B)

// Reverse: get character from code
console.log(String.fromCharCode(65));    // "A"
```

---

## Part 2: Case & Whitespace

### 4. `toUpperCase()`

Converts all characters to uppercase.

```js
let str = "drago";
console.log(str.toUpperCase()); // "DRAGO"
```

### 5. `toLowerCase()`

Converts all characters to lowercase.

```js
let str = "BANGALORE";
console.log(str.toLowerCase()); // "bangalore"
```

### 6. `trim()`

Removes whitespace from **both** ends of a string.

```js
let str = "   hello world   ";
console.log(str.trim()); // "hello world"
```

### 7. `trimStart()` / `trimLeft()`

Removes whitespace from the **beginning** only.

```js
let str = "   hello   ";
console.log(str.trimStart()); // "hello   "
```

### 8. `trimEnd()` / `trimRight()`

Removes whitespace from the **end** only.

```js
let str = "   hello   ";
console.log(str.trimEnd()); // "   hello"
```

---

## Part 3: Searching & Checking

### 9. `indexOf(searchValue)`

Returns the **index of the first occurrence** of `searchValue`, or `-1` if not found.

```js
let str = "BANGALORE";
console.log(str.indexOf("A"));   // 1
console.log(str.indexOf("ORE")); // 6
console.log(str.indexOf("Z"));   // -1 (not found)
```

### 10. `includes(searchString)`

Returns `true` if the string contains the given substring.

```js
let str = "BANGALORE";
console.log(str.includes("BANG"));  // true
console.log(str.includes("bang"));  // false (case-sensitive)
```

### 11. `startsWith(prefix)`

Returns `true` if the string starts with the given prefix.

```js
console.log("BANGALORE".startsWith("BANG")); // true
console.log("BANGALORE".startsWith("LORE")); // false
```

### 12. `endsWith(suffix)`

Returns `true` if the string ends with the given suffix.

```js
console.log("BANGALORE".endsWith("LORE")); // true
console.log("BANGALORE".endsWith("BANG")); // false
```

---

## Part 4: Extracting & Modifying

### 13. `slice(start, end)`

Extracts a portion of the string from `start` up to (but not including) `end`. Accepts negative indices.

```js
let str = "BANGALORE";
console.log(str.slice(0, 4));  // "BANG"
console.log(str.slice(4));     // "ALORE"  (to end)
console.log(str.slice(-5));    // "ALORE"  (last 5 chars)
console.log(str.slice(2, 5));  // "NGA"
```

### 14. `replace(searchValue, newValue)` & `replaceAll()`

Replaces the **first** occurrence of `searchValue` with `newValue`.

```js
let str = "BANGALORE";
console.log(str.replace("B", "R"));         // "RANGALORE"
console.log(str.replace("A", "0"));         // "B0NGALORE" (only first A)
// Use replaceAll() to replace every match
console.log(str.replaceAll("A", "0"));      // "B0NG0LORE"
```

### 15. `concat(str)`

Joins two or more strings together.

```js
let a = "BANG";
let b = "ALORE";
console.log(a.concat(b));         // "BANGALORE"
console.log(a.concat(" ", b));    // "BANG ALORE"
// Template literals are usually preferred for readability
```

### 16. `repeat(count)`

Returns the string repeated `count` times.

```js
console.log("ha".repeat(3));  // "hahaha"
console.log("=-".repeat(5));  // "=-=-=-=-="
```

---

## Part 5: Padding & Splitting

### 17. `padStart(targetLength, padString)`

Pads the **beginning** of a string until it reaches `targetLength`.

```js
console.log("42".padStart(5, "0"));    // "00042"
console.log("5".padStart(4, "*"));     // "***5"
console.log("hello".padStart(3));      // "hello" (already longer)
```

### 18. `padEnd(targetLength, padString)`

Pads the **end** of a string until it reaches `targetLength`.

```js
console.log("42".padEnd(5, "0"));      // "42000"
console.log("hi".padEnd(6, "!"));      // "hi!!!!"
```

### 19. `split(separator)`

Splits a string into an **array** at each `separator`.

```js
console.log("a,b,c".split(","));       // ["a", "b", "c"]
console.log("hello".split(""));        // ["h","e","l","l","o"]
console.log("one two three".split(" ")); // ["one","two","three"]
console.log("hello".split());          // ["hello"] (no split)
```

---

## Quick Reference Table

| Method | Returns | Mutates? |
|---|---|---|
| `.length` | number | No |
| `charAt(i)` | string | No |
| `charCodeAt(i)` | number | No |
| `toUpperCase()` | new string | No |
| `toLowerCase()` | new string | No |
| `trim()` | new string | No |
| `trimStart()` | new string | No |
| `trimEnd()` | new string | No |
| `indexOf(x)` | number (-1 if not found) | No |
| `includes(x)` | boolean | No |
| `startsWith(x)` | boolean | No |
| `endsWith(x)` | boolean | No |
| `slice(s,e)` | new string | No |
| `replace(a,b)` / `replaceAll(a,b)` | new string | No |
| `concat(str)` | new string | No |
| `repeat(n)` | new string | No |
| `padStart(n,c)` | new string | No |
| `padEnd(n,c)` | new string | No |
| `split(sep)` | array | No |

> [!TIP]
> Strings are immutable. Every method returns a new string. Always store the result if you need it: `str = str.trim()`.

---

**Navigation:** ← [Previous: 04 — Functions](04_functions.md) | [🏠 Master Index](../../README.md) | [Next: 06 — Arrays](06_arrays.md) →
