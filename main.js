import "./style.css";

const employees = [
  { id: 1, name: "Ethan Lee", role: "IT Specialist", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop", icon: "bi-gear-fill" },
  { id: 2, name: "Emily Baker", role: "Marketing Manager", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop", icon: "bi-grid-3x3-gap-fill" },
  { id: 3, name: "Micheal Shaun", role: "Sales Director", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop", icon: "bi-briefcase-fill" },
  { id: 4, name: "Liam Carter", role: "Product Designer", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop", icon: "bi-person-badge-fill" },
  { id: 5, name: "Grace Kim", role: "Customer Lead", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop", icon: "bi-airplane-fill" },
  { id: 6, name: "Noah Williams", role: "Finance Head", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop", icon: "bi-mic-fill" },
  { id: 7, name: "Isabella Rossi", role: "Operations Manager", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop", icon: "bi-megaphone-fill" },
  { id: 8, name: "Ava Thompson", role: "HR Executive", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop", icon: "bi-lamp-fill" },
];

const grid = document.getElementById("employee-grid");
const toggle = document.getElementById("mobile-menu-toggle");
const sidebar = document.getElementById("sidebar");

const viewGridBtn = document.getElementById("view-grid");
const viewListBtn = document.getElementById("view-list");

if (viewGridBtn && viewListBtn) {
  function setView(view) {
    viewGridBtn.setAttribute("aria-pressed", view === "grid" ? "true" : "false");
    viewListBtn.setAttribute("aria-pressed", view === "list" ? "true" : "false");
    console.log("View switched to:", view);
  }
  viewGridBtn.addEventListener("click", () => setView("grid"));
  viewListBtn.addEventListener("click", () => setView("list"));
  [viewGridBtn, viewListBtn].forEach((btn) =>
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    }),
  );
}

const addBtn = document.querySelector(".primary-btn");
if (addBtn) {
  addBtn.addEventListener("click", () => {
    alert("Add employee — implement form/modal here.");
  });
}

if (toggle && sidebar) {
  toggle.addEventListener("click", () => {
    const isOpen = !sidebar.classList.contains("hidden");
    sidebar.classList.toggle("hidden");
    sidebar.classList.toggle("mobile-open");
    if (!isOpen) {
      document.body.style.overflow = "hidden";
      toggle.setAttribute("aria-expanded", "true");
      sidebar.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-label", "Close navigation");
    } else {
      document.body.style.overflow = "";
      toggle.setAttribute("aria-expanded", "false");
      sidebar.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-label", "Open navigation");
    }
  });

  document.addEventListener("click", (e) => {
    if (
      window.innerWidth < 768 &&
      !sidebar.classList.contains("hidden") &&
      !sidebar.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      sidebar.classList.add("hidden");
      sidebar.classList.remove("mobile-open");
      document.body.style.overflow = "";
      toggle.setAttribute("aria-expanded", "false");
      sidebar.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-label", "Open navigation");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sidebar.classList.contains("hidden")) {
      sidebar.classList.add("hidden");
      sidebar.classList.remove("mobile-open");
      document.body.style.overflow = "";
      toggle.setAttribute("aria-expanded", "false");
      sidebar.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

function renderEmployees() {
  if (!grid) return;

  grid.innerHTML = employees
    .map(
      (emp) => `
        <div class="card-employee group">
            <div class="avatar-container">
                <img src="${emp.avatar}" alt="${emp.name}" class="avatar-img shadow-lg" loading="lazy">
                <div class="absolute bottom-2 right-2 bg-[#44403C] p-2.5 rounded-2xl border-[3px] border-white shadow-xl flex items-center justify-center transform transition-transform group-hover:scale-110">
                    <i class="bi ${emp.icon} text-white text-sm"></i>
                </div>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-1.5 font-outfit tracking-tight">${emp.name}</h3>
            <p class="text-[#A18674] text-[13px] font-bold uppercase tracking-wider mb-5">${emp.role}</p>
            <div class="status-dots">
                <span class="dot bg-[#FACC15]"></span>
                <span class="dot bg-[#22C55E]"></span>
                <span class="dot bg-[#3B82F6]"></span>
                <span class="dot bg-[#F97316]"></span>
            </div>
        </div>
    `,
    )
    .join("");
}

renderEmployees();

function updateClock() {
  const clock = document.querySelector("header span.tabular-nums");
  if (clock) {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("en-US", { hour12: false });
  }
}
setInterval(updateClock, 1000);
updateClock();
