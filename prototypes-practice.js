// ==========================================
// JavaScript Prototypes & Inheritance Practice
// ==========================================

// Exercise 1: Constructor Functions
// 1. Create a constructor function called 'Animal' that takes a 'name' argument.
// 2. Set 'this.name' to the passed name.
// 3. Create an instance called 'lion' with name "Simba".

function Animal(name) {
    // Your code here
    this.name = name;

}

const lion = new Animal("Simba");
console.log(lion.name); // Expected: "Simba"


// Exercise 2: Adding Methods to Prototype
// 1. Add a method 'sayName' to Animal.prototype.
// 2. It should log "My name is [name]".

// Your code here
Animal.prototype.sayName = function () {
    console.log("my name is ", this.name);
}

lion.sayName(); // Expected: "My name is Simba"


// Exercise 3: Prototypal Inheritance (The "Old" Way)
// 1. Create a constructor 'Dog' that takes 'name' and 'breed'.
// 2. Call the parent constructor 'Animal' using '.call' inside Dog to set the name.
// 3. Set Dog.prototype to be an object created from Animal.prototype.
// 4. Reset the constructor property of Dog.prototype to Dog.

function Dog(name, breed) {
    // Call parent constructor
    // Your code here
    Animal.call(this, name);

    this.breed = breed;
}

// Inherit from Animal
// Your code here
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

const myDog = new Dog("Buddy", "Golden Retriever");
myDog.sayName(); // Expected: "My name is Buddy" (Inherited from Animal)
console.log(myDog.breed); // Expected: "Golden Retriever"


// Exercise 4: Method Overriding
// 1. Add a 'bark' method to Dog.prototype that logs "Woof!".
// 2. Override 'sayName' on Dog.prototype to log "Woof! My name is [name]!".

// Your code here
Dog.prototype.bark = function () {
    console.log("Woof!")
}

Dog.prototype.sayName = function () {
    console.log(`Woof! My name is ${this.name}!`)
}
myDog.bark(); // Expected: "Woof!"
myDog.sayName(); // Expected: "Woof! My name is Buddy!"


// Exercise 5: Analyzing the Prototype Chain
// Uncomment the lines below and explain the output (True/False)

console.log(myDog instanceof Dog);       // ?
console.log(myDog instanceof Animal);    // ?
console.log(myDog instanceof Object);    // ?
console.log(myDog.__proto__ === Dog.prototype); // ?
console.log(Dog.prototype.__proto__ === Animal.prototype); // ?


// Exercise 6: Object.create vs new
// 1. Create a simple object 'protoObj' with a method 'greet' that returns "Hello".
// 2. Create a new object 'myObj' using Object.create(protoObj).
// 3. Verify that myObj inherits from protoObj.

const protoObj = {
    greet: function () {
        return "Hello";
    }
};

const myObj = Object.create(protoObj);
console.log(myObj.greet()); // Expected: "Hello"
console.log(Object.getPrototypeOf(myObj) === protoObj); // Expected: true

// ==========================================
// Advanced Prototype Concepts
// ==========================================

// Exercise 7: Prototypal Inheritance with Classes
// 1. Re-implement the Animal and Dog inheritance using ES6 'class' syntax.
// 2. The 'Dog' class should extend 'Animal'.
// 3. Override the 'speak' method (similar to sayName/bark logic).

// Your code here
class AnimalES6 {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(`${this.name} makes a noise.`);
    }
}

class DogES6 extends AnimalES6 {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    speak() {
        console.log(`${this.name} barks.`);
    }
}

const es6Dog = new DogES6("Rex", "German Shepherd");
es6Dog.speak(); // Expected: "Rex barks."


// Exercise 8: Prototype Mutation (DANGER ZONE)
// 1. Use Object.setPrototypeOf to change the prototype of 'myObj' (from Ex 6) to a new object.
// 2. The new prototype should have a method 'farewell' returning "Goodbye".
// 3. Verify 'greet' is no longer accessible (unless the new proto inherits it).

const newProto = {
    farewell: function () {
        return "Goodbye";
    }
};

// Your code here
Object.setPrototypeOf(myObj, newProto);

console.log(myObj.farewell()); // Expected: "Goodbye"
try {
    console.log(myObj.greet());    // Expected: Error
} catch (e) {
    console.log("Error: myObj.greet is not a function (prototype chain broken)");
}


// Exercise 9: Extending Built-in Prototypes (Monkey Patching)
// 1. Add a method 'last' to Array.prototype that returns the last element of the array.
// 2. Use it on an array [1, 2, 3].

// Your code here
Array.prototype.last = function () {
    return this[this.length - 1];
};

console.log([1, 2, 3].last()); // Expected: 3

// NOTE: Modifying built-in prototypes is generally discouraged!
