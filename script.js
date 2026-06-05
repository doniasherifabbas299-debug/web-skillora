document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navActions = document.querySelector(".nav-actions");
const authModal = document.getElementById("auth-modal");
const openAuthButtons = document.querySelectorAll(".open-auth");
const closeAuth = document.querySelector(".close-auth");
const skillSearch = document.getElementById("skill-search");
const filterPills = document.querySelectorAll(".filter-pill");
const skillCards = document.querySelectorAll(".skill-card");
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".primary-nav a");

const setMenuState = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    primaryNav.classList.toggle("open", open);
    navActions.classList.toggle("open", open);
};

menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setMenuState(false);
    });
});

const openModal = () => {
    authModal.classList.add("open");
    authModal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
    authModal.classList.remove("open");
    authModal.setAttribute("aria-hidden", "true");
};

openAuthButtons.forEach((button) => {
    button.addEventListener("click", openModal);
});

closeAuth?.addEventListener("click", closeModal);

authModal?.addEventListener("click", (event) => {
    if (event.target === authModal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
        setMenuState(false);
    }
});

const applyFilters = () => {
    const activeFilter = document.querySelector(".filter-pill.active")?.dataset.filter || "all";
    const query = skillSearch.value.trim().toLowerCase();

    skillCards.forEach((card) => {
        const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
        const searchText = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
        const searchMatch = !query || searchText.includes(query);

        card.classList.toggle("is-hidden", !(categoryMatch && searchMatch));
    });
};

filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
        filterPills.forEach((item) => item.classList.remove("active"));
        pill.classList.add("active");
        applyFilters();
    });
});

skillSearch?.addEventListener("input", applyFilters);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.16,
    }
);

revealItems.forEach((item) => observer.observe(item));

applyFilters();
