const envelope = document.getElementById("envelope");
const menu = document.getElementById("menu");

envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    setTimeout(() => {
        menu.classList.remove("hidden");
    }, 600);
});