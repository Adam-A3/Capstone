const hamburger = document.getElementById("hamburger"); //Creates hamburger variable
const navLinks = document.getElementById("navLinks"); //creates navLinks variable

hamburger.addEventListener("click", function () { //activates on click

    navLinks.classList.toggle("active"); //changes css class to active

});

// Closes navigation when Escape is pressed
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        navLinks.classList.remove("active");
    }
});

// Closes navigation when clicking outside
document.addEventListener("click", function (event) {
    if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
        navLinks.classList.remove("active");
    }
});