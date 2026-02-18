/*// Exercise 1: Basic Function Declaration
// Write a function named 'greet' that takes a 'name' parameter.
// It should return a greeting string like "Hello, [name]!".


function greet(name) {
    return `Hello ${name}`
}

console.log(greet("Alice")); // Expected: "Hello, Alice!"


// Exercise 2: Function Expression
// Create a function expression named 'add' that takes two numbers and returns their sum.

const add = function (a, b) {
    // Your code here
    return a + b;
};

console.log(add(5, 3)); // Expected: 8


// Exercise 3: Arrow Functions
// Convert the 'multiply' function below into an arrow function.

// function multiply(x, y) {
//     return x * y;
// }

const multiply = (x, y) => {
    // Your code here
    return x * y;
};

console.log(multiply(4, 5)); // Expected: 20


// Exercise 4: Parameters and Return Values
// Write a function 'calculateArea' that takes 'width' and 'height' (defaulting to 1 if not provided)
// and returns the area of a rectangle.

function calculateArea(width, height = 1) {
    // Your code here
    return width * height;
}

console.log(calculateArea(5, 2)); // Expected: 10
console.log(calculateArea(5));    // Expected: 5


// Exercise 5: Higher-Order Functions
// Write a function 'operate' that takes two numbers and a function (callback) as arguments.
// It should apply the callback function to the two numbers.

function operate(num1, num2, callback) {
    // Your code here
    return callback(num1, num2);
}

console.log(operate(10, 5, add)); // Expected: 15 (if 'add' is implemented correctly)
console.log(operate(10, 5, multiply)); // Expected: 50 (if 'multiply' is implemented correctly)


// Exercise 6: Closures
// Create a function 'createCounter' that returns a function.
// The returned function should increment and return a counter variable that is private to the closure.

function createCounter() {
    // Your code here
    let count = 0;
    return () => {
        count++;
        return count
    }
}

const counter = createCounter();
console.log(counter()); // Expected: 1
console.log(counter()); // Expected: 2

*/
// Exercise 7: Recursion
// Write a recursive function 'factorial' that calculates the factorial of a number.
// Factorial of n (n!) is n * (n-1) * ... * 1. Factorial of 0 is 1.

function factorial(n) {

    // Your code here
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); // Expected: 120
console.log(factorial(0)); // Expected: 1


// Exercise 8: Array Higher-Order Functions (Custom Map)
// Write a function 'customMap' that takes an array and a callback.
// It should return a new array where each element is the result of applying the callback to the original element.
// Do NOT use the built-in .map() method.

function customMap(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;

}

const numbers = [1, 2, 3];
const doubled = customMap(numbers, x => x * 2);
console.log(doubled); // Expected: [2, 4, 6]


// Exercise 9: Scope and Variable Shadowing
// Analyze the code below. What will be logged to the console?
// Uncomment the console.log statements to verify your answer.

let x = 10;

function outer() {
    let x = 20;

    function inner() {
        let x = 30;
        console.log("Inner x:", x);
    }

    inner();
    console.log("Outer x:", x);
}

outer();
console.log("Global x:", x);

