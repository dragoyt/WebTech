## Srting Built-in Methods

### 1. toUpperCase()
`converts all string into UPPER case.`

```
insti = "drago"

console.log(insti.toUpperCase())
```

```console
$ DRAGO
```

### 2. toLowerCase()
`converts all string into LOWER case.`

```
place = "BANGALORE"

console.log(place.toLowerCase())
```

```console
$ bangalore
```

### 3. length()
`converts all string into LOWER case.`

```
place = "BANGALORE"

console.log(place.length())
```

```console
$ 7
```

### 4. slice()
` `

```
place = "BANGALORE"

console.log(place.slice())
```

```console
$ 7
```

### 5. replace()
`Replace a particular string`

```
place = "BANGALORE"

console.log(place.replace('B','Raju'))
```

```console
$ RajuANGALORE
```

### 6. concat()
`add string to another string`

```
place = "BANGALORE"
insti = "drago"

console.log(place.concat(insti))
```

```console
$ BANGALOREdrago
```

### 7. trim()
`Remove the white spaces.`

```
place = "       BANGALORE       "
insti = "drago"

console.log(place.length(insti))
```

```console
$ BANGALORE
```

### 8. trimStart()
`add string to another string`

```
place = "       BANGALORE       "
insti = "drago"

console.log(place.trimStart(place))
```

```console
$ BANGALORE
```

### 9. trimEnd()
`add string to another string`

```
place = "       BANGALORE       "
insti = "drago"

console.log(place.trimEnd(place))
```

```console
$        BANGALORE
```

### 10. split()
`Split the string in array of strings.`
`split(separator,)`

```
place = "BANGA,LORE"
insti = "drago"

console.log(place.split(",", 2))
```

```console
$ ["BANGA","LORE"]
```
_Note: if the separator is not present in string. It will return whole string into a single array element_


### 11. padStart()
Syntax: ` padStart(maxlength,char)`

```
let org = "Drago Studio"

console.log(org.length)
console.log(org.padStart(12,"*"))
```
```console
$ 12
$ **Drago Studio
```

### 12. padStart()
Syntax: ` padEnd(maxlength,char)`

```
let org = "Drago Studio"

console.log(org.length)
console.log(org.padEnd(12,"*"))
```
```console
$ 12
$ Drago Studio**
```

#### Example Program for Both padStart() and padEnd()

```
const prompt = require("prompt-sync")({sigint : True})

let contactNum = prompt("Enter your Number:")

console.log("OTP has been sent to :${contactNum.slice(-4).padStart(10,"*")}")
```
```console
```


### 13. indexOf() 
` returns the index number of specified character`
```
```
```console
```

### 14. charAt()
` Returns the character which is present at specified index.`
```
```
```console
```

### 15. charCodeAt()
` Returns the ASCII value of character which is present at specified index.`
```
```
```console
```

