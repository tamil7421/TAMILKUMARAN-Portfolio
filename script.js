const projects = [
  {
    title: "AI-Powered Fisheries Resource Prediction and Maritime Safety Monitoring System",
    description:
      "An intelligent platform focused on vessel tracking, fisheries resource monitoring and maritime safety.",
    tags: ["React", "Python", "FastAPI"],
    link: "",
    category: "Full Stack"
  },
  {
    title: "AGRO HUB - DIGITAL MARKETPLACE FOR FARMERS",
    description:
      "A digital marketplace connecting farmers with buyers, enabling agricultural product listings, direct transactions and better market access.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    link: "",
    category: "JavaScript"
  },
  {
    title: "Web-Based Agricultural Intelligence System",
    description:
      "A web-based platform for crop planning, farm activity management and agricultural operations.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: "",
    category: "JavaScript"
  }
];

function renderProjects(category = "All") {
  const projectsGrid = document.getElementById("projects-grid");
  if (!projectsGrid) {
    return;
  }

  projectsGrid.replaceChildren();

  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  if (filteredProjects.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "projects-empty";
    emptyMessage.textContent = `No projects currently match the ${category} category.`;
    projectsGrid.appendChild(emptyMessage);
    return;
  }

  filteredProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;

    const techList = document.createElement("ul");
    techList.className = "project-tech-list";
    techList.setAttribute("aria-label", "Technologies used");

    project.tags.forEach((tag) => {
      const tagItem = document.createElement("li");
      tagItem.className = "tech-tag";
      tagItem.textContent = tag;
      techList.appendChild(tagItem);
    });

    const linksContainer = document.createElement("div");
    linksContainer.className = "project-links";

    if (project.link) {
      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "GitHub Repository";
      linksContainer.appendChild(link);
    } else {
      const placeholderLabel = document.createElement("span");
      placeholderLabel.className = "project-link-placeholder";
      placeholderLabel.textContent = "GitHub Repository (Placeholder)";
      linksContainer.appendChild(placeholderLabel);
    }

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(techList);
    card.appendChild(linksContainer);
    projectsGrid.appendChild(card);
  });
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (!menuToggle || !primaryNav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  const navLinks = primaryNav.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initCategoryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (filterButtons.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.getAttribute("data-category") || "All";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      renderProjects(selectedCategory);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  renderProjects("All");
  initCategoryFilters();
});
