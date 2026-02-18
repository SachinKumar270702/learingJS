// Learn Logical Operators - BROKEN CODE TO FIX!

// ===== PROBLEM 1: AND Operator (&&) =====
// Both conditions must be TRUE - FIX THE BUG
let age = 25;
let hasLicense = true;

let canDrive = age >= 18 && hasLicense;  // BUG: | should be &&
console.log("Can drive:", canDrive); // Should be true


// ===== PROBLEM 2: OR Operator (||) =====
// At least ONE condition must be TRUE - FIX THE BUG
let hasDiscount = false;
let isVIP = true;

let getSpecialPrice = hasDiscount || isVIP;  // BUG: & should be ||
console.log("Get special price:", getSpecialPrice); // Should be true


// ===== PROBLEM 3: NOT Operator (!) =====
// Reverses the boolean value - FIX THE BUG
let isRaining = true;

let canGoOutside = !isRaining;  // BUG: Missing ! operator
console.log("Can go outside:", canGoOutside); // Should be false


// ===== PROBLEM 4: Complex AND with Wrong Operator =====
let score = 85;
let attendance = 90;
let submitted = true;

let passExam = score > 50 && attendance > 75 && submitted;  // BUG: | should be &&
console.log("Pass exam:", passExam); // Should be true


// ===== PROBLEM 5: Complex OR with Wrong Operator =====
let hasCoupon = false;
let isMember = false;
let isNewUser = true;

let getDiscount = hasCoupon || isMember || isNewUser;  // BUG: & should be ||
console.log("Get discount:", getDiscount); // Should be true


// ===== PROBLEM 6: Mix AND & OR with Missing Parentheses =====
let temperature = 25;
let isWeekend = true;
let hasWork = false;

let goToBeach = (temperature > 20 && isWeekend) || !hasWork;  // BUG: needs parentheses
console.log("Go to beach:", goToBeach); // Should be true


// ===== PROBLEM 7: Wrong Logic with NOT =====
let isAdmin = false;
let canDelete = !isAdmin;  // BUG: Should check if NOT admin OR should be negated
console.log("Can delete:", canDelete); // Should be true if we want non-admin


// ===== PROBLEM 8: Double Negation Bug =====
let hasPermission = true;

let finalAccess = !hasPermission;  // BUG: Should be ! not !!
console.log("Final access:", finalAccess); // Should be false


// ===== PROBLEM 9: Wrong Comparison Operator =====
let userAge = 18;
let isAdult = userAge === 18;  // BUG: = should be ===
console.log("Is adult:", isAdult); // Should work correctly


// ===== PROBLEM 10: Multiple Operator Mistakes =====
let isStudent = true;
let hasScholarship = false;
let needsFinAid = true;

let getAid = isStudent || hasScholarship && needsFinAid;  // BUG: | and & should be && or ||
console.log("Get aid:", getAid); // Should be true


// ===== BONUS: Complex Logic Error =====
let userType = "guest";
let isLoggedIn = false;
let isPaid = true;

// Should allow access if: (logged in OR paid) AND (not guest)
let allowAccess = (isLoggedIn || isPaid) && userType !== "guest";  // BUG: | should be &&
console.log("Allow access:", allowAccess); // Should be true


// ===== TESTS - Run and see which are wrong =====
console.log("\n=== RUN TESTS ===");
console.log("Test 1 - Drive:", canDrive); // Should be true
console.log("Test 2 - Discount:", getSpecialPrice); // Should be true
console.log("Test 3 - Go outside:", canGoOutside); // Should be false
console.log("Test 4 - Pass exam:", passExam); // Should be true
console.log("Test 5 - Get discount:", getDiscount); // Should be true
console.log("Test 6 - Beach:", goToBeach); // Should be true
