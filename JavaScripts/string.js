let org = "Drago Studio"

console.log(org.length)
console.log(org.padStart(14,"*"))
console.log(org.padEnd(14,"*"))


const prompt = require("prompt-sync")({sigint : true});

let contactNum = prompt("Enter your Number:")

console.log(contactNum.slice(-4).padStart(10,"*"))

