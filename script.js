console.log("Portfolio JavaScript loaded successfully!");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationItems = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

navigationItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
});

const projects = [
    {
        title: "NutriVision AI",
        description:
            "An AI-powered food calorie estimation application designed to analyse food images and provide nutritional insights.",
        tags: ["AI & ML", "Python", "FastAPI", "React"],
        category: "ai-ml",
        link: "#",
        icon: "🥗",
        theme: "project-purple"
    },
    {
        title: "Research Collaboration Tool",
        description:
            "A collaborative research platform that helps students and researchers manage projects, share documents and work together.",
        tags: ["Web Development", "React", "Node.js", "MySQL"],
        category: "web-development",
        link: "#",
        icon: "🔬",
        theme: "project-blue"
    },
    {
        title: "Industrial Workplace Monitoring",
        description:
            "An IoT-based monitoring system using ESP32 and sensors to monitor workplace conditions and identify potential hazards.",
        tags: ["IoT", "ESP32", "Sensors", "Blynk"],
        category: "iot",
        link: "#",
        icon: "🏭",
        theme: "project-pink"
    }
];

const projectContainer = document.querySelector("#project-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(projectList) {
    projectContainer.innerHTML = "";

    if (projectList.length === 0) {
        projectContainer.innerHTML = `
            <p class="empty-projects">No projects found in this category.</p>
        `;
        return;
    }

    projectList.forEach((project) => {
        const projectCard = document.createElement("article");

        projectCard.className = "project-card";

        projectCard.innerHTML = `
            <div class="project-top ${project.theme}">
                <span>FEATURED PROJECT</span>
                <span class="project-symbol">${project.icon}</span>
            </div>

            <div class="project-content">
                <span class="project-category">
                    ${project.tags[0].toUpperCase()}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${project.tags
                        .map((tag) => `<span>${tag}</span>`)
                        .join("")}
                </div>

                <a href="${project.link}" class="project-link">
                    View Project ↗
                </a>
            </div>
        `;

        projectContainer.appendChild(projectCard);
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", isActive);
        });

        if (selectedFilter === "all") {
            renderProjects(projects);
        } else {
            const filteredProjects = projects.filter((project) => {
                return project.category === selectedFilter;
            });

            renderProjects(filteredProjects);
        }
    });
});

renderProjects(projects);