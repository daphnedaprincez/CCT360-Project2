const serviceGrid = document.querySelector("#serviceGrid");
const savedCount = document.querySelector("#savedCount");
const themeToggle = document.querySelector("#themeToggle");
const readMoreBtn = document.querySelector("#readMoreBtn");
const contactForm = document.querySelector("#contactForm");
const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");
const savedList = document.querySelector("#savedList");

const SAVED_KEY = "vera-saved";
const THEME_KEY = "vera-theme";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
  }
}

let savedIds = readStorage(SAVED_KEY, []);

function formatPrice(amount) {
  return "$" + amount.toLocaleString("en-CA");
}
function createCard(service) {
  const number = String(service.id).padStart(2, "0");
  const accent = "accent-" + service.category.toLowerCase();

  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card service-card h-100">
        <div class="service-visual ${accent}">
          <img class="service-img" src="${service.image}" alt="${service.alt}" loading="lazy">
          <span class="service-number">${number}</span>
          <span class="service-tagline">${service.tagline}</span>
        </div>
        <div class="card-body service-body">
          <p class="service-category">${service.category}</p>
          <h3 class="service-title">${service.title}</h3>
          <p class="service-text">${service.description}</p>
          <p class="service-price">From ${formatPrice(service.price)} <span>CAD · starting rate</span></p>
          <div class="service-actions">
            <a class="btn-solid theme-primary btn-sm" href="detail.html">
              Details<span class="visually-hidden"> about ${service.title}</span>
            </a>
            <button type="button" class="btn-outline theme-primary btn-sm save-btn" data-id="${service.id}" aria-pressed="false">
              <span class="save-label">Save</span><span class="visually-hidden"> ${service.title}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderServices(list) {
  serviceGrid.innerHTML = list.map(createCard).join("");
  updateSaveButtons();
}

function updateSavedCount() {
  if (savedCount) {
    savedCount.textContent = savedIds.length;
  }
}

function updateSaveButtons() {
  const buttons = document.querySelectorAll(".save-btn");

  buttons.forEach(function (button) {
    const isSaved = savedIds.includes(Number(button.dataset.id));
    button.setAttribute("aria-pressed", isSaved);
    button.classList.toggle("is-saved", isSaved);
    button.querySelector(".save-label").textContent = isSaved ? "Saved" : "Save";
  });
}

function toggleSaved(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(function (savedId) {
      return savedId !== id;
    });
  } else {
    savedIds.push(id);
  }

  writeStorage(SAVED_KEY, savedIds);
  updateSaveButtons();
  updateSavedCount();
}

function filterServices(category) {
  const list = category === "All"
    ? services
    : services.filter(function (service) {
      return service.category === category;
    });

  renderServices(list);

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.filter === category);
  });

  const status = document.querySelector("#filterStatus");
  status.textContent = "Showing " + list.length + " services";
}
