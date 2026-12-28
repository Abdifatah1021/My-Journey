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

// An icon from Google's Material Symbols, by its name (fonts.google.com/icons)
function gIcon(name, size) {
  return `<span class="material-symbols-rounded" style="font-size: ${size}px" aria-hidden="true">${name}</span>`;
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
    const common = { division: dept.name, position: "Head of " + dept.name,
                     corner: `<span class="pass-brand" style="font-size: 12px">2023–2024</span>` };
    return [
      pass({ ...common, person: boy, side: "boys", tilt: tilts[i * 2] }),
      pass({ ...common, person: girl, side: "girls", tilt: tilts[i * 2 + 1] }),
    ];
  })
  .join("");

// ---------- 7. Achievements: the badge and the stickers ----------
const best = ACHIEVEMENTS.main;

document.getElementById("badge").innerHTML = `
  ${gIcon("trophy", 96)}
  <strong>${best.title}</strong>
  <span>of the Year · ${best.date}</span>`;

const stickerColours = ["#FFFFFF", "#F6E3FF", "#E3EBFF", "#FFF1C9"];
const stickerTilts = ["-2deg", "1.5deg", "2deg", "-1.5deg"];

document.getElementById("stickers").innerHTML = ACHIEVEMENTS.others
  .map((item, i) => `
    <article class="card sticker" style="background: ${stickerColours[i]}; --tilt: ${stickerTilts[i]}">
      <span class="sticker-icon">${gIcon(item.icon, 30)}</span>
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


// ---------- 9. The intro: a visitor pass, shown on the first visit only ----------
const intro = document.getElementById("intro");
const introHang = document.getElementById("intro-hang");
const introTitle = document.getElementById("intro-title");
const introStatus = document.getElementById("intro-status");
const introBar = document.getElementById("intro-bar");
const introPct = document.getElementById("intro-pct");
const introScan = document.getElementById("intro-scan");
const introCount = document.getElementById("intro-count");
let introTimers = [];

// Stop every timer the intro started
function stopIntroTimers() {
  introTimers.forEach((id) => clearInterval(id));
  introTimers = [];
}

// Move the bar, the number and the red scan line to "p" percent
function showProgress(p) {
  introBar.style.width = p + "%";
  introPct.textContent = p + "%";
  introScan.style.left = p + "%";
  introStatus.textContent =
    p < 35 ? "Checking the guest list…" :
    p < 70 ? "Adding the year’s best moments…" :
             "Scanning the barcode…";
}

// The pass gets its APPROVED stamp, then the page opens after 3 seconds
function stampPass() {
  intro.classList.add("stamped");
  introTitle.textContent = "Pass approved!";
  introStatus.textContent = "Welcome to the Chairman’s year, 2023–2024.";
  let n = 3;
  introCount.textContent = `Opening in ${n}…`;
  introTimers.push(setInterval(() => {
    n -= 1;
    introCount.textContent = n > 0 ? `Opening in ${n}…` : "Opening…";
    if (n <= 0) closeIntro();
  }, 1000));
}

// Play the intro from the start
function playIntro() {
  stopIntroTimers();
  intro.classList.remove("stamped");
  introTitle.textContent = "Printing your visitor pass";
  showProgress(0);

  // restart the drop animation
  introHang.classList.remove("drop");
  void introHang.offsetWidth;
  introHang.classList.add("drop");

  // people who turn animations off get the stamped pass at once
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showProgress(100);
    stampPass();
    return;
  }

  // wait for the pass to drop in (1.1 s), then print from 0 to 100 in about 3 s
  introTimers.push(setTimeout(() => {
    let p = 0;
    const printing = setInterval(() => {
      p += 1;
      showProgress(p);
      if (p >= 100) {
        clearInterval(printing);
        introTimers.push(setTimeout(stampPass, 350));
      }
    }, 30);
    introTimers.push(printing);
  }, 1100));
}

// Close the intro and remember that this visitor has seen it
function closeIntro() {
  stopIntroTimers();
  try { localStorage.setItem("seen-intro", "yes"); } catch (error) {}
  intro.classList.add("leaving");
  document.body.classList.remove("no-scroll");
  setTimeout(() => { intro.hidden = true; }, 500);
}

document.getElementById("intro-skip").addEventListener("click", closeIntro);
document.getElementById("intro-enter").addEventListener("click", closeIntro);
document.getElementById("intro-replay").addEventListener("click", playIntro);

// Show it on the first visit, or when the address ends with ?intro
let seenIntro = false;
try { seenIntro = localStorage.getItem("seen-intro") === "yes"; } catch (error) {}

if (!seenIntro || location.search.includes("intro")) {
  intro.hidden = false;
  document.body.classList.add("no-scroll");
  playIntro();
}
// ---------- 10. Activities: filter buttons and cards ----------
const blobColours = ["#C4B0FF", "#FFD86B", "#9EC0FF", "#FFB3B3"];
const actFilter = document.getElementById("act-filter");
const actsBox = document.getElementById("acts");

// Draw the cards; "kind" is "All", "Compete", "Care" or "Share"
function showActivities(kind) {
  actsBox.innerHTML = ACTIVITIES
    .filter((act) => kind === "All" || act.kind === kind)
    .map((act, i) => `
      <article class="card act" style="animation-delay: ${i * 0.06}s">
        <span class="act-blob" style="background: ${blobColours[ACTIVITIES.indexOf(act) % 4]}">${gIcon(act.icon, 36)}</span>
        <span class="act-kind">${act.kind}</span>
        <h3>${act.name}</h3>
        <p>${act.text}</p>
      </article>`)
    .join("");

  // light up the button that was picked
  actFilter.querySelectorAll(".chip").forEach((chip) => {
    const on = chip.dataset.kind === kind;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on);
  });
}

// One button per kind, plus "All"
actFilter.innerHTML = ["All", "Compete", "Care", "Share"]
  .map((kind) => `<button class="chip" type="button" data-kind="${kind}">${kind}</button>`)
  .join("");

actFilter.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (chip) showActivities(chip.dataset.kind);
});

showActivities("All");


// ---------- 11. Navbar: see-through over the photo, solid after scrolling ----------
const nav = document.querySelector(".nav");

function updateNav() {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();


// ---------- 12. Calendar: one tile per month ----------
document.getElementById("cal").innerHTML = MONTHS
  .map((name, i) => {
    const days = DATES.filter((d) => d.month === i);
    const big = days.some((d) => d.big);
    const kind = big ? "big" : days.length === 0 ? "empty" : "";

    const list = days.length === 0
      ? `<p>No big day</p>`
      : days.map((d) => `
          <div class="day">
            <span class="day-num ${d.big ? "big" : ""}">${d.day}</span>
            <span>${d.title}</span>
          </div>`).join("");

    return `
      <article class="card month ${kind}" style="animation-delay: ${i * 0.04}s">
        <h3>${name}</h3>
        ${list}
      </article>`;
  })
  .join("");


// ---------- 13. Members: polaroids, and a bigger view when tapped ----------
const tapes = ["#F7C531", "#C4B0FF", "#9EC0FF", "#FFB3B3"];
const memberTilts = ["-3deg", "2deg", "-1deg", "3deg", "-2deg", "1deg"];

const formFilter = document.getElementById("form-filter");
const polaroidsBox = document.getElementById("polaroids");
const moreButton = document.getElementById("members-more");
const FIRST_SHOWN = 6;      // how many members show before "View all"
let currentForm = "All";
let showingAll = false;

// Draw the polaroids for the form that is picked
function showMembers() {
  const list = MEMBERS.filter((m) => currentForm === "All" || m.form === currentForm);
  const shown = showingAll ? list : list.slice(0, FIRST_SHOWN);

  polaroidsBox.innerHTML = list.length === 0
    ? `<p class="members-empty">No members from ${currentForm} yet.</p>`
    : shown.map((m) => {
        const i = MEMBERS.indexOf(m); // the member's place in the full list
        return `
          <button class="polaroid" type="button" data-index="${i}" style="--tilt: ${memberTilts[i % 6]}">
            <span class="tape" style="background: ${tapes[i % 4]}"></span>
            <span class="polaroid-photo">${photoOrInitials(m.photo, m.name, m.focus)}</span>
            <strong>${m.name}</strong>
            ${m.nickname ? `<em class="nick">“${m.nickname}”</em>` : ""}
            <small>${m.form}</small>
          </button>`;
      }).join("");

  // the "View all" button: only when there are more members than FIRST_SHOWN
  moreButton.hidden = list.length <= FIRST_SHOWN;
  moreButton.textContent = showingAll ? "Show less" : `View all (${list.length})`;

  // light up the form button that was picked
  formFilter.querySelectorAll(".chip").forEach((chip) => {
    const on = chip.dataset.form === currentForm;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on);
  });
}

// One button per form, plus "All"
formFilter.innerHTML = ["All", "Form 1", "Form 2", "Form 3", "Form 4"]
  .map((form) => `<button class="chip" type="button" data-form="${form}">${form}</button>`)
  .join("");

formFilter.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  currentForm = chip.dataset.form;
  showingAll = false; // a new form starts with the first 6 again
  showMembers();
});

moreButton.addEventListener("click", () => {
  showingAll = !showingAll; // switch between "all" and "first 6"
  showMembers();
  if (!showingAll) document.getElementById("members").scrollIntoView({ behavior: "smooth" });
});

showMembers();

const story = document.getElementById("story");
let lastPolaroid = null;

function openStory(i) {
  const m = MEMBERS[i];
  document.getElementById("story-photo").innerHTML = photoOrInitials(m.photo, m.name, m.focus);
  document.getElementById("story-form").textContent = m.form;
  document.getElementById("story-name").textContent = m.name;
  document.getElementById("story-nick").textContent = m.nickname ? `“${m.nickname}”` : "";
  story.hidden = false;
  document.body.classList.add("no-scroll");
  document.getElementById("story-close").focus();
}

function closeStory() {
  story.hidden = true;
  document.body.classList.remove("no-scroll");
  if (lastPolaroid) lastPolaroid.focus(); // back to the photo that was tapped
}

document.getElementById("polaroids").addEventListener("click", (event) => {
  const polaroid = event.target.closest(".polaroid");
  if (!polaroid) return;
  lastPolaroid = polaroid;
  openStory(Number(polaroid.dataset.index));
});

document.getElementById("story-close").addEventListener("click", closeStory);

// tap the dark area outside the card to close it
story.addEventListener("click", (event) => {
  if (event.target === story) closeStory();
});

// the Esc key closes it too
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !story.hidden) closeStory();
});