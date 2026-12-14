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