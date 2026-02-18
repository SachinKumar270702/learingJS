// ----------------------------------------------------------------------------------
// LOOPS PRACTICE EXERCISES
// ----------------------------------------------------------------------------------

// 1. COUNTING UP
// Write a 'for' loop that prints the numbers from 1 to 10.
console.log("--- 1. Counting Up ---");
for (let i = 0; i <= 10; i++) {
    console.log(i);
}


// 2. COUNTING DOWN
// Write a 'for' loop that prints the numbers from 10 down to 1.
console.log("--- 2. Counting Down ---");
for (let i = 10; i > 0; i--) {
    console.log(i);
}


// 3. SUM OF NUMBERS
// Write a loop that calculates the sum of all numbers from 1 to 100.
// Store the result in a variable called 'sum' and print it.
console.log("--- 3. Sum of Numbers ---");
let sum = 0;
let i = 1;
// Your loop here
while (i < 100) {
    sum += i;
    i++;
}
console.log(sum);


// 4. EVEN NUMBERS
// Write a loop that prints only the even numbers between 1 and 20.
console.log("--- 4. Even Numbers ---");
for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}



// 5. THE WHILE LOOP
// Convert the following 'for' loop into a 'while' loop:
/*
for (let i = 0; i < 5; i++) {
    console.log("Loop iteration: " + i);
}
*/
console.log("--- 5. While Loop ---");
let j = 0;
while (j < 6) {
    console.log("Loop iteration: " + j);
    j++;
}


// 6. STOPPING EARLY (BREAK)
// Write a loop that counts from 1 to 10 inclusive.
// If the number is 7, stop the loop using 'break'.
console.log("--- 6. Break Statement ---");

for (let i = 1; i <= 10; i++) {
    if (i == 7)
        break;
    console.log(i)
}



// 7. SKIPPING (CONTINUE)
// Write a loop that prints numbers from 1 to 10.
// If the number is 5, skip it using 'continue'.
console.log("--- 7. Continue Statement ---");

for (let i = 1; i <= 10; i++) {
    if (i === 5)
        continue;
    console.log(i);
}



// 8. MULTIPLICATION TABLE (Advanced)
// Write a loop to print the multiplication table for the number 5 (from 5x1 to 5x10).
// Example output: "5 x 1 = 5", "5 x 2 = 10", etc.
console.log("--- 8. Multiplication Table ---");
let num = 5;
for (let i = 1; i <= 10; i++) {
    console.log(`${num} X ${i} = ${num * i}`)
}
