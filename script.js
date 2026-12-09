
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});


// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    observer.observe(element);
});


// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

const yearElement = document.getElementById("year");
yearElement.textContent = new Date().getFullYear();


// ==============================
// ACTIVE NAVIGATION ON SCROLL
// ==============================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});


// ==============================
// LOAD PROJECTS FROM MONGODB
// ==============================

async function loadProjects() {
    const projectsContainer = document.getElementById("projects-container");

    try {
        const response = await fetch("https://personalportfolio-9tpa.onrender.com/api/projects");

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const projects = await response.json();

        projectsContainer.innerHTML = "";

        projects.forEach(function (project, index) {
            const card = document.createElement("div");
            card.className = "project-card";

            let icon = "fa-code";

            if (project.title.toLowerCase().includes("hostel")) {
                icon = "fa-hotel";
            }
            else if (project.title.toLowerCase().includes("hospital")) {
                icon = "fa-hospital";
            }
            else if (project.title.toLowerCase().includes("vending")) {
                icon = "fa-cash-register";
            }

            const projectIcon = document.createElement("div");
            projectIcon.className = "project-icon";

            const iconElement = document.createElement("i");
            iconElement.className = "fa-solid " + icon;

            projectIcon.appendChild(iconElement);

            const content = document.createElement("div");
            content.className = "project-content";

            const number = document.createElement("p");
            number.className = "project-number";
            number.textContent = "PROJECT " + String(index + 1).padStart(2, "0");

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const techList = document.createElement("div");
            techList.className = "tech-list";

            project.technologies.forEach(function (technology) {
                const tech = document.createElement("span");
                tech.textContent = technology;
                techList.appendChild(tech);
            });

            content.appendChild(number);
            content.appendChild(title);
            content.appendChild(description);
            content.appendChild(techList);

            card.appendChild(projectIcon);
            card.appendChild(content);

            projectsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading projects:", error);
        projectsContainer.textContent = "Unable to load projects.";
    }
}

loadProjects();

// Contact Form Submission
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        contactStatus.textContent = "Sending...";
        contactStatus.style.color = "";

        try {
            const formData = new FormData(contactForm);

            const response = await fetch(
                "https://personalportfolio-9tpa.onrender.com/api/messages",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: formData.get("name"),
                        email: formData.get("email"),
                        subject: formData.get("subject"),
                        message: formData.get("message")
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            contactStatus.textContent = "Message sent successfully!";
            contactStatus.style.color = "green";

            contactForm.reset();

        } catch (error) {
            console.error("Contact Form Error:", error);

            contactStatus.textContent =
                "Unable to send message. Please try again.";

            contactStatus.style.color = "red";

        } finally {
            submitButton.disabled = false;
        }
    });
}

