// Accessible interactions for the University of Karachi portal concept.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("navMenu");
  const toggle = document.getElementById("mobileToggle");
  const dropdownItems = [...document.querySelectorAll(".has-dropdown")];

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("show");
    toggle.setAttribute("aria-expanded", String(open));
  });

  dropdownItems.forEach(item => {
    const button = item.querySelector(":scope > button");
    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      dropdownItems.forEach(other => {
        other.classList.remove("open");
        other.querySelector(":scope > button").setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".main-nav")) {
      dropdownItems.forEach(item => {
        item.classList.remove("open");
        item.querySelector(":scope > button").setAttribute("aria-expanded", "false");
      });
    }
  });

  // Close the mobile menu after following a navigation link.
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("show");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // Hero carousel with manual controls and automatic rotation.
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".slide-dots button")];
  let currentSlide = 0;
  let slideTimer;
  const showSlide = index => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  };
  const restartTimer = () => {
    clearInterval(slideTimer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      slideTimer = setInterval(() => showSlide(currentSlide + 1), 6500);
    }
  };
  document.querySelector(".slide-prev").addEventListener("click", () => { showSlide(currentSlide - 1); restartTimer(); });
  document.querySelector(".slide-next").addEventListener("click", () => { showSlide(currentSlide + 1); restartTimer(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartTimer(); }));
  restartTimer();

  // Search/filter news cards by their visible content and data keywords.
  const newsInput = document.getElementById("newsFilter");
  const newsCards = [...document.querySelectorAll(".news-card")];
  const newsEmpty = document.getElementById("newsEmpty");
  newsInput.addEventListener("input", () => {
    const query = newsInput.value.trim().toLowerCase();
    let visible = 0;
    newsCards.forEach(card => {
      const match = (card.innerText + " " + card.dataset.search).toLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    newsEmpty.hidden = visible !== 0;
  });

  // Search/filter faculty cards.
  const facultyInput = document.getElementById("facultySearch");
  const facultyCards = [...document.querySelectorAll(".faculty-card")];
  const facultyEmpty = document.getElementById("facultyEmpty");
  const facultyCount = document.getElementById("facultyCount");
  facultyInput.addEventListener("input", () => {
    const query = facultyInput.value.trim().toLowerCase();
    let visible = 0;
    facultyCards.forEach(card => {
      const match = (card.innerText + " " + card.dataset.search).toLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    facultyCount.textContent = `${visible} ${visible === 1 ? "faculty" : "faculties"}`;
    facultyEmpty.hidden = visible !== 0;
  });

  // Demo site-wide search: sends a matching phrase to the relevant section.
  document.getElementById("siteSearch").addEventListener("submit", event => {
    event.preventDefault();
    const query = document.getElementById("siteSearchInput").value.trim().toLowerCase();
    if (!query) return;
    const target = query.includes("faculty") || query.includes("department") ? "faculties" :
      query.includes("event") || query.includes("exam") || query.includes("notice") ? "events" :
      query.includes("admission") || query.includes("fee") || query.includes("scholar") ? "quick-access" : "news";
    document.getElementById(target).scrollIntoView({ behavior: "smooth" });
    if (target === "faculties") facultyInput.value = query, facultyInput.dispatchEvent(new Event("input"));
    if (target === "news") newsInput.value = query, newsInput.dispatchEvent(new Event("input"));
  });

  // Animate the sample metrics once the stats section enters view.
  const counters = document.querySelectorAll("[data-count]");
  const countUp = element => {
    const target = Number(element.dataset.count);
    const suffix = target === 45000 ? "+" : target === 50 || target === 900 || target === 20 ? "+" : "";
    const duration = 1400;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(target * eased).toLocaleString() + (progress === 1 ? suffix : "");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(countUp);
        statsObserver.disconnect();
      }
    });
  }, { threshold: .35 });
  const stats = document.querySelector(".stats-section");
  if (stats) statsObserver.observe(stats);

  document.getElementById("year").textContent = new Date().getFullYear();
});
