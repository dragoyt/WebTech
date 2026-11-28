setTimeout(()=>{
    console.log("Hello, After 10s")
},3000)

let num = 0
let time = setInterval(()=>{
    console.log(num++)
    if (num === 5){
        clearInterval(time)
    }
},1000)