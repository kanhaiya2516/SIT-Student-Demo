const header = document.getElementById("header");
const footer = document.getElementById("footer");

window.addEventListener("scroll", function () {
    const footerRect = footer.getBoundingClientRect();

    if (footerRect.top < window.innerHeight) {
        header.style.visibility = "hidden";
    } else {
        header.style.visibility = "visible";
    }
});