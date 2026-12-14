/* ==========================================================================
   Snowfall Advent — Christmas Advent Calendar
   - 31 windows, one per day of December
   - Windows unlock on Dec N; you may never open a window before its day
   - localStorage remembers which windows you've opened, and when
   - A snow-themed sky, string lights, flying Santa & a bossy reindeer
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   Configuration
   -------------------------------------------------------------------------- */

// Map each calendar day to its picture file (extension kept as-is, case ignored).
const IMAGES = {
  1:  "pics/1.jpg",
  2:  "pics/2.png",
  3:  "pics/3.png",
  4:  "pics/4.png",
  5:  "pics/5.png",
  6:  "pics/6.png",
  7:  "pics/7.png",
  8:  "pics/8.png",
  9:  "pics/9.jpg",
  10: "pics/10.jpg",
  11: "pics/11.jpg",
  12: "pics/12.png",
  13: "pics/13.png",
  14: "pics/14.png",
  15: "pics/15.png",
  16: "pics/16.png",
  17: "pics/17.png",
  18: "pics/18.png",
  19: "pics/19.png",
  20: "pics/20.png",
  21: "pics/21.jpg",
  22: "pics/22.jpg",
  23: "pics/23.jpg",
  24: "pics/24.jpg",
  25: "pics/25.jpg",
  26: "pics/26.JPG",
  27: "pics/27.JPG",
  28: "pics/28.JPG",
  29: "pics/29.PNG",
  30: "pics/30.JPG",
  31: "pics/31.JPG",
};

const TOTAL_DAYS = 31;
const UNLOCK_YEAR = 2026; // every window stays open from Jan 1, 2027 onward
const STORAGE_KEY = "snowfallAdvent.v1";

/* --------------------------------------------------------------------------
   localStorage tracking
   -------------------------------------------------------------------------- */

const store = {
  data: {},

  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      this.data = {};
    }
  },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
  },

  get(day) {
    return this.data[day] || null;
  },

  markOpened(day) {
    const now = new Date().toISOString();
    const existing = this.data[day];
    this.data[day] = {
      opened: true,
      firstOpened: existing ? existing.firstOpened : now,
      lastViewed: now,
    };
    this.save();
  },

  reset() {
    this.data = {};
    this.save();
  },
};

store.load();

/* --------------------------------------------------------------------------
   Unlock logic
   A window N may be opened on Dec N or later. After Dec 31, UNLOCK_YEAR,
   all windows stay open forever.
   -------------------------------------------------------------------------- */

function isUnlocked(day) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1-12
  const date = now.getDate();

  if (year > UNLOCK_YEAR) return true; // all windows open after Dec 31, 2026
  return month === 12 && date >= day;
}

function isToday(day) {
  const now = new Date();
  return now.getMonth() + 1 === 12 && now.getDate() === day;
}

function formatMonthDay(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

/* --------------------------------------------------------------------------
   DOM references
   -------------------------------------------------------------------------- */

const calendarEl = document.getElementById("calendar");
const todayBadge = document.getElementById("todayBadge");
const garlandEl = document.getElementById("garland");
const snowCanvas = document.getElementById("snow");
const resetBtn = document.getElementById("resetBtn");

const noOverlay = document.getElementById("noOverlay");
const noBubble = document.getElementById("noBubble");

const photoOverlay = document.getElementById("photoOverlay");
const photoImg = document.getElementById("photoImg");

const santaFlight = document.getElementById("santaFlight");

/* --------------------------------------------------------------------------
   String lights
   -------------------------------------------------------------------------- */

function buildGarland() {
  const colors = ["#ff4d4d", "#ffd166", "#4dd2ff", "#7CFC00", "#ff7bd5"];
  const count = window.innerWidth < 560 ? 14 : 24;
  const frag = document.createDocumentFragment();

  const wire = document.createElement("div");
  wire.className = "wire";
  frag.appendChild(wire);

  for (let i = 0; i < count; i++) {
    const bulb = document.createElement("span");
    bulb.className = "bulb";
    bulb.style.color = colors[i % colors.length];
    frag.appendChild(bulb);
  }
  garlandEl.appendChild(frag);
}

/* --------------------------------------------------------------------------
   Calendar grid
   -------------------------------------------------------------------------- */

function statusText(day) {
  const record = store.get(day);
  if (record && record.opened) {
    return `✔ Opened on ${formatMonthDay(record.firstOpened)}`;
  }
  if (isUnlocked(day)) {
    return "✨ Click to open!";
  }
  return `🔒 Unlocks Dec ${day}`;
}

function refreshDoor(day, doorEl) {
  const statusEl = doorEl.querySelector(".status");
  if (statusEl) statusEl.textContent = statusText(day);

  const record = store.get(day);
  doorEl.classList.toggle("opened", Boolean(record && record.opened));
  doorEl.classList.toggle("locked", !isUnlocked(day));
  doorEl.classList.toggle("today", isToday(day));
  doorEl.setAttribute(
    "aria-label",
    `Window ${day}${isUnlocked(day) ? "" : " (locked until Dec " + day + ")"}`
  );
}

function buildCalendar() {
  for (let day = 1; day <= TOTAL_DAYS; day++) {
    const door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.dataset.day = String(day);

    door.innerHTML = `
      <span class="frame">
        <span class="glass">
          <span class="muntin h"></span>
          <span class="muntin v"></span>
        </span>
      </span>
      <span class="ribbon">${day}</span>
      <span class="status"></span>
    `;

    door.addEventListener("click", () => onDoorClick(day, door));
    calendarEl.appendChild(door);
    refreshDoor(day, door);
  }
}

function refreshAllDoors() {
  calendarEl.querySelectorAll(".door").forEach((doorEl) => {
    refreshDoor(Number(doorEl.dataset.day), doorEl);
  });
}

function updateTodayBadge() {
  const now = new Date();
  const openable = [];
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    if (isUnlocked(d)) openable.push(d);
  }
  const monthName = now.toLocaleDateString(undefined, { month: "long" });
  todayBadge.textContent =
    openable.length === TOTAL_DAYS
      ? `🎄 All 31 windows are open — enjoy the magic! ❄️`
      : `❄️ Today is ${monthName} ${now.getDate()} — windows 1–${openable[openable.length - 1]} are open! ✨`;
}

/* --------------------------------------------------------------------------
   Door interactions
   -------------------------------------------------------------------------- */

let currentDay = null;
let currentDoor = null;

function onDoorClick(day, doorEl) {
  if (doorEl.classList.contains("opening")) return; // animation in progress

  if (!isUnlocked(day)) {
    reindeerNo(day);
    return;
  }

  currentDay = day;
  currentDoor = doorEl;

  // 1. The window slowly swings open
  doorEl.classList.add("opening");

  // 2. Then the photo emerges from the window and grows to full height
  setTimeout(() => showPhoto(day, doorEl), 650);
}

/* --------------------------------------------------------------------------
   Photo viewer — the picture starts super small inside the window and
   slowly grows to a modal at full screen height. Clicking shrinks it back.
   -------------------------------------------------------------------------- */

function showPhoto(day, doorEl) {
  store.markOpened(day);
  refreshDoor(day, doorEl);

  photoImg.alt = `Christmas picture for day ${day}`;
  photoImg.src = IMAGES[day];
  photoOverlay.hidden = false;
  photoOverlay.classList.remove("closing");
  document.body.style.overflow = "hidden";

  const start = () => {
    const iRect = photoImg.getBoundingClientRect();
    const dRect = doorEl.getBoundingClientRect();

    // Scale/translate so the picture visually sits inside the window first
    const s =
      Math.min(dRect.width / iRect.width, dRect.height / iRect.height) * 0.85;
    const dx = dRect.left + dRect.width / 2 - (iRect.left + iRect.width / 2);
    const dy = dRect.top + dRect.height / 2 - (iRect.top + iRect.height / 2);

    photoImg.style.transition = "none";
    photoImg.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
    photoImg.style.opacity = "0.35";

    // …then slowly grow to fill the screen
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        photoImg.style.transition =
          "transform 1.15s cubic-bezier(.22, .9, .3, 1), opacity .6s ease";
        photoImg.style.transform = "none";
        photoImg.style.opacity = "1";
      })
    );
  };

  if (photoImg.complete) {
    start();
  } else {
    photoImg.onload = start;
  }
}

function closePhoto() {
  if (photoOverlay.hidden || !currentDoor) return;

  const iRect = photoImg.getBoundingClientRect();
  const dRect = currentDoor.getBoundingClientRect();

  const s =
    Math.min(dRect.width / iRect.width, dRect.height / iRect.height) * 0.85;
  const dx = dRect.left + dRect.width / 2 - (iRect.left + iRect.width / 2);
  const dy = dRect.top + dRect.height / 2 - (iRect.top + iRect.height / 2);

  // Slowly shrink back into the window
  photoImg.style.transition =
    "transform .9s cubic-bezier(.5, 0, .2, 1), opacity .9s ease";
  photoImg.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
  photoImg.style.opacity = "0";
  photoOverlay.classList.add("closing");

  const doorEl = currentDoor;
  const day = currentDay;

  setTimeout(() => {
    photoOverlay.hidden = true;
    photoOverlay.classList.remove("closing");
    photoImg.src = "";
    document.body.style.overflow = "";
    doorEl.classList.remove("opening");
    currentDay = null;
    currentDoor = null;
    refreshDoor(day, doorEl);
  }, 950);
}

photoOverlay.addEventListener("click", closePhoto);

/* --------------------------------------------------------------------------
   "No no no" reindeer — rises slowly from the bottom, shakes its head,
   then fades away
   -------------------------------------------------------------------------- */

let noTimer = null;

function reindeerNo(day) {
  noBubble.innerHTML =
    `No no no!<small>Window ${day} unlocks on Dec ${day} — be patient, elf-ish! 🎄</small>`;

  noOverlay.classList.add("show");

  clearTimeout(noTimer);
  noTimer = setTimeout(() => {
    noOverlay.classList.remove("show");
  }, 2600);
}

/* --------------------------------------------------------------------------
   Flying Santa & reindeer — a small team flits across the sky now and then
   -------------------------------------------------------------------------- */

function scheduleSantaFlight() {
  const delay = 2500 + Math.random() * 20000; // first pass soon, then random

  setTimeout(() => {
    const toRight = Math.random() < 0.5;
    santaFlight.classList.add(toRight ? "flying-right" : "flying-left");

    const onEnd = () => {
      santaFlight.classList.remove("flying-right", "flying-left");
      santaFlight.removeEventListener("animationend", onEnd);
      scheduleSantaFlight();
    };
    santaFlight.addEventListener("animationend", onEnd);
  }, delay);
}

/* --------------------------------------------------------------------------
   Falling snow
   -------------------------------------------------------------------------- */

function initSnow() {
  const ctx = snowCanvas.getContext("2d");
  let W = 0;
  let H = 0;
  let flakes = [];

  function resize() {
    W = snowCanvas.width = window.innerWidth;
    H = snowCanvas.height = window.innerHeight;
  }

  function makeFlake(randomY) {
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -8,
      r: 0.8 + Math.random() * 2.4,
      speed: 0.4 + Math.random() * 1.1,
      drift: 0.3 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.55,
    };
  }

  function populate() {
    const target = Math.min(220, Math.floor(W / 7));
    flakes = [];
    for (let i = 0; i < target; i++) flakes.push(makeFlake(true));
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.speed;
      f.x += Math.sin(f.phase) * f.drift;

      if (f.y > H + 8) {
        Object.assign(f, makeFlake(false));
      }
      if (f.x > W + 8) f.x = -8;
      if (f.x < -8) f.x = W + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244, 249, 255, ${f.opacity})`;
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => {
    resize();
    populate();
  });

  resize();
  populate();
  tick();
}

/* --------------------------------------------------------------------------
   Reset
   -------------------------------------------------------------------------- */

resetBtn.addEventListener("click", () => {
  const ok = confirm(
    "Reset the calendar? All windows will be locked again until their day comes around (and your 'opened on' labels will disappear)."
  );
  if (!ok) return;
  store.reset();
  refreshAllDoors();
  updateTodayBadge();
});

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

buildGarland();
buildCalendar();
updateTodayBadge();
initSnow();
scheduleSantaFlight();
