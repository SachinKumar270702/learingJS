// Broken JavaScript Code - Basic Operations to Fix and Learn!

// ERROR 1: Missing operator
let a = 5
let b = 3
let sum = a + b;
console.log(sum); // Should be 8

// ERROR 2: Wrong operator (assignment instead of comparison)
let x = 10;
let y = 10;
if (x == y) {
    console.log("Equal"); // Should compare, not assign
}

// ERROR 3: Missing closing quote
let name = "John"
console.log(name);

// ERROR 4: Division by zero logic
let num1 = 20;
let num2 = 0;
let result = num1 / num2;
if (num2 > 0)
    console.log(result);
else
    console.log("Undefined") // Should handle this better

// ERROR 5: String concatenation missing operator
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log(fullName); // Should be "John Doe"

// ERROR 6: Undefined variable
let price = 100;
let tax = 10;
let total = price + tax;
console.log(total); // tax is not defined

// ERROR 7: Wrong comparison operator
let age = 18;
if (age >= 18) {
    console.log("Adult");
}

// ERROR 8: Missing semicolon and operator
let value1 = 15
let value2 = 5
let multiply = value1 * value2
console.log(multiply) // Should be 75

// ERROR 9: String to number operation
let str = "25";
let num = 10;
let answer = num + str;
console.log(typeof answer); // Might not give expected math result

// ERROR 10: Modulo operator missing
let dividedValue = 17
let remainder = 17 % 5
console.log(remainder); // Should be 2
