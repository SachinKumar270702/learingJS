# DOM Manipulation Practice

Welcome to your DOM manipulation practice folder! This contains exercises to help you master DOM manipulation in JavaScript.

## Files Overview

- **`index.html`** - Simple starter example with a button
- **`script.js`** - Basic DOM manipulation example
- **`style.css`** - Styles for index.html
- **`practice.html`** - HTML file with elements for all exercises
- **`practice-style.css`** - Styles for practice.html
- **`dom-exercises.js`** - 40 exercises to complete (write your code here)

## How to Practice

1. **Open `practice.html` in your browser**
2. **Open `dom-exercises.js` in your code editor**
3. **Complete each exercise** by writing code below the comments
4. **Refresh the browser** to see your changes
5. **Use the browser console** (F12) to debug and test

## Exercise Categories

### Part 1: Selecting Elements (Ex 1-4)
Learn to select elements using:
- `getElementById()`
- `getElementsByClassName()`
- `querySelector()`
- `querySelectorAll()`

### Part 2: Modifying Content (Ex 5-7)
Learn to change element content:
- `textContent`
- `innerHTML`

### Part 3: Modifying Styles (Ex 8-11)
Learn to change element styles:
- `style.property`
- Changing colors, backgrounds, borders

### Part 4: Working with Classes (Ex 12-15)
Learn to manipulate CSS classes:
- `classList.add()`
- `classList.remove()`
- `classList.toggle()`
- `classList.contains()`

### Part 5: Creating and Adding Elements (Ex 16-19)
Learn to create new elements:
- `createElement()`
- `appendChild()`
- `insertBefore()`

### Part 6: Removing Elements (Ex 20-21)
Learn to remove elements:
- `remove()`
- `removeChild()`

### Part 7: Event Listeners (Ex 22-25)
Learn to handle user interactions:
- `addEventListener()`
- Click events
- Mouse events
- Input events

### Part 8: Working with Attributes (Ex 26-29)
Learn to manipulate attributes:
- `getAttribute()`
- `setAttribute()`
- `removeAttribute()`

### Part 9: Traversing the DOM (Ex 30-33)
Learn to navigate the DOM tree:
- `parentElement`
- `children`
- `nextElementSibling`
- `previousElementSibling`

### Part 10: Challenge Exercises (Ex 34-38)
Apply your knowledge to build:
- Random color generator
- Counter
- Todo list
- Show/hide functionality
- Image gallery

### Bonus: Advanced Exercises (Ex 39-40)
- Form validation
- Dark mode toggle

## Tips

- **Use console.log()** to check if you're selecting the right elements
- **Open Developer Tools** (F12) to see errors
- **Test one exercise at a time** - comment out others if needed
- **Experiment!** Try different approaches
- **Google is your friend** - look up methods you don't know

## Common DOM Methods Reference

### Selection
```javascript
document.getElementById('id')
document.querySelector('.class')
document.querySelectorAll('tag')
```

### Content
```javascript
element.textContent = 'text'
element.innerHTML = '<p>html</p>'
```

### Styles
```javascript
element.style.color = 'red'
element.classList.add('class-name')
```

### Events
```javascript
element.addEventListener('click', function() {
    // code here
})
```

### Creation
```javascript
const newEl = document.createElement('div')
parent.appendChild(newEl)
```

## Good Luck!

Take your time with each exercise. Understanding DOM manipulation is crucial for web development! 🚀
