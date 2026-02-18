// JavaScript Advanced Array Practice
// Open this file in your code editor and complete the exercises.
// To verify your answers, uncomment the console.log statements and run the file using 'node advanced-arrays-practice.js'.

const products = [
    { id: 101, name: "Laptop", price: 1000, inStock: true },
    { id: 102, name: "Phone", price: 500, inStock: false },
    { id: 103, name: "Tablet", price: 300, inStock: true },
    { id: 104, name: "Monitor", price: 200, inStock: true },
    { id: 105, name: "Mouse", price: 25, inStock: false }
];

// Exercise 1: Chaining Methods (Filter + Map)
// Write a function 'getAvailableProductNames' that:
// 1. Filters the products to include only those that are 'inStock'.
// 2. Maps the filtered products to get an array of just their names.
// Returns: ['Laptop', 'Tablet', 'Monitor']

function getAvailableProductNames(productsArray) {
    // Your code here:
    return productsArray.filter((product) => product.inStock).map((product) => product.name)
}

// Uncomment to check:
console.log(getAvailableProductNames(products));


// Exercise 2: Some and Every
// Write a function 'checkStockStatus' that returns an object with two booleans:
// - 'hasAffordableItems': true if ANY product costs less than 50. (Use .some())
// - 'allItemsInStock': true if ALL products are in stock. (Use .every())

function checkStockStatus(productsArray) {
    // Your code here:
    let hasAffordableItems = (product) => product < 50
    let allItemsInStock = (product) => product.inStock
    return { hasAffordableItems: productsArray.some(hasAffordableItems), allItemsInStock: productsArray.every(allItemsInStock) }

}

// Uncomment to check:
console.log(checkStockStatus(products));
// Expected: { hasAffordableItems: true, allItemsInStock: false }


// Exercise 3: Sorting (Immutable)
// Write a function 'sortByPrice' that sorts the products by price (lowest to highest).
// IMPORTANT: The .sort() method changes the ORIGINAL array in place. 
// Make sure to create a COPY of the array first (using [...arr] or .slice()) so the original 'products' array remains unchanged.

function sortByPrice(productsArray) {
    // Your code here:
    return productsArray.slice().sort((a, b) => a.price - b.price)
}

// Uncomment to check:
const sorted = sortByPrice(products);
console.log("Sorted:", sorted.map(p => p.price)); // Expected: [25, 200, 300, 500, 1000]
console.log("Original:", products.map(p => p.price)); // Expected: [1000, 500, 300, 200, 25] (order should NOT change)


// Exercise 4: Complex Reducer (Array to Lookup Map)
// In real apps, we often need to find items by ID quickly. Searching an array is slow loop every time.
// Write a function 'createProductMap' that uses .reduce() to return an object where:
// - Keys are the product IDs
// - Values are the whole product objects

function createProductMap(productsArray) {
    // Your code here:
    return productsArray.reduce((acc, product) => {
        acc[product.id] = product
        return acc
    }, {})

}

// Uncomment to check:
const productMap = createProductMap(products);
console.log(productMap[103]);
// Expected: { id: 103, name: "Tablet", price: 300, inStock: true }
// (Accessing directly by ID without looping!)


// Exercise 5: Immutable Update (Correct Way)
// Write a function 'applyHolidayDiscount' that applies a 10% discount to all products.
// It should return a NEW array of objects.
// IMPORTANT: Ensure that you are copying the OBJECTS as well, so you don't modify the price in the original array.
// Hint: .map() returns a new array, but if you return the SAME object, it's still a reference. Return a new object: { ...product, price: ... }

function applyHolidayDiscount(productsArray) {
    // Your code here:  
    return productsArray.map((product) => ({ ...product, price: product.price * 0.9 }))
}

// Uncomment to check:
const discounted = applyHolidayDiscount(products);
console.log("Discounted Laptop:", discounted[0].price); // Expected: 900
console.log("Original Laptop:", products[0].price);     // Expected: 1000
