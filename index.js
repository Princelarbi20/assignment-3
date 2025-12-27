//Task 1 – Functions
function greet(name){
    console.log(`Hello! ${name} Welcome to javaScript`)
}
greet("prince")

// Task 2 – Functions with Return Values
function sum(num1,num2){
    return console.log(num1+num2)
    
}
sum(3,5)

//Task 3 – Arrow Function
let square=(num)=>num*num
console.log(square(4))

//Task 4 – Scope
const language="JavaScript"
function showLanguage(){
    let language="Python"
    console.log(language)
}
console.log(language)

function checkNumber(num){
    if(num%2===0){
        console.log("The number is even number")
    }
    else{
        console.log("the number is Odd number")
    }
}
checkNumber(1)
checkNumber(2)
checkNumber(3)
checkNumber(4)
checkNumber(5)




