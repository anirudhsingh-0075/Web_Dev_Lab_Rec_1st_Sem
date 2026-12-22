// Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

// "Say Hi" Button to Display Bio
const hiBtn = document.getElementById("hi-btn");
const bioPopup = document.getElementById("bio-popup");

hiBtn.addEventListener("click", () => {
    bioPopup.classList.toggle("hidden");

    if (bioPopup.classList.contains("hidden")) {
        hiBtn.textContent = "Say Hi";
    } else {
        hiBtn.textContent = "Hide Bio";
    }
});
