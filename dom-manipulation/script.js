// Select elements
const heading = document.getElementById('main-heading');
const description = document.getElementById('description');
const button = document.getElementById('action-btn');

// Add event listener to the button
button.addEventListener('click', () => {
    // Change text content
    heading.textContent = 'DOM Manipulated!';

    // Change style
    description.style.color = 'green';
    description.textContent = 'The button was clicked and the DOM was updated.';

    // Log to console
    console.log('Button clicked!');
});
