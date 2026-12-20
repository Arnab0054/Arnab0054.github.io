
// Update the footer year automatically
const currentYear = new Date().getFullYear();

document.querySelector("footer p").textContent =
    `© ${currentYear} Arnab. All Rights Reserved.`;

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (event) {
        const targetId = this.getAttribute('href');

        if (targetId.startsWith('#')) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});


// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    '.section, .project-card, .skill-card, .education-card'
);

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});
