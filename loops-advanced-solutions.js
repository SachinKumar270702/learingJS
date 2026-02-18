// ----------------------------------------------------------------------------------
// ADVANCED LOOPS + LOGIC + OPERATIONS SOLUTIONS & CORRECTIONS
// ----------------------------------------------------------------------------------

// 1. FIZZBUZZ VARIATION
console.log("--- 1. FizzBuzz Variation ---");
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}


// 2. SUM OF EVENS & ODDS
console.log("\n--- 2. Sum of Evens & Odds ---");
let sumEven = 0;
let sumOdd = 0;
let i = 1;
while (i <= 100) { // Changed < 101 to <= 100 for clarity, both work
    if (i % 2 === 0) {
        sumEven += i;
    } else {
        sumOdd += i;
    }
    i++;
}
console.log("Sum of Evens:", sumEven);
console.log("Sum of Odds:", sumOdd);


// 3. PRIME NUMBER CHECKER
console.log("\n--- 3. Prime Number Checker ---");
let n = 29;
let isPrime = true;

if (n <= 1) isPrime = false; // Edge case for numbers <= 1
for (let j = 2; j < n; j++) {
    if (n % j === 0) {
        isPrime = false;
        break; // Efficiency: stop loop once a divisor is found
    }
}
console.log(`Is ${n} prime?`, isPrime);


// 4. NESTED LOOP PATTERN (CORRECTED)
console.log("\n--- 4. Star Pattern ---");
// The inner loop needs to run 'row' times to print 'row' stars.
// Also, we need to build a string line-by-line because console.log adds a newline.
for (let row = 1; row <= 5; row++) {
    let starString = ""; // Start with an empty string for this row
    for (let col = 1; col <= row; col++) {
        starString += "*"; // Add a star to the string
    }
    console.log(starString); // Print the whole row at once
}


// 5. DISCOUNT CALCULATOR LOOP (IMPLEMENTATION)
console.log("\n--- 5. Discount Calculator ---");
let basePrice = 100;
for (let quantity = 1; quantity <= 10; quantity++) {
    let discount = 0;
    if (quantity >= 5 && quantity <= 9) {
        discount = 10; // 10%
    } else if (quantity === 10) {
        discount = 20; // 20%
    }

    let total = basePrice * quantity * (1 - discount / 100);
    console.log(`Quantity: ${quantity}, Total Price: $${total.toFixed(2)}`);
}


// 6. POWER OF TWO (While Loop)
console.log("\n--- 6. Powers of Two ---");
let k = 2;
while (k < 1000) {
    console.log(k);
    k *= 2;
}


// 7. SKIPPING MULTIPLES (Continue)
console.log("\n--- 7. Skipping Multiples ---");
for (let m = 1; m <= 20; m++) {
    if (m % 3 === 0 || m % 4 === 0) {
        continue;
    }
    console.log(m);
}


// 8. LOGICAL OPERATOR CHALLENGE (CORRECTED)
console.log("\n--- 8. Logical Operator Challenge ---");
for (let num = 1; num <= 20; num++) {
    // Corrected logic: Use braces {} to group the 'if' block.
    // Added 'else' to handle the "Regular Number" case.
    if (num > 10 && (num % 2 === 0 || num % 7 === 0)) {
        console.log("Special Number", num);
    } else {
        console.log("Regular Number", num);
    }
}
