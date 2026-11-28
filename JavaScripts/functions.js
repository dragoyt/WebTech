// Funtions
// 1. Named function
// 2. Anonymus Function
// 3. Arrow Function
// 4. Built-in Function
// 5. IIFE - Immediately Invoked Function Expression
// 6. Call-Back Function
// 7. Higher-order Function

//------------------------------------------
//------------------------------------------

// 1. Named Function 

// function nameFunc(){
//     console.log("Yo")
// }

// nameFunc()

//------------------------------------------

// 2. Anonymus Functions - Store the function in a variable. 

// let display = function(){
//     console.log("hohohoho")
// }
// display()

//------------------------------------------

// 3. Arrow Functions - 

// let raju = () => {
//     console.log("Ye kya hai?")
// }

// raju()

//------------------------------------------

// Function with Default parameter 

// Notes
// - Default parameter are used when we are not passing any value or args during the function call, default para helps to store the value if the value is not given.
// - Default parameter will be having the least priority if the args is passed.
// - Default parameter must be given from second para - WHY? if we give default to the 1st, during the func call if we pass the args the value will not store is second - will get the OP as [NaN] (10 + Undefined)
// If we dont pass any Default parameter - and if we pass only 2 para -- 1st --> during the funtion call if we store 1 value for 1st para - if we do some arithmatic operarion we get O/P as NaN. ---- function sum(a,b){ console.log(a+b)}15 + Undefined.
 
// function sum(a =5,b=4 ){
//     console.log(a+b)
//  }


//  function sum(a,b ){
//      return (a+b)
//  }

// console.log(sum(10,20))

// let result = sum(10,20)


//------------------------------------------

//  5. IIFE - Immediately Invoked Function Expression

// ((a,b) => {
//     console.log(a + b)
// })(10, 2)


// let a = 10;
// let b = 40;
// console.log(a+b) // <- this semi colon is mandatory or else IIFE consider 

// (() => {
//     console.log("Hello")
// })()


// ASSIGNMENT
// What is CallBack Funtion and Higher Order Funtion.

//  function display1(){
//      console.log(" Smarty") 
//  }
//  function display2(){
//      console.log(" Over Smarty")
//  }
//  function display3(){
//      console.log(" Over")
//  }
// display1(display2()) // Here innnermost funtion will be executed first

// InnerMost Funtion is called -- Callback Funtion
// OuterMost Funtion is called -- HigherOrder Funtion

// OP:
//  Over Smarty
//  Smarty

// display1(display2(display3())) // ReferenceError: display1 is not defined
