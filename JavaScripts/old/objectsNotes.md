# Object - DataType

`Key + Value pair separated by comma ','`

- Holds Name and Value pair
- Objects are written with-in `{}` braces.
- Can hold any type of data as Value.

_Example:_
```
let Car = {
    Brand : 'Tata',
    Model : 'Harrier',
    Year : 2026,
    Version : 3.0,
    Color : 'Dark',
    isAvailable : true,
    topSpeed : '220m/h'
}

console.log(Car)
```
```console
{
  Brand: 'Tata',
  Model: 'Harrier',
  Year: 2026,
  Version: 3,
  Color: 'Dark',
  isAvailable: true,
  topSpeed: '220m/h'
}
```

## Fetch Value from the Object.
### 1st Method 
`ObjectName[Key]`
```
console.log(Car['Brand'])
```
```console
Tata
```
### 2nd Method
`ObjectName[Key]`
```
console.log(Car.Color)
```
```console
Dark
```

## Adding new value
`ObjectName['Key'] = 'Value'`
```
Car['Fuel'] = 'Diesel/Petrol'
console.log("Updated Car", Car)
```
```console
Updated Car {
  Brand: 'Tata',
  Model: 'Harrier',
  Year: 2026,
  Version: 3,
  Color: 'Dark',
  isAvailable: true,
  topSpeed: '220m/h',
  Fuel: 'Diesel/Petrol'
}
```
## Deleting Any Value
`delete ObjectName.Key` 
```
delete Car.topSpeed
```
```console
{
  Brand: 'Tata',
  Model: 'Harrier',
  Year: 2026,
  Version: 3,
  Color: 'Dark',
  isAvailable: true,
                        // topSpeed deleted
}
```

## Updating Existing Value
`ObjectName.Key = 'Value'`
```

```
```console
```

## Built-in Methods of Object


### 1. keys()
```
let personalDetails = {
    Name : "Raju",
    Address : "BTM Layout",
    Number : 9876543217 
    }

console.log(Object.keys(personalDetails))
```
```console
['Name','Address','Number']
```


### 2. value()

```
let personalDetails = {
    Name : "Raju",
    Address : "BTM Layout",
    Number : 9876543217 
    }

console.log(Object.values(personalDetails))
```
```console
['Raju','BTM Layout',9876543217]
```

### 3. entries()
` Key + Values`
```
let personalDetails = {
    Name : "Raju",
    Address : "BTM Layout",
    Number : 9876543217 
    }

console.log(Object.entries(personalDetails))
```
```console
[
  [ 'Name', 'Raju' ],
  [ 'Address', 'BTM Layout' ],
  [ 'Number', 9876543217 ]
]
```

### 4. assign()
` `
```
let personalDetails = {
    Name : "Raju",
    Address : "BTM Layout",
    Number : 9876543217 
    }

let mock = {
    Python : "1*",
    SQL : "1",
    WebTech : "*"
}

console.log(Object.assign(personalDetails,mock))
```
```console
{
  Name: 'Raju',
  Address: 'BTM Layout',
  Number: 9876543217,
  Python: '1*',
  SQL: '1',
  WebTech: '*'
}
```

### 5. seal()
` Prevents from adding and deleting the items. `

```
let mock = {
    Python : "1*",
    SQL : "1",
    WebTech : "*"
}
Object.seal(mock)

mock.PowerBI = "1*"
console.log(mock)

delete mock.WebTech
console.log(mock)

mock.WebTech = "1**"
console.log(mock)

```

```console
{ Python: '1*', SQL: '1', WebTech: '*' }
{ Python: '1*', SQL: '1', WebTech: '*' }
{ Python: '1*', SQL: '1', WebTech: '1**' }
```
_Only Updation not adding and deletion happened._

### 6. freeze

` Prevents from adding, deleting and updating(modifying) the items.`

```
mock.PowerBI = "1*" 
console.log(mock)

delete mock.WebTech
console.log(mock)

mock.WebTech = "1**"
console.log(mock)

Object.freeze(mock)
```

```console
{ Python: '1*', SQL: '1', WebTech: '*' }
{ Python: '1*', SQL: '1', WebTech: '*' }
{ Python: '1*', SQL: '1', WebTech: '*' }
```
_no Updation, Deletion, addition happened when we use freeze._
