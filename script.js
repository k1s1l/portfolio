// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section');
const navLinksAll = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Skill bar animation
const skillFills = document.querySelectorAll('.skill-fill');
const animateSkills = () => {
    skillFills.forEach(fill => {
        const rect = fill.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
            fill.classList.add('animate');
        }
    });
};

window.addEventListener('scroll', animateSkills);
animateSkills(); // Initial check

// Timeline animation
const timelineItems = document.querySelectorAll('.timeline-item');
const animateTimeline = () => {
    timelineItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 200);
        }
    });
};

window.addEventListener('scroll', animateTimeline);
animateTimeline(); // Initial check

// Project filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.classList.add('visible');
                }, 10);
            } else {
                card.classList.remove('visible');
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300);
            }
        });
    });
});

// Show projects on scroll
const animateProjects = () => {
    projectCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        }
    });
};

window.addEventListener('scroll', animateProjects);
animateProjects(); // Initial check

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success message
    formSuccess.classList.add('show');
    
    // Reset form
    contactForm.reset();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
        formSuccess.classList.remove('show');
    }, 3000);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
// СОЗДАЙ script.js И ВСТАВЬ ЭТО

const langBtn = document.getElementById("langToggle");

let currentLang = "en";

langBtn.addEventListener("click", () => {

    const elements = document.querySelectorAll("[data-en]");

    if(currentLang === "en"){

        elements.forEach(el => {
            el.textContent = el.getAttribute("data-ua");
        });

        langBtn.textContent = "EN";

        currentLang = "ua";

    } else {

        elements.forEach(el => {
            el.textContent = el.getAttribute("data-en");
        });

        langBtn.textContent = "UA";

        currentLang = "en";
    }

});
