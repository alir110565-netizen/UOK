const metrics = [
  { value: "1.5M+", label: "YouTube subscribers", note: "Across English + Hindi" },
  { value: "100K+", label: "Learners supported", note: "Courses & live cohorts" },
  { value: "500+", label: "Free learning resources", note: "Videos, repos & APIs" },
  { value: "4.9/5", label: "Learner love", note: "Illustrative rating" }
];

const courses = [
  { title: "Full Stack Web Development", category: "Full Stack", description: "From your first component to a deployed, production-ready application.", tags: ["React", "Node.js", "PostgreSQL"], type: "Live Cohort", image: "photo-1498050108023-c5249f4df085", number: "01" },
  { title: "GenAI for Builders", category: "GenAI", description: "Build useful AI products with LLMs, tools, embeddings and agents.", tags: ["Python", "LLMs", "RAG"], type: "Live Cohort", image: "photo-1677442136019-21780ecad995", number: "02" },
  { title: "Docker & Deployment", category: "Backend", description: "Understand containers and ship applications with confidence.", tags: ["Docker", "DevOps", "CI/CD"], type: "Free on YouTube", image: "photo-1667372393119-3d4c48d07fc9", number: "03" },
  { title: "JavaScript: The Deep Dive", category: "JavaScript/Python", description: "Go beyond syntax and build a strong mental model of JavaScript.", tags: ["JavaScript", "Async", "Browser"], type: "Free on YouTube", image: "photo-1555066931-4365d14bab8c", number: "04" },
  { title: "Backend Engineering", category: "Backend", description: "Design APIs, data models and services that scale with your product.", tags: ["Node.js", "Redis", "SQL"], type: "Free on YouTube", image: "photo-1558494949-ef010cbdcc31", number: "05" },
  { title: "Python for Practical AI", category: "GenAI", description: "A practical path from Python fundamentals to AI-powered workflows.", tags: ["Python", "FastAPI", "AI"], type: "Free on YouTube", image: "photo-1526379095098-d400fd0bf935", number: "06" }
];

const testimonials = [
  { name: "Aarav Mehta", handle: "@aaravbuilds", text: "The cohort made concepts click. I went from tutorial-hopping to shipping a full-stack project I can confidently explain.", role: "Frontend Engineer", initials: "AM" },
  { name: "Sana Khan", handle: "@sanacodes", text: "The best part is the why behind every decision. I finally understand how the pieces fit together, not just what to type.", role: "Software Developer", initials: "SK" },
  { name: "Rohan Das", handle: "@rohan.dev", text: "Clear teaching, practical assignments and a community that actually helps. My portfolio is stronger because I built real things.", role: "Independent Builder", initials: "RD" }
];

const filters = ["All", "Full Stack", "GenAI", "Backend", "JavaScript/Python"];
const $ = (selector, root = document) => root.querySelector(selector);

function renderMetrics() {
  $("#metricsGrid").innerHTML = metrics.map((item, i) => `
    <div class="metric-card"><span class="metric-index">0${i + 1} — IMPACT</span>
    <strong>${item.value}</strong><span class="metric-label">${item.label}</span>
    <span class="metric-note">${item.note}</span></div>`).join("");
}

function renderFilters(active = "All") {
  $("#courseFilters").innerHTML = filters.map(filter => `
    <button class="filter-pill ${filter === active ? "active" : ""}" role="tab"
      aria-selected="${filter === active}" data-filter="${filter}">${filter}</button>`).join("");
  $("#courseFilters").querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      renderFilters(button.dataset.filter);
      renderCourses(button.dataset.filter);
    });
  });
}

function renderCourses(filter = "All") {
  const visible = filter === "All" ? courses : courses.filter(course => course.category === filter);
  $("#coursesGrid").innerHTML = visible.map(course => `
    <article class="course-card reveal is-visible">
      <div class="course-image" style="background-image:linear-gradient(180deg,transparent 35%,rgba(9,9,11,.92) 100%),url(https://images.unsplash.com/${course.image}?auto=format&fit=crop&w=900&q=85)">
        <span class="course-number">${course.number} / 06</span>
        <span class="course-play"><i data-lucide="play"></i></span>
        <span class="course-type">${course.type}</span>
      </div>
      <div class="course-body"><div class="tag-row">${course.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
        <h3>${course.title}</h3><p>${course.description}</p>
        <a class="text-link" href="#cohort">Start learning <i data-lucide="arrow-up-right"></i></a>
      </div>
    </article>`).join("");
  $("#courseCount").textContent = `SHOWING ${String(visible.length).padStart(2, "0")} LEARNING PATHS`;
  refreshIcons();
}

function renderTestimonials() {
  $("#testimonialsGrid").innerHTML = testimonials.map((item, i) => `
    <article class="testimonial-card reveal"><div class="quote-mark">“</div><p>${item.text}</p>
      <div class="testimonial-person"><div class="person-avatar avatar-${i}">${item.initials}</div>
      <div><b>${item.name}</b><span>${item.handle}</span></div><span class="person-role">${item.role}</span></div>
    </article>`).join("");
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function setupTheme() {
  const button = $("#themeToggle");
  button.addEventListener("click", () => {
    const site = $(".site");
    const light = site.classList.toggle("light-theme");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", light ? "#f5f3f0" : "#dc2626");
    button.innerHTML = `<i data-lucide="${light ? "moon" : "sun"}"></i>`;
    button.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    refreshIcons();
  });
}

function setupMobileMenu() {
  const button = $("#mobileMenu");
  const menu = $("#mobileNav");
  button.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    button.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
    refreshIcons();
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<i data-lucide="menu"></i>';
    refreshIcons();
  }));
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderMetrics();
  renderFilters();
  renderCourses();
  renderTestimonials();
  setupTheme();
  setupMobileMenu();
  refreshIcons();
  setupReveal();
});
