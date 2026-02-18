// JavaScript Array Practice Exercises
// Open this file in your code editor and complete the exercises.
// To verify your answers, uncomment the console.log statements and run the file using 'node arrays-practice.js'.

// Exercise 1: Basic Array Creation & Access
// Create an array named 'favoriteFoods' with at least 3 items.
// Log the second item in the array to the console.

// Your code here:
let favoriteFoods = ["banana", "vegetable", "apple"]
console.log(favoriteFoods[1])

// Uncomment the line below to check your work:
// console.log(favoriteFoods[1]); // Expected output: (your second food)


// Exercise 2: Modifying Arrays (push/pop)
// Create an array named 'numbers' with [1, 2, 3].
// Add the number 4 to the end.
// Remove the last number.
// Log the final array.

// Your code here:
let numbers = [1, 2, 3]
numbers.pop()
console.log(numbers)
numbers.push(4)
console.log(numbers);



// Uncomment the line below to check your work:
// console.log(numbers); // Expected: [1, 2, 3]


// Exercise 3: Modifying Arrays (shift/unshift)
// Create an array named 'colors' with ['red', 'blue'].
// Add 'green' to the beginning.
// Remove the first color.
// Log the final array.

// Your code here:
let color = ["red", "Blue"]
color.unshift("Green", "Yellow");
console.log(color)
color.shift()
color.shift()
console.log(color);

// Uncomment the line below to check your work:
// console.log(colors); // Expected: ['red', 'blue']




// Exercise 4: Looping through Arrays
// Create an array named 'fruits' with ['apple', 'banana', 'cherry'].
// Use a 'for' loop to log each fruit to the console.

// Your code here:

let fruits = ["Apple", "Banana", "Cherry"]
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i])
}


// Exercise 5: Array Methods (forEach)
// Use the .forEach() method to log each fruit from the 'fruits' array you created above.

// Your code here:

fruits.forEach((fruit, i) => {
    console.log(fruit, " is at index :", i)
})


// Exercise 6: Array Methods (map)
// Create an array named 'values' with [1, 2, 3, 4].
// Use .map() to create a new array 'doubledValues' where each number is multiplied by 2.
// Log 'doubledValues'.

// Your code here:
let values = [1, 2, 3, 4]
let doubledValues = values.map((value) => value * 2);
console.log(doubledValues)


// Uncomment the line below to check your work:
// console.log(doubledValues); // Expected: [2, 4, 6, 8]




// Exercise 7: Array Methods (filter)
// Create an array named 'ages' with [10, 25, 30, 15, 40].
// Use .filter() to create a new array 'adults' containing only numbers greater than or equal to 18.
// Log 'adults'.

// Your code here:
let ages = [10, 25, 30, 15, 40]

let adults = ages.filter((age) => age > 18)
console.log(adults)

// Uncomment the line below to check your work:
// console.log(adults); // Expected: [25, 30, 40]


// Exercise 8: Array Methods (find)
// Use .find() on the 'ages' array to find the first age that is less than 20.
// Log the result.

// Your code here:
let Ages = [16, 28, 89, 10, 56, 80, 45, 12, 21]
let res = Ages.find((age) => age > 30)
console.log(res)

// Uncomment the line below to check your work:
// console.log(firstChild); // Expected: 10


// Exercise 9: Array Methods (reduce)
// Use .reduce() on the 'values' array [1, 2, 3, 4] to calculate the sum of all numbers.
// Log the sum.

// Your code here:
let Values = [1, 2, 3, 4]
let initialVal = 0
let sum = Values.reduce(
    (acc, currVal) => acc + currVal, initialVal,
)
console.log(sum)


// Uncomment the line below to check your work:
// console.log(sum); // Expected: 10


// Exercise 10: Array Methods (slice & splice)
// Create an array named 'letters' with ['a', 'b', 'c', 'd', 'e'].
// Use .slice() to create a new array 'middle' containing ['b', 'c', 'd'].
// Use .splice() on the original 'letters' array to remove 'c' and replace it with 'z'.
// Log both 'middle' and the modified 'letters'.

// Your code here:
let letters = ['a', 'b', 'c', 'd', 'e']
let middle = letters.slice(1, 4)
console.log(middle)
let letter = middle.splice(0, 2, 'z', 'y')
console.log(middle)
console.log(letter)
console.log(letters)

letters.splice(2, 1, 'z')
console.log(letters)
// Uncomment the lines below to check your work:
// console.log(middle); // Expected: ['b', 'c', 'd']
// console.log(letters); // Expected: ['a', 'b', 'z', 'd', 'e']
