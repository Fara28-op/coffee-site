function openPopup() {
    document.getElementById("popup").classList.add("active");
}

function closePopup() {
    document.getElementById("popup").classList.remove("active");
}
alert("JS Прфцює");
console.log("JS подключен");
document.getElementById("popup").addEventListener("click", function(e) {
    if (e.target === this){
        closePopup();
    }
});
window.addEvemtListener("scroll", () => {
    const elements = document.querySelectorAll(".fade-in");
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});