// ---------- 1. Subtitle (from Day 1) ----------
const subtitle = document.getElementById("subtitle");
subtitle.textContent = "The Chairman's Year · " + SITE.chairmanYear;

// ---------- 2. Build the navbar links from data.js ----------
const navLinks = document.getElementById("nav-links");

let linksHTML = "";
for (const link of NAV_LINKS) {
  linksHTML += `<a class="nav-link" href="${link.href}">${icon(link.icon)}${link.label}</a>`;
}
navLinks.innerHTML = linksHTML;

// ---------- 3. Phone menu: open and close ----------
const toggle = document.getElementById("nav-toggle");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle.innerHTML = icon(open ? "x" : "menu", 20);
}

setMenu(false); // start closed, with the menu icon

toggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("open");
  setMenu(!isOpen);
});

// Close the menu after tapping a link
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});