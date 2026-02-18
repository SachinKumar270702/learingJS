// DOM Manipulation Practice Exercises
// Complete each exercise by writing the code below the comment

// ============================================
// PART 1: SELECTING ELEMENTS
// ============================================

// Exercise 1: Select the element with id "main-heading" and log it to console
// Your code here:
const mainHeading = document.getElementById("main-heading")
console.log(mainHeading)


// Exercise 2: Select all elements with class "item" and log the count
// Your code here:
const numberOfEle = document.getElementsByClassName("item")
console.log(numberOfEle)

// Exercise 3: Select the first paragraph element and log its text content
// Your code here:
const para = document.getElementById("description")
console.log(para.innerText)



// Exercise 4: Select all buttons on the page using querySelectorAll
// Your code here:
const buttons = document.querySelectorAll("Button")
console.log(buttons)

// ============================================
// PART 2: MODIFYING CONTENT
// ============================================

// Exercise 5: Change the text of element with id "output" to "Hello DOM!"
// Your code here:
const ele = document.getElementById("output")
ele.innerText = "Hello Dom!"


// Exercise 6: Change the innerHTML of element with id "container" to include a new <p> tag
// Your code here:
const container = document.getElementById("container")

// container.innerHTML = "<p> HELLOOOO </p>"



// Exercise 7: Get the text content of element with id "description" and store it in a variable
// Your code here:

const elem = document.getElementById("description").innerText
console.log(elem)



// ============================================
// PART 3: MODIFYING STYLES
// ============================================

// Exercise 8: Change the color of element with id "main-heading" to blue
// Your code here:
mainHeading.style.color = "blue"


// Exercise 9: Change the background color of element with class "box" to lightgray
// Your code here:

const box = document.querySelector(".box")
box.style.backgroundColor = "lightgray"


// Exercise 10: Set the font size of all paragraphs to 18px
// Your code here:
const allPara = document.querySelectorAll("p")

allPara.forEach(par => {
    par.style.fontSize = "18px"
})


// Exercise 11: Add a border (2px solid red) to element with id "special"
// Your code here:
const b = document.getElementById("special")
b.style.border = "2px solid red"


// ============================================
// PART 4: WORKING WITH CLASSES
// ============================================

// Exercise 12: Add class "highlight" to element with id "text1"
// Your code here:
const cd = document.getElementById("text1")
cd.classList.add("highlight")


// Exercise 13: Remove class "hidden" from element with id "text2"
// Your code here:
const cs = document.getElementById("text2")
cs.classList.remove("hidden")

// Exercise 14: Toggle class "active" on element with id "menu"
// Your code here:
const menuEle = document.getElementById("menu")
menuEle.classList.toggle("active")



// Exercise 15: Check if element with id "text1" has class "highlight" and log the result
// Your code here:
const eleme = document.getElementById("text1")
console.log(eleme.classList.contains("highlight"))

// ============================================
// PART 5: CREATING AND ADDING ELEMENTS
// ============================================

// Exercise 16: Create a new paragraph element with text "New paragraph"
// Your code here:
let newPara = document.createElement('p')
newPara.textContent = "New paragraph"

// Exercise 17: Append the new paragraph to element with id "content"
// Your code here:
const parELe = document.getElementById("content")
parELe.appendChild(newPara)



// Exercise 18: Create a new list item with text "Item 4" and append it to the ul with id "list"
// Your code here:
const newList = document.createElement('li')
newList.textContent = "Item 4"

const listEle = document.getElementById("list")
listEle.appendChild(newList)


// Exercise 19: Create a button with text "Click me" and add it before element with id "footer"
// Your code here:
const newButton = document.createElement('button')
newButton.textContent = "Click Me"

const footerEle = document.getElementById("footer")
footerEle.before(newButton)

// ============================================
// PART 6: REMOVING ELEMENTS
// ============================================

// Exercise 20: Remove the element with id "remove-me"
// Your code here:
const removedELe = document.getElementById("remove-me")
removedELe.remove()

// Exercise 21: Remove the last child of element with id "parent"
// Your code here:
const parentEle = document.getElementById("parent-container")
parentEle.lastElementChild.remove()


// ============================================
// PART 7: EVENT LISTENERS
// ============================================

// Exercise 22: Add a click event listener to button with id "btn1" that logs "Button clicked!"
// Your code here:
// const btn = document.getElementById("btn1")

// btn.addEventListener("click", () => {
//     console.log("Button clicked")
// })



// Exercise 23: Add a mouseover event to element with id "hover-box" that changes its background to yellow
// Your code here:
const hoverEle = document.getElementById("hover-box");

// Triggered when mouse enters
hoverEle.addEventListener("mouseover", () => {
    hoverEle.style.backgroundColor = "yellow"
});


// Exercise 24: Add a mouseout event to element with id "hover-box" that changes its background back to white
// Your code here:
hoverEle.addEventListener("mouseout", () => {
    hoverEle.style.backgroundColor = ""
});

// Exercise 25: Add an input event listener to input with id "text-input" that displays the typed value in element with id "display"
// Your code here:
const textInput = document.getElementById("text-input")
const display = document.getElementById("display")
textInput.addEventListener("input", (event) => {
    display.textContent = `Hello ${event.target.value}!`
})


// ============================================
// PART 8: WORKING WITH ATTRIBUTES
// ============================================

// Exercise 26: Get the value of the "href" attribute from the link with id "my-link"
// Your code here:
const linkValue = document.getElementById("my-link")
const url = linkValue.getAttribute("href")
console.log(url)


// Exercise 27: Set the "src" attribute of image with id "my-image" to a new URL
// Your code here:
const imageLink = document.getElementById("my-image")
console.log(imageLink.src)


// Exercise 28: Add a "placeholder" attribute to input with id "username"
// Your code here:
const inputFeild = document.getElementById("username")
inputFeild.setAttribute("placeholder", "Enter Full Name")


// Exercise 29: Remove the "disabled" attribute from button with id "submit-btn"
// Your code here:
const disableBtn = document.getElementById("submit-btn")
disableBtn.removeAttribute("disabled")


// ============================================
// PART 9: TRAVERSING THE DOM
// ============================================

// Exercise 30: Get the parent element of element with id "child" and log it
// Your code here:
const getParentEle = document.getElementById("child")
console.log(getParentEle.parentElement);


// Exercise 31: Get all children of element with id "parent-container" and log the count
// Your code here:
const parentOfAll = document.getElementById("parent-container")
const children = parentOfAll.children

console.log(children.length);


// Exercise 32: Get the next sibling of element with id "item1"
// Your code here:
const nextSibling = document.getElementById("item1")
console.log(nextSibling.nextElementSibling);

// Exercise 33: Get the previous sibling of element with id "item3"
// Your code here:
const prevSibling = document.getElementById("item3")
console.log(prevSibling.previousElementSibling);

// ============================================
// PART 10: CHALLENGE EXERCISES
// ============================================

// Exercise 34: Create a function that changes the background color of all elements with class "color-box" to a random color
// Your code here:


const colorChangingFunction = function () {
    const boxes = document.querySelectorAll(".color-box")
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

    boxes.forEach(box => {
        box.style.backgroundColor = randomColor;
    });
}
colorChangingFunction()

// Exercise 35: Create a counter that increments when button is clicked and displays the count
// Your code here:
let count = 0;
const counterButton = document.createElement("button");
counterButton.innerText = "Count: 0";
document.body.appendChild(counterButton);

counterButton.addEventListener("click", () => {
    count++;
    counterButton.innerText = `Count: ${count}`;
});



// Exercise 36: Create a todo list: add items when user types and presses Enter
// Your code here:
const todoInput = document.createElement("input");
todoInput.placeholder = "Add a new task";
todoInput.style.marginTop = "20px"; // Add some spacing
document.body.appendChild(todoInput);

const todoList = document.createElement("ul");
document.body.appendChild(todoList);

todoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && todoInput.value.trim() !== "") {
        const newItem = document.createElement("li");
        newItem.textContent = todoInput.value;
        todoList.appendChild(newItem);
        todoInput.value = ""; // Clear input
    }
});



// Exercise 37: Create a function that hides/shows an element when a button is clicked
// Your code here:


// Exercise 38: Create a simple image gallery where clicking thumbnails changes the main image
// Your code here:


// ============================================
// BONUS: ADVANCED EXERCISES
// ============================================

// Exercise 39: Create a function that validates a form and shows error messages
// Your code here:


// Exercise 40: Create a dark mode toggle that changes the theme of the page
// Your code here:
