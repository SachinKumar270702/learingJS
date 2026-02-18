// OOP Exercises

// Exercise 1: Basic Class Creation
// Create a class called 'Book'.
// It should have a constructor that takes 'title' and 'author'.
// It should have a method 'read' that logs "Reading [title] by [author]."

// Write your class here:
class Book {
    constructor(title, author) {
        this.title = title
        this.author = author
    }
    read() {
        console.log(`Reading ${this.title} by ${this.author}`)
    }
}

let book = new Book("bhagat", "vishesh")

book.read()

// Exercise 2: Inheritance
// Create a class called 'EBook' that extends 'Book'.
// The constructor should take 'title', 'author', and 'fileSize'.
// Don't forget to call super().
// Add a method 'download' that logs "Downloading [title] (Size: [fileSize]MB)..."

// Write your class here:
class EBook extends Book {
    constructor(title, author, filesize) {
        super(title, author)
        this.filesize = filesize
    }
    download() {
        console.log(`Downloading ${this.title} (Size: ${this.filesize} MB)... by ${this.author}`)
    }
}

const eBook = new EBook("dsa", "me", "78")
eBook.download()


// Exercise 3: Encapsulation (Private Fields)
// Create a class called 'SecureVault'.
// It should have a private field '#secretCode'.
// The constructor should set the initial secret code.
// Add a method 'unlock(code)' that returns "Unlocked!" if the code matches, and "Access Denied" otherwise.
// You should NOT be able to access #secretCode directly.

// Write your class here:
class SecureVault {
    #secretVault
    constructor(code) {
        this.#secretVault = code;
    }
    unlock(code) {
        if (code === this.#secretVault) {
            console.log("Unlocked!")
        } else {
            console.log("Access Denied")
        }
    }
}

const Gvault = new SecureVault(90899090)
console.log(Gvault.unlock(90899090));



// Exercise 4: Polymorphism
// Create a class called 'ComicBook' that extends 'Book'.
// Override the 'read' method to log "Reading comic [title] with colorful pictures!"

// Write your class here:
class ComicBook extends Book {
    read() {
        console.log(`Reading comic ${this.title} with colorful pictures!`);
    }
}


// --- Test your code ---

// Uncomment these lines to test your classes when you are ready!

// const myBook = new Book("The Hobbit", "J.R.R. Tolkien");
// myBook.read();

// const myEBook = new EBook("JavaScript Info", "Ilya Kantor", 15);
// myEBook.read(); // Should behave like a Book
// myEBook.download();

// const vault = new SecureVault(1234);
// console.log(vault.unlock(1234)); // Unlocked!
// console.log(vault.unlock(9999)); // Access Denied
// // console.log(vault.#secretCode); // This should throw an error if uncommented

// const myComic = new ComicBook("Spider-Man", "Stan Lee");
// Exercise 5: Static Methods
// Create a class called 'MathHelper'.
// It should have a static method 'add(a, b)' that returns the sum of a and b.
// It should also have a static method 'subtract(a, b)' that returns the difference.
// You should be able to call these methods without creating an instance of the class.

// Write your class here:
class MathHelper {
    static add(a, b) {
        return a + b
    }
    static subtract(a, b) {
        if (b > a) {
            return b - a;
        } else {
            return a - b;
        }
    }
}
console.log(MathHelper.add(3, 9));
console.log(MathHelper.subtract(18, 9));




// Exercise 6: Getters and Setters
// Create a class called 'User'.
// It should have a private field '#email'.
// The constructor should take 'email' and set it.
// Add a getter 'get email()' that returns the email.
// Add a setter 'set email(newEmail)' that updates the email ONLY if it contains an '@'.
// If the email is invalid, log "Invalid email!".

// Write your class here:
class User {
    #email;

    constructor(email) {
        this.email = email;
    }

    get email() {
        return this.#email;
    }

    set email(newEmail) {
        if (newEmail.includes('@')) {
            this.#email = newEmail;
        } else {
            console.log("Invalid email!");
        }
    }
}


// --- Test your code ---

// Uncomment these lines to test your classes when you are ready!

// console.log(MathHelper.add(5, 3)); // Should print 8
// console.log(MathHelper.subtract(10, 4)); // Should print 6

const user = new User("test@example.com");
console.log(user.email); // Should print test@example.com
user.email = "new@domain.com";
console.log(user.email); // Should print new@domain.com
user.email = "invalid-email"; // Should print "Invalid email!"
console.log(user.email); // Should still be new@domain.com

// Exercise 7: Abstract Class Simulation
// Create a class called 'Shape'.
// Its constructor should throw an error if 'new Shape()' is called directly (check new.target).
// It should have a method 'area()' that throws an error "Method 'area()' must be implemented."
// Create a class 'Rectangle' that extends 'Shape', takes width and height, and implements 'area()'.
// Create a class 'Circle' that extends 'Shape', takes radius, and implements 'area()'.

// Write your class here:
class Shape {
    constructor() {
        if (new.target === Shape) {
            throw new Error("Cannot instantiate abstract class Shape directly.");
        }
    }

    area() {
        throw new Error("Method 'area()' must be implemented.");
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }

    area() {
        return this.width * this.height;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius ** 2;
    }
}

// Exercise 8: Composition
// Create a class 'Engine' with a method 'start()' that logs "Engine started."
// Create a class 'Car'.
// The 'Car' constructor should accept an instance of 'Engine'.
// The 'Car' should have a method 'drive()' that calls the engine's start method first, then logs "Car is driving."

// Write your class here:
class Engine {
    start() {
        console.log("Engine started.");
    }
}

class Car {
    constructor(engine) {
        this.engine = engine;
    }

    drive() {
        this.engine.start();
        console.log("Car is driving.");
    }
}



// Exercise 9: Static Properties
// Create a class 'GameConfig'.
// It should have a static property 'MAX_PLAYERS' set to 10.
// Add a static method 'updateMaxPlayers(newMax)' that updates 'MAX_PLAYERS'.
// Log 'GameConfig.MAX_PLAYERS' before and after calling the update method.

// Write your class here:
class GameConfig {
    static MAX_PLAYERS = 10;

    static updateMaxPlayers(newMax) {
        this.MAX_PLAYERS = newMax;
    }
}

// --- Test your code ---

try {
    const shape = new Shape(); // Should throw error
} catch (e) {
    console.log(e.message);
}

const rect = new Rectangle(10, 20);
console.log(rect.area()); // 200

const circle = new Circle(5);
console.log(circle.area()); // ~78.54

const myEngine = new Engine();
const myCar = new Car(myEngine);
myCar.drive();

console.log(GameConfig.MAX_PLAYERS); // 10
GameConfig.updateMaxPlayers(20);
console.log(GameConfig.MAX_PLAYERS); // 20

// Exercise 10: Encapsulation & Logic (BankAccount)
// Create a class 'BankAccount'.
// It should have a private field '#balance' initialized to 0.
// Add a getter 'balance' that returns the current balance.
// Add a setter 'balance' that updates the balance ONLY if the new value is non-negative.
// Add methods 'deposit(amount)' and 'withdraw(amount)' that modify the balance safely.

// Write your class here:
class BankAccount {
    #balance = 0;

    get balance() {
        return this.#balance;
    }

    set balance(newBalance) {
        if (newBalance >= 0) {
            this.#balance = newBalance;
        } else {
            console.log("Balance cannot be negative!");
        }
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount; // Using setter to enforce non-negative constraint if needed, though arithmetic here is safe
            console.log(`Deposited: ${amount}. New Balance: ${this.balance}`);
        } else {
            console.log("Deposit amount must be positive.");
        }
    }

    withdraw(amount) {
        if (amount > 0) {
            if (this.balance >= amount) {
                this.balance -= amount; // Using setter
                console.log(`Withdrew: ${amount}. New Balance: ${this.balance}`);
            } else {
                console.log("Insufficient funds.");
            }
        } else {
            console.log("Withdrawal amount must be positive.");
        }
    }

}

const myAccount = new BankAccount();
myAccount.deposit(100); // Deposited: 100. New Balance: 100
myAccount.withdraw(50); // Withdrew: 50. New Balance: 50
myAccount.withdraw(100); // Insufficient funds.
myAccount.balance = -500; // Balance cannot be negative!
console.log(myAccount.balance); // 50
