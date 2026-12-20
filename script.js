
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
