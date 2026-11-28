# Funtions

### 1. Named function
### 2. Anonymus Function
### 3. Arrow Function
### 4. Built-in Function
### 5. IIFE - Immediately Invoked Function Expression
### 6. Call-Back Function
### 7. Higher-order Function


- Default parameter are used when we are not passing any value or args during the function call, default para helps to store the value if the value is not given.
- Default parameter will be having the least priority if the args is passed.
- Default parameter must be given from second para - WHY? if we give default to the 1st, during the func call if we pass the args the value will not store is second - will get the OP as [NaN] (10 + Undefined)
- If we dont pass any Default parameter - and if we pass only 2 para -- 1st --> during the funtion call if we store 1 value for 1st para - if we do some arithmatic operarion we get O/P as NaN. ---- function sum(a,b){ console.log(a+b)}15 + Undefined.

```
sum(10, 23)

function sum(a, b){
    console.log(a + b)
}
```
In the above example the funtion is being called before defining the function - we will get the op as expected bcz we are using `[Funtion_Declaration] `

- Funtion declaration can support `[Hosting]`.

```
sum(10, 23)

let sum = function (a, b){
    console.log(a + b)
}
```

## 5. IIFE - Immediately Invoked Function Expression

` [Automatically calls the function whenever the interpreter reaches to IIFE] `

```
((a,b) => {
    console.log(a + b)
})(10, 2)
```

```
let a = 10;
let b = 40;
console.log(a+b); // <- this semi colon is mandatory or else IIFE consider 

(() => {
    console.log("Hello")
})()

```
`TypeError: console.log(...) is not a function`

### Call back Functions 


### Higher Order function

