
// =====================================
// VARSHINI - CYBERSECURITY PORTFOLIO
// JavaScript Functionality
// =====================================

// 1. Footer year update automatically

const footer = document.querySelector("footer");

if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
        <p>© ${year} Varshini | Cybersecurity Portfolio</p>
        <p>Designed with passion for Cybersecurity.</p>
    `;
}


// 2. Active navigation link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


// 3. Scroll reveal animation

const revealElements = document.querySelectorAll(
    ".section-card, .project-card, .skill-card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 4. Console welcome message

console.log(
    "%c Welcome to Varshini's Cybersecurity Portfolio!",
    "color: #00e5c0; font-size: 16px; font-weight: bold;"
);

console.log("Cybersecurity | Ethical Hacking | Network Security");
