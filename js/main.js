// ---------- 1. Helpers (used by every section below) ----------

// "Amina Ali Hassan" → "AA"
function initials(name) {
  return name
    .split(" ")
    .filter((word) => word !== "")
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

// A photo if there is one, otherwise the person's initials.
// "focus" (optional) says which part of the photo to keep, e.g. "50% 10%".
function photoOrInitials(photo, name, focus) {
  if (photo) {
    const position = focus ? `style="object-position: ${focus}"` : "";
    return `<img class="face" src="${photo}" alt="${name}" loading="lazy" ${position}>`;
  }
  return `<span class="initials">${initials(name)}</span>`;
}

// ---------- 2. Navbar links from data.js ----------
const navLinks = document.getElementById("nav-links");

navLinks.innerHTML = NAV_LINKS
  .map((link) => `<a class="nav-link" href="${link.href}">${link.label}</a>`)
  .join("");

// ---------- 3. Phone menu: open and close ----------
const toggle = document.getElementById("nav-toggle");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle.innerHTML = icon(open ? "x" : "menu", 20);
}

setMenu(false); // start closed

toggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// ---------- 4. Name under the portrait ----------
document.getElementById("chairman-name").textContent = SITE.chairmanName;

// ---------- 5. The Chairman's message ----------
const messageSection = document.getElementById("message");
const messageToggle = document.getElementById("m-toggle");

document.getElementById("m-name").textContent = SITE.chairmanName;
document.getElementById("m-opening").textContent = "“" + MESSAGE.opening + "”";
document.getElementById("m-preview").textContent = MESSAGE.paragraphs[0];
document.getElementById("m-full").innerHTML = MESSAGE.paragraphs
  .map((text, i) => `<p style="animation-delay: ${0.2 + i * 0.15}s">${text}</p>`)
  .join("");

function setMessage(open) {
  messageSection.classList.toggle("open", open);
  messageToggle.setAttribute("aria-expanded", open);
  messageToggle.innerHTML = open
    ? `Show less ${icon("chevronUp")}`
    : `Read the whole message ${icon("chevronDown")}`;
}

setMessage(false);

messageToggle.addEventListener("click", () => {
  const isOpen = messageSection.classList.contains("open");
  setMessage(!isOpen);
  if (isOpen) messageSection.scrollIntoView({ behavior: "smooth" });
});

// ---------- 6. The team: one ID pass per leader ----------

// The department's own image if it has one, otherwise its white line icon
function deptIcon(dept) {
  return dept.image
    ? `<img class="dept-img" src="${dept.image}" alt="">`
    : icon(dept.icon, 22);
}

// One pass. "person" needs name and photo; the rest describes the pass.
function pass({ person, division, position, side, corner, big, tilt }) {
  return `
    <article class="pass ${side} ${big ? "pass-lg" : ""}" style="--tilt: ${tilt}">
      <span class="pass-stripe" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <span class="pass-slot" aria-hidden="true"></span>
      <div class="pass-top">
        <span class="pass-brand">Science Club <b>Pass</b></span>
        ${corner}
      </div>
      <div class="pass-body">
        <div class="pass-photo">
          ${photoOrInitials(person.photo, person.name, person.focus)}
          <img class="pass-stamp" src="media/logo.png" alt="">
        </div>
        <dl class="pass-info">
          <dt>Name:</dt><dd>${person.name}</dd>
          <dt>Division:</dt><dd>${division}</dd>
          <dt>Position:</dt><dd>${position}</dd>
        </dl>
      </div>
      <div class="pass-foot">
        <span class="pass-code" aria-hidden="true"></span>
        <span>${side === "boys" ? "Boys’ side" : "Girls’ side"}</span>
      </div>
    </article>`;
}

// The two leaders, on big passes
const headOfHeads = HEADS.boys.find((head) => head.dept === "heads");

document.getElementById("leaders").innerHTML =
  pass({ person: CHAIRLADY, division: "Leadership", position: "Chairlady", side: "girls",
         corner: `<span class="pass-brand" style="font-size: 12px">2023–2024</span>`, big: true, tilt: "-1.5deg" }) +
  pass({ person: headOfHeads, division: "All departments", position: "Head of Heads", side: "boys",
         corner: `<span class="pass-brand" style="font-size: 12px">2023–2024</span>`, big: true, tilt: "1.5deg" });

// Then each department: the boy's pass, then the girl's pass
const order = ["sessions", "ict", "exams", "finance", "experiments"];
const tilts = ["-2deg", "1.5deg", "1deg", "-1deg", "-1deg", "2deg", "2deg", "-2deg", "-1.5deg", "1deg"];

document.getElementById("passes").innerHTML = order
  .flatMap((key, i) => {
    const dept = DEPARTMENTS[key];
    const boy = HEADS.boys.find((head) => head.dept === key);
    const girl = HEADS.girls.find((head) => head.dept === key);
    const common = { division: dept.name, position: "Head of " + dept.name, corner: deptIcon(dept) };
    return [
      pass({ ...common, person: boy, side: "boys", tilt: tilts[i * 2] }),
      pass({ ...common, person: girl, side: "girls", tilt: tilts[i * 2 + 1] }),
    ];
  })
  .join("");

// ---------- 7. Achievements: the badge and the stickers ----------
const best = ACHIEVEMENTS.main;

document.getElementById("badge").innerHTML = `
  ${icon("trophy", 64)}
  <strong>${best.title}</strong>
  <span>of the Year · ${best.date}</span>`;

const stickerColours = ["#FFFFFF", "#F6E3FF", "#E3EBFF", "#FFF1C9"];
const stickerTilts = ["-2deg", "1.5deg", "2deg", "-1.5deg"];

document.getElementById("stickers").innerHTML = ACHIEVEMENTS.others
  .map((item, i) => `
    <article class="card sticker" style="background: ${stickerColours[i]}; --tilt: ${stickerTilts[i]}">
      ${icon(item.icon, 30)}
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>`)
  .join("");

// ---------- 8. Goals: colour tiles ----------
const goalColours = ["#7B45F0", "#5B2BC4", "#3A22A8"];

document.getElementById("goals-grid").innerHTML = GOALS
  .map((goal, i) => `
    <li class="card goal" style="background: ${goalColours[i % 3]}">
      <span class="goal-num">${i + 1}</span>
      <div>
        <span class="goal-status">${STATUS_LABELS[goal.status]}</span>
        <h3>${goal.title}</h3>
        <p>${goal.text}</p>
      </div>
    </li>`)
  .join("");

const achieved = GOALS.filter((goal) => goal.status === "done").length;
document.getElementById("goals-count").textContent = `${achieved} of ${GOALS.length} goals achieved`;