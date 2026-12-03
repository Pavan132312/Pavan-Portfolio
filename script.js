
// =========================================
// 1. SCROLL REVEAL ANIMATIONS
// =========================================

const hiddenElements = document.querySelectorAll(".hidden");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    hiddenElements.forEach((element) => {
        observer.observe(element);
    });
} else {
    hiddenElements.forEach((element) => {
        element.classList.add("show");
    });
}


// =========================================
// 2. DYNAMIC FOOTER YEAR
// =========================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =========================================
// 3. 3D BACKGROUND MOUSE INTERACTION
// =========================================

const shapes = document.querySelectorAll(".abstract-shape");

const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

if (shapes.length > 0 && supportsFinePointer) {

    window.addEventListener("pointermove", (event) => {

        const mouseX =
            (event.clientX / window.innerWidth - 0.5) * 2;

        const mouseY =
            (event.clientY / window.innerHeight - 0.5) * 2;

        shapes.forEach((shape, index) => {

            const strength = (index + 1) * 12;

            shape.style.translate =
                `${mouseX * strength}px ${mouseY * strength}px`;

        });

    });

    document.addEventListener("pointerleave", () => {

        shapes.forEach((shape) => {
            shape.style.translate = "0px 0px";
        });

    });
}


// =========================================
// 4. PORTFOLIO LOADED
// =========================================

console.log("Portfolio JavaScript loaded successfully!");
