// JavaScript Mixed Practice: Arrays & Functions (Real-World Scenarios)
// Open this file in your code editor and complete the exercises.
// To verify your answers, uncomment the console.log statements and run the file using 'node arrays-and-functions.js'.

// DATASET: A list of students
const students = [
    { id: 1, name: "Alice", age: 20, grade: 85 },
    { id: 2, name: "Bob", age: 22, grade: 90 },
    { id: 3, name: "Charlie", age: 21, grade: 78 },
    { id: 4, name: "Diana", age: 23, grade: 95 },
    { id: 5, name: "Evan", age: 20, grade: 64 }
];

// Exercise 1: Filter by Grade
// Write a function 'getTopStudents' that takes the 'students' array and a 'threshold' number.
// It should return a new array of students whose grade is greater than or equal to the threshold.

function getTopStudents(studentsArray, threshold) {
    // Your code here:
    return studentsArray.filter((students) => students.grade >= threshold)

}
console.log(getTopStudents(students, 90))

// Uncomment to check:
// console.log(getTopStudents(students, 90)); // Expected: [{ id: 2, name: "Bob"... }, { id: 4, name: "Diana"... }]


// Exercise 2: Map to Names
// Write a function 'getStudentNames' that takes the 'students' array.
// It should return a new array containing ONLY the names of the students.

function getStudentNames(studentsArray) {
    // Your code here:
    return studentsArray.map((students) => students.name)

}

// Uncomment to check:
console.log(getStudentNames(students)); // Expected: ["Alice", "Bob", "Charlie", "Diana", "Evan"]


// Exercise 3: Find by ID
// Write a function 'findStudentById' that takes the 'students' array and an 'id'.
// It should return the student object with the matching ID.

function findStudentById(studentsArray, id) {
    // Your code here:
    return studentsArray.find((students) => students.id === id)

}

// Uncomment to check:
// console.log(findStudentById(students, 3)); // Expected: { id: 3, name: "Charlie", age: 21, grade: 78 }


// Exercise 4: Update Grades (Immutability)
// Write a function 'addBonusSafe' that takes the 'students' array and a 'bonus' number.
// It should return a NEW array where every student has the bonus added to their grade.
// IMPORTANT: The original 'students' array should NOT be modified.

function addBonusSafe(studentsArray, bonus) {
    // Your code here:
    return studentsArray.map((student) => student.grade + bonus)
}

// Uncomment to check:
const withBonus = addBonusSafe(students, 5);
console.log(withBonus); // Expected: Grades should be 5 points higher
console.log(students);  // Expected: ORIGINAL grades (should remain unchanged)


// Exercise 5: Calculate Average (Reduce / Loop)
// Write a function 'calculateAverageGrade' that takes the 'students' array.
// It should return the average grade of all students.

function calculateAverageGrade(studentsArray) {
    // Your code here:
    let sum = 0;
    for (let i = 0; i < studentsArray.length; i++) {
        sum += studentsArray[i].grade
    }
    return sum / studentsArray.length
}

// Uncomment to check:
console.log(calculateAverageGrade(students)); // Expected: 82.4
