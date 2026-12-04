const themeBtn = document.querySelector(".theme-btn");
const htmlTheme = document.querySelector("html");
let themeImg = document.getElementById("theme-img");

const storageTheme = localStorage.getItem("theme");

if (storageTheme === "dark"){
    htmlTheme.setAttribute("data-theme", "dark");
    themeImg.setAttribute("src", "/images/sun.svg");
} else {
    htmlTheme.setAttribute("data-theme", "light");
    themeImg.setAttribute("src", "/images/moon.svg");
}

themeBtn.addEventListener("click", () =>{
    let currentTheme = htmlTheme.getAttribute("data-theme");
    if (currentTheme === "dark"){
        htmlTheme.setAttribute("data-theme", "light");
        themeImg.setAttribute("src", "/images/moon.svg");
    } else {
        htmlTheme.setAttribute("data-theme", "dark");
        themeImg.setAttribute("src", "/images/sun.svg");
    }
    currentTheme = htmlTheme.getAttribute("data-theme");
    localStorage.setItem("theme", currentTheme);
});

