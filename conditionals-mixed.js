// MIXED: Operations + Logical Operators + Conditional Statements
// BROKEN CODE TO FIX!

// ===== PROBLEM 1: Simple if with Operator Bug =====
let x = 10;
let y = 5;

if (x === y) {
  console.log("x equals y");
} else {
  console.log("x does not equal y");
}


// ===== PROBLEM 2: if/else with Missing Operator =====
let price = 100;
let budget = 50;

if (price < budget) {
  console.log("Can afford");
} else if (price > budget) {
  console.log("Too expensive");
} else {
  console.log("Exact match");
}


// ===== PROBLEM 3: Nested if with Logic Error =====
let temperature = 25;
let isRaining = true;
let hasUmbrella = false;

if (temperature > 20) {
  console.log("Warm day");
  if (isRaining || !hasUmbrella) {
    console.log("Bring umbrella and light clothes");
  }
}


// ===== PROBLEM 4: if/else if/else with String Concatenation Bug =====
let score = 85;
let studentName = "Ali";

if (score >= 90) {
  console.log(studentName +" got A");
} else if (score >= 80) {
  console.log(studentName + " got B");
} else if (score >= 70) {
  console.log(studentName + " got C");
} else {
  console.log(studentName + " failed");
}


// ===== PROBLEM 5: Multiple Conditions with Wrong Logic =====
let age = 25;
let hasLicense = true;
let insuranceValid = false;

if (age >= 18 && hasLicense || insuranceValid) {
  console.log("Can drive");
} else {
  console.log("Cannot drive");
}


// ===== PROBLEM 6: if with Arithmetic Error =====
let num1 = 20;
let num2 = 10;
let sum = num1 + num2;

if (sum === 30) {
  console.log("Sum is correct");
} else {
  console.log("Sum is wrong");
}


// ===== PROBLEM 7: if/else with NOT Operator Missing =====
let isVIP = false;

if (!isVIP) {
  console.log("Standard pricing");
} else {
  console.log("VIP discount applied");
}


// ===== PROBLEM 8: else if Chain with Comparison Bug =====
let userType = "admin";

if (userType === "admin") {
  console.log("Full access");
} else if (userType === "user") {
  console.log("Limited access");
} else if (userType === "guest") {
  console.log("View only");
} else {
  console.log("Access denied");
}


// ===== PROBLEM 9: Complex Nested with Multiple Bugs =====
let status = "pending";
let paymentDone = true;
let documentsReady = false;

if (status === "pending") {
  if (paymentDone && documentsReady) {
    console.log("Application approved");
  } else if (paymentDone && !documentsReady) {
    console.log("Waiting for documents");
  } else if (!paymentDone && documentsReady) {
    console.log("Payment required");
  }
} else if (status === "approved") {
  console.log("Already approved");
} else {
  console.log("Application closed");
}


// ===== PROBLEM 10: if with Arithmetic AND Logic Bug =====
let basePrice = 100;
let quantity = 3;
let totalPrice = basePrice * quantity;
let discount = 10;
let finalPrice = totalPrice - discount;

if (quantity > 5 && finalPrice > 150) {
  console.log("Bulk discount applied");
} else if (finalPrice > 200 || quantity > 2) {
  console.log("Normal discount applied");
} else {
  console.log("No discount");
}


// ===== PROBLEM 11: String Operation with if Bug =====
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
let greeting = "Hello " + fullName;

if (greeting === "Hello John Doe") {
  console.log(greeting);
} else {
  console.log("Name mismatch");
}


// ===== PROBLEM 12: Multiple AND/OR with Parentheses Bug =====
let isStudent = true;
let hasDiscount = false;
let belowBudget = true;

if (isStudent || hasDiscount && belowBudget) {
  console.log("Can purchase");
} else {
  console.log("Cannot purchase");
}


// ===== PROBLEM 13: if with Division and Comparison Bug =====
let totalAmount = 100;
let peopleCount = 4;
let sharePerPerson = totalAmount / peopleCount;

if (sharePerPerson > 20 && sharePerPerson < 30) {
  console.log("Fair share");
} else {
  console.log("Unequal distribution");
}


// ===== PROBLEM 14: Complex Real-world Scenario =====
let userAge = 22;
let accountStatus = "active";
let creditScore = 750;
let hasLoan = false;

if (userAge >= 18 && accountStatus === "active") {
  if (creditScore > 700 && !hasLoan) {
    console.log("Loan approved");
  } else if (creditScore > 600 && hasLoan) {
    console.log("Need to pay existing loan first");
  } else {
    console.log("Low credit score");
  }
} else if (userAge < 18) {
  console.log("Must be 18 or older");
} else {
  console.log("Account inactive");
}


// ===== TESTS - Check your fixes =====
console.log("\n=== TESTS ===");
console.log("Test 1 (x = y):", x, y); // Check values
console.log("Test 2 (Price comparison)");
console.log("Test 3 (Weather logic)");
console.log("Test 4 (Grade assignment)");
console.log("Test 5 (Can drive)");
console.log("Test 6 (Sum check)");
console.log("Test 7 (VIP check)");
console.log("Test 8 (User type)");
console.log("Test 9 (Status check)");
console.log("Test 10 (Discount logic)");
console.log("Test 11 (Greeting)");
console.log("Test 12 (Student discount)");
console.log("Test 13 (Fair share)");
console.log("Test 14 (Loan approval)");
