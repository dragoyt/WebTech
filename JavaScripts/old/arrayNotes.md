# Built-in method ()
### 1. toString()
`jfhjfj`
```

```
```console
```

### 2. pop()
`kfkfk`
```

```
```console
```
### 3. push()
```

```
```console
```
### 4. shift()
```

```
```console
```
### 5. unshift()
```

```
```console
```
### 6. join()
```

```
```console
```
### 7. concat()
```

```
```console
```

### 8. slice()
Syntax: `slice(start, stop)`
```

```
```console
```
### 9. splice()
```

```
```console
```
### 10. reverse()
Syntax: `reverse(start, stop)`

```

```
```console
```

### 11. map()
_It return the new arr[] and it iterates into the existing array_ <br>
Syntax: `map(callBack_Funtion)`

```
let movies = ["KGF","Pushpa",]
let res = movies.map((item)=>{
    console.log(item)
})
console.log(typeof res) // 
```
```console
```

### 12. forEach()
_It will not return the new array._ <br>
Syntax: `forEach(callBack_Funtion)`

```
let movies = ["KGF","Pushpa",]
let res = movies.forEach((item)=>{
    console.log(item)
})
console.log(typeof res) // 
```
```console
```

### 13. filter()
_filterout_ <br>
Syntax: `filter(filter_condition)`

```
let Nums = [1,3,4,6,7,8,9]

let evenNums = movies.filter((item)=>{
    return num % 2 === 0
})
console.log(evenNums) // 
```
```console
$ [4,6,8]
```

### 14. reduce()
_accumulates the values of the given array so we can perform any operations_ <br>
Syntax: `reduce(accumulator,currVal)`

```
let Nums = [1,3,4,6,7,8,9]

let sum = Nums.reduce((acc,currVal)=>{
    return acc + currVal
})
console.log(sum) 
```
```console
$ 38
```
