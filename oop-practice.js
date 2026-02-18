// Object-Oriented Programming (OOP) in JavaScript

// 1. Classes and Instances
// A Class is a blueprint for creating objects (instances).
class Animal {
    // 2. Constructor
    // The constructor is a special method for creating and initializing an object created with a class.
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }

    // 3. Methods
    // Functions defined inside a class are called methods.
    speak() {
        console.log(`${this.name} makes a noise.`);
    }

    describe() {
        console.log(`${this.name} is a ${this.species}.`);
    }
}

// Creating an instance of the Animal class
const dog = new Animal("Buddy", "Dog");
dog.describe(); // Output: Buddy is a Dog.
dog.speak();    // Output: Buddy makes a noise.


// 4. Inheritance
// Inheritance allows a class to inherit properties and methods from another class.
class Dog extends Animal {
    constructor(name, breed) {
        // Call the parent class constructor with super()
        super(name, "Dog");
        this.breed = breed;
    }

    // Overriding a method (Polymorphism)
    speak() {
        console.log(`${this.name} barks!`);
    }

    fetch() {
        console.log(`${this.name} fetches the ball.`);
    }
}

const myDog = new Dog("Rex", "German Shepherd");
myDog.describe(); // Output: Rex is a Dog. (Inherited from Animal)
myDog.speak();    // Output: Rex barks! (Overridden method)
myDog.fetch();    // Output: Rex fetches the ball. (Specific to Dog)


// 5. Encapsulation (Private Fields)
// Private fields start with # and can only be accessed inside the class.
class BankAccount {
    #balance; // Private field

    constructor(owner, initialBalance) {
        this.owner = owner;
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Deposited ${amount}. New balance: ${this.#balance}`);
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount("Alice", 1000);
account.deposit(500); // Output: Deposited 500. New balance: 1500
// console.log(account.#balance); // Error: Private field '#balance' must be declared in an enclosing class


// 6. Polymorphism
// Polymorphism allows objects of different classes to be treated as objects of a common superclass.
// In JS, it's often dynamic (duck typing) or through inheritance overriding.

class Cat extends Animal {
    constructor(name) {
        super(name, "Cat");
    }

    speak() {
        console.log(`${this.name} meows.`);
    }
}

const animals = [new Dog("Rex", "Shepherd"), new Cat("Whiskers"), new Animal("Generic", "Unknown")];

animals.forEach(animal => {
    animal.speak();
});
// Output:
// Rex barks!
// Whiskers meows.
// Generic makes a noise.
