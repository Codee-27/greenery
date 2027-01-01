const body = document.querySelector("body");
const menuIcon = document.querySelector("#menuIcon");
const menuBar = document.querySelector("#menuBar");
const menuShadow = document.querySelector("#menuShadow");

const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;
const header = document.querySelector(".header");

const toggleMenu = () => {
    const barStyles = getComputedStyle(menuBar);
    const isClosed = barStyles.left !== "0px";

    if (isClosed) {
        menuBar.style.left = "0";
        body.style.overflow = "hidden";
        menuShadow.style.display = "block";
        requestAnimationFrame(() => {
            menuShadow.style.opacity = "1";
        });
        menuShadow.style.background = "#00000066";
    } else {
        menuBar.style.left = "-80%";
        body.style.overflow = "auto";
        setTimeout(() => {
            menuShadow.style.display = "none";
        }, 400);
        menuShadow.style.opacity = "0";
        menuShadow.style.background = "#000000";
    }
};

menuIcon.addEventListener("click", () => {
    toggleMenu();
});

menuShadow.addEventListener("click", () => {
    toggleMenu();
});

if (screenWidth < screenHeight && screenWidth > 980) {
    header.style.height = "auto";
}

console.log(header);