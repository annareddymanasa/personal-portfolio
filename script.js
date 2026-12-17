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

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark", isDark);

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute("aria-pressed", String(isDark));
}

const savedTheme = localStorage.getItem("portfolio-theme");

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");
    const newTheme = isDark ? "light" : "dark";

    localStorage.setItem("portfolio-theme", newTheme);
    applyTheme(newTheme);
});

const repoContainer = document.querySelector("#repo-container");

async function loadRepos() {
    repoContainer.innerHTML = `
        <p class="loading-message">Loading GitHub repositories...</p>
    `;

    try {
        const response = await fetch(
            "https://api.github.com/users/annareddymanasa/repos?sort=updated&per_page=100"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch GitHub repositories.");
        }

        const repos = await response.json();

        if (!Array.isArray(repos) || repos.length === 0) {
            repoContainer.innerHTML = `
                <p class="empty-repos">No public repositories found.</p>
            `;
            return;
        }

        repoContainer.innerHTML = "";

        repos.forEach((repo) => {
            const repoCard = document.createElement("article");
            repoCard.className = "repo-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available for this repository.";

            const meta = document.createElement("div");
            meta.className = "repo-meta";

            const language = document.createElement("span");
            language.className = "repo-language";
            language.textContent = repo.language || "Not specified";

            const stars = document.createElement("span");
            stars.textContent = `⭐ ${repo.stargazers_count}`;

            const link = document.createElement("a");
            link.className = "repo-link";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Repository ↗";

            meta.append(language, stars);
            repoCard.append(title, description, meta, link);

            repoContainer.appendChild(repoCard);
        });

    } catch (error) {
        console.error("GitHub API Error:", error);

        repoContainer.innerHTML = `
            <p class="error-message">
                Unable to load GitHub repositories.
                Please check your internet connection and try again.
            </p>
        `;
    }
}

loadRepos();