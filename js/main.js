// ---------- 1. Name tag under the portrait ----------
document.getElementById("chairman-name").textContent = SITE.chairmanName;
document.getElementById("chairman-term").textContent = "Chairman · " + SITE.term;

// ---------- 1b. The four highlights ----------
const glance = document.getElementById("glance");

glance.innerHTML = GLANCE.map((item) => {
  const gold = item.gold ? "gold" : "";
  return `
    <div class="stat">
      <span class="stat-icon ${gold}">${icon(item.icon, 24)}</span>
      <div>
        <div class="stat-big ${gold}">${item.big}</div>
        <div class="stat-small">${item.small}</div>
      </div>
    </div>`;
}).join("");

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
// ---------- 4. The Chairman's message ----------
const messageSection = document.getElementById("message");
const messageToggle = document.getElementById("m-toggle");

// Fill in the text from data.js
document.getElementById("m-opening").textContent = MESSAGE.opening;
document.getElementById("m-preview").textContent = MESSAGE.paragraphs[0];
document.getElementById("m-name").textContent = SITE.chairmanName;
document.getElementById("m-term").textContent = SITE.term;

// Every paragraph, each one appearing a little after the one before
document.getElementById("m-full").innerHTML = MESSAGE.paragraphs
  .map((text, i) => `<p style="animation-delay: ${0.35 + i * 0.15}s">${text}</p>`)
  .join("");

function setMessage(open) {
  messageSection.classList.toggle("open", open);
  messageToggle.setAttribute("aria-expanded", open);
  messageToggle.innerHTML = open
    ? `Show less ${icon("chevronUp")}`
    : `Read more ${icon("chevronDown")}`;
}

setMessage(false); // start closed

messageToggle.addEventListener("click", () => {
  const isOpen = messageSection.classList.contains("open");
  setMessage(!isOpen);

  // After closing, scroll back to the top of the message
  if (isOpen) {
    messageSection.scrollIntoView({ behavior: "smooth" });
  }
});

// ---------- 5. Helpers: used for the team now, and the members later ----------

// "Amina Ali Hassan" → "AA"
function initials(name) {
  return name
    .split(" ")
    .filter((word) => word !== "")
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

// A photo if there is one, otherwise the person's initials
function photoOrInitials(photo, name) {
  if (photo) {
    return `<img src="${photo}" alt="${name}" loading="lazy">`;
  }
  return `<span class="initials">${initials(name)}</span>`;
}

// ---------- 6. The team ----------

// The Chairlady
document.getElementById("chairlady").innerHTML = `
  <div class="photo-box chairlady-photo">${photoOrInitials(CHAIRLADY.photo, CHAIRLADY.name)}</div>
  <div class="chairlady-text">
    <span class="tag-gold">Chairlady</span>
    <strong>${CHAIRLADY.name}</strong>
    <p>${CHAIRLADY.text}</p>
  </div>`;

// One card for one head
function headCard(head) {
  const dept = DEPARTMENTS[head.dept];
  return `
    <article class="card head-card ${head.dept === "heads" ? "head-lead" : ""}">
      <div class="photo-box head-photo">${photoOrInitials(head.photo, head.name)}</div>
      <div class="head-body">
        <span class="head-dept">${icon(dept.icon, 16)} Head of ${dept.name}</span>
        <strong>${head.name}</strong>
        <p>${dept.job}</p>
      </div>
    </article>`;
}

// Both sides, each with its row of five cards
// As many columns as the longest side has heads (6 boys, 5 girls → 6),
// so every card is the same size on both rows.
const columns = Math.max(HEADS.boys.length, HEADS.girls.length);
const sides = [
  { label: "Boys' side",  heads: HEADS.boys },
  { label: "Girls' side", heads: HEADS.girls },
];

document.getElementById("heads").innerHTML = sides
  .map((side) => `
    <div class="heads-side">
      <p class="side-label">${side.label}</p>
      <div class="heads-grid" style="--cols: ${columns}">
        ${side.heads.map(headCard).join("")}
      </div>
    </div>`)
  .join("");