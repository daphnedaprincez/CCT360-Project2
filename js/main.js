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
