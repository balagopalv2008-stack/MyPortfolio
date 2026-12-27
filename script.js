// Display current year in footer

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// Welcome message in browser console

console.log("Welcome to Balagopal's Portfolio!");


// Navigation click interactions

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigating to: " + link.textContent);

    });

});


// Project button interaction

const projectButton = document.querySelector(".btn");

projectButton.addEventListener("click", function() {

    console.log("Thanks for exploring my projects!");

});