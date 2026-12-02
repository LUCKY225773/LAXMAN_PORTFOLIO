
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
    menuBtn.textContent = menu.classList.contains("active")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

// Animate sections when they appear
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".section").forEach(section => {
    observer.observe(section);
});
