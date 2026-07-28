const themeButton = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.innerHTML = "☀️ Light Mode";
}

// Toggle theme
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.innerHTML = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");

    } else {

        themeButton.innerHTML = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");

    }

});