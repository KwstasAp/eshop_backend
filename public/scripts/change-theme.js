const themeBtn = document.querySelector(".theme-btn");
const htmlTheme = document.querySelector("html");

themeBtn.addEventListener("click", () =>{
    let currentTheme = htmlTheme.getAttribute("data-theme");
    if (currentTheme === "dark"){
        htmlTheme.setAttribute("data-theme", "light");
    } else {
        htmlTheme.setAttribute("data-theme", "dark");
    }
});