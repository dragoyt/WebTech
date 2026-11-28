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

// console.log(Object.assign(personalDetails,mock))

// 5. seal
// Object.seal(mock)

// mock.PowerBI = "1*"
// console.log(mock)

// delete mock.WebTech
// console.log(mock)

// mock.WebTech = "1**"
// console.log(mock)

// -----------------------
// 6. freeze()

// Object.freeze(mock)

// mock.PowerBI = "1*" 
// console.log(mock)

// delete mock.WebTech
// console.log(mock)

// mock.WebTech = "1**"
// console.log(mock)

// 

let Car = {
    Brand : 'Tata',
    Model : 'Harrier',
    Year : 2026,
    Version : 3.0,
    Color : 'Dark',
    isAvailable : true,
    topSpeed : '220m/h'
}

// console.log(Car)

// Accessing object properties
console.log('Brand Name->', Car['Brand'])
console.log('Car Color->', Car.Color)

// Adding new properties
Car['Fuel'] = 'Diesel/Petrol'
console.log("Updated Car", Car)

// Removing properties
delete Car['Fuel']
console.log("Updated Car", Car)

// Updating properties
Car['Color'] = 'White'
console.log("Updated Car", Car)