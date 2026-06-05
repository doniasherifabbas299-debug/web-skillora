const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("dashboard-overlay");
const desktopToggleButton = document.querySelector(".sidebar-toggle");
const mobileToggleButton = document.querySelector(".topbar-sidebar-toggle");
const navLinks = document.querySelectorAll(".sidebar-nav a");
const searchInput = document.getElementById("dashboard-search");
const searchBox = document.getElementById("topbar-search");
const suggestions = document.getElementById("search-suggestions");
const desktopCollapseQuery = window.matchMedia("(min-width: 1101px)");

const searchIndex = [
    { title: "Ahmed - Python Mentor", kind: "شخص", detail: "Python, Design, Online" },
    { title: "Sara - English Coach", kind: "شخص", detail: "English, Marketing, Flexible" },
    { title: "Python & Data", kind: "مهارة", detail: "البرمجة وتحليل البيانات والأتمتة" },
    { title: "Web Development", kind: "مهارة", detail: "Frontend, HTML, CSS, JavaScript" },
    { title: "UI / UX Design", kind: "مهارة", detail: "Figma, Branding, Product Design" },
    { title: "English Practice", kind: "لغة", detail: "محادثة، نطق، ثقة في التواصل" },
    { title: "اللغة العربية", kind: "لغة", detail: "قراءة، كتابة، وتحدث" },
    { title: "اللغة الإسبانية", kind: "لغة", detail: "مستوى مبتدئ إلى متوسط" },
    { title: "اللغة الفرنسية", kind: "لغة", detail: "Conversation and grammar" },
    { title: "Marketing Strategy", kind: "أعمال", detail: "Brand, Sales, Growth" },
    { title: "Cooking & Wellness", kind: "نمط حياة", detail: "غذاء، عادات، وصحة" },
    { title: "لعبة الشطرنج", kind: "لعبة", detail: "استراتيجية، افتتاحيات، تكتيك" },
    { title: "لعبة استراتيجية", kind: "لعبة", detail: "ألعاب التفكير والتخطيط" },
    { title: "لعبة ألغاز", kind: "لعبة", detail: "حل المشكلات والسرعة" },
    { title: "لعبة جماعية", kind: "لعبة", detail: "عمل جماعي وتواصل" },
    { title: "لغة الجسد", kind: "لغة", detail: "قراءة الإشارات والتواصل" },
    { title: "Video Editing", kind: "مهارة", detail: "مونتاج وصناعة محتوى" },
    { title: "Public Speaking", kind: "أعمال", detail: "عرض، إقناع، وثقة أمام الجمهور" },
];

const normalize = (value) =>
    value
        .toString()
        .trim()
        .toLowerCase();

const setSidebarOpen = (open) => {
    sidebar?.classList.toggle("open", open);
    overlay?.classList.toggle("open", open);
    mobileToggleButton?.setAttribute("aria-expanded", String(open));
};

const setSidebarCollapsed = (collapsed) => {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    desktopToggleButton?.setAttribute("aria-expanded", String(!collapsed));
    desktopToggleButton?.setAttribute("aria-label", collapsed ? "توسيع القائمة" : "طي القائمة");
};

desktopToggleButton?.addEventListener("click", () => {
    if (desktopCollapseQuery.matches) {
        const isCollapsed = document.body.classList.contains("sidebar-collapsed");
        setSidebarCollapsed(!isCollapsed);
        return;
    }

    const isOpen = sidebar?.classList.contains("open");
    setSidebarOpen(!isOpen);
});

mobileToggleButton?.addEventListener("click", () => {
    const isOpen = sidebar?.classList.contains("open");
    setSidebarOpen(!isOpen);
});

overlay?.addEventListener("click", () => {
    setSidebarOpen(false);
    closeSuggestions();
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        if (!desktopCollapseQuery.matches) {
            setSidebarOpen(false);
        }
    });
});

const closeSuggestions = () => {
    suggestions?.classList.remove("open");
    if (suggestions) {
        suggestions.innerHTML = "";
    }
};

const renderSuggestions = (query) => {
    if (!suggestions) return;

    const normalizedQuery = normalize(query);

    if (!normalizedQuery) {
        closeSuggestions();
        return;
    }

    const matches = searchIndex.filter((item) => {
        const haystack = normalize(`${item.title} ${item.kind} ${item.detail}`);
        return haystack.includes(normalizedQuery);
    });

    suggestions.innerHTML = "";

    if (matches.length === 0) {
        suggestions.innerHTML = '<div class="search-empty">لا توجد نتائج مطابقة</div>';
        suggestions.classList.add("open");
        return;
    }

    matches.forEach((item) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "suggestion-item";
        button.innerHTML = `
            <div>
                <strong>${item.title}</strong>
                <span>${item.detail}</span>
            </div>
            <span class="suggestion-kind">${item.kind}</span>
        `;

        button.addEventListener("click", () => {
            searchInput.value = item.title;
            closeSuggestions();
        });

        suggestions.appendChild(button);
    });

    suggestions.classList.add("open");
};

searchInput?.addEventListener("input", (event) => {
    renderSuggestions(event.target.value);
});

searchInput?.addEventListener("focus", () => {
    renderSuggestions(searchInput.value);
});

searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSuggestions();
    }
});

searchBox?.addEventListener("focusin", () => {
    if (searchInput.value.trim()) {
        renderSuggestions(searchInput.value);
    }
});

document.addEventListener("click", (event) => {
    const clickedInsideSearch = searchBox?.contains(event.target);
    const clickedToggle = desktopToggleButton?.contains(event.target) || mobileToggleButton?.contains(event.target);
    const clickedSidebar = sidebar?.contains(event.target);

    if (!clickedInsideSearch) {
        closeSuggestions();
    }

    if (!desktopCollapseQuery.matches && !clickedSidebar && !clickedToggle && !overlay?.contains(event.target)) {
        setSidebarOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if (desktopCollapseQuery.matches) {
            setSidebarCollapsed(false);
        } else {
            setSidebarOpen(false);
        }
        closeSuggestions();
    }
});

desktopCollapseQuery.addEventListener("change", () => {
    if (desktopCollapseQuery.matches) {
        setSidebarOpen(false);
    } else {
        setSidebarCollapsed(false);
    }
});

setSidebarCollapsed(false);
