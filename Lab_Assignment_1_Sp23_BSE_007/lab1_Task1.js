// NAME => Huzaifa Murtaza
// REG_NO => Sp23-BSE-007



// Addition

function add(a, b) {
    if (a === undefined || b === undefined) {
        return "Error: One or more arguments are missing!";
    }
    return a + b;
}
console.log("Add:", add(5, 10));     
console.log("Add:", add(5));         

// Subtraction
function subtract(a = 0, b = 0) {
    return a - b;
}
console.log("Subtract:", subtract(10, 5));   
console.log("Subtract:", subtract(10));      

// Multiplication
function multiply(...numbers) {
    let result = 1;
    for (let num of numbers) {
        result *= num;
    }
    return result;
}
console.log("Multiply:", multiply(2, 3, 4)); 

// Division
function divide() {
    if (arguments.length === 0) return "Error: No arguments provided!";
    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] === 0) {
            return "Error: Division by zero!";
        }
        result /= arguments[i];
    }
    return result;
}
console.log("Divide:", divide(100, 2, 5));   
