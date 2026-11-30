
"use strict";

const beginButton = document.querySelector("#begin-button");
const openGiftButton = document.querySelector("#open-gift-button");
const surpriseScreen = document.querySelector("#surprise-screen");
const birthdayWish = document.querySelector("#birthday-wish");
const skipTypingButton = document.querySelector("#skip-typing-button");
const artPanel = document.querySelector(".art-panel");
const balloonLayer = document.querySelector("#balloon-layer");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const dateForm = document.querySelector("#date-form");
const datePicker = document.querySelector("#date-picker");
const datePickerTrigger = document.querySelector("#date-picker-trigger");
const datePickerLabel = document.querySelector("#date-picker-label");
const calendarPopover = document.querySelector("#calendar-popover");
const calendarMonth = document.querySelector("#calendar-month");
const calendarDays = document.querySelector("#calendar-days");
const calendarGrid = document.querySelector("#calendar-grid");
const dateFeedback = document.querySelector("#date-feedback");
const errorDialog = document.querySelector("#date-error-dialog");
const closeErrorDialogButton = document.querySelector("#close-error-dialog");
const calendarYear = new Date().getFullYear();
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const balloonColors = ["pink", "rose", "peach", "white"];

let selectedDate = null;

function createBalloon(celebration = false) {
  const balloon = document.createElement("span");
  const body = document.createElement("span");
  const string = document.createElement("span");
  const drift = Math.round(Math.random() * 100 - 50);

  balloon.className = `balloon balloon--${balloonColors[Math.floor(Math.random() * balloonColors.length)]}`;
  if (celebration) {
    balloon.classList.add("balloon--celebration");
  }
  balloon.setAttribute("aria-hidden", "true");
  balloon.style.setProperty("--balloon-left", `${Math.random() * 96}%`);
  balloon.style.setProperty(
    "--balloon-duration",
    `${celebration ? 5 + Math.random() * 3 : 18 + Math.random() * 14}s`,
  );
  balloon.style.setProperty(
    "--balloon-delay",
    celebration ? `${Math.random() * 0.8}s` : `${-Math.random() * 28}s`,
  );
  balloon.style.setProperty(
    "--balloon-size",
    celebration ? `${0.8 + Math.random() * 0.65}` : `${0.65 + Math.random() * 0.55}`,
  );
  balloon.style.setProperty("--balloon-drift-mid", `${drift}px`);
  balloon.style.setProperty("--balloon-drift-end", `${-drift * 0.55}px`);

  body.className = "balloon__body";
  string.className = "balloon__string";
  balloon.append(body, string);

  if (celebration) {
    if (prefersReducedMotion) {
      window.setTimeout(() => balloon.remove(), 3200);
    } else {
      balloon.addEventListener("animationend", () => balloon.remove(), { once: true });
    }
  }

  return balloon;
}

function createFloatingDetail(symbol, type, celebration = false) {
  const detail = document.createElement("span");
  detail.className = `floating-detail floating-detail--${type}`;
  detail.textContent = symbol;
  detail.setAttribute("aria-hidden", "true");
  detail.style.setProperty("--balloon-left", `${Math.random() * 96}%`);
  detail.style.setProperty(
    "--balloon-duration",
    `${celebration ? 4 + Math.random() * 3 : 16 + Math.random() * 12}s`,
  );
  detail.style.setProperty(
    "--balloon-delay",
    celebration ? `${Math.random() * 0.7}s` : `${-Math.random() * 22}s`,
  );
  detail.style.setProperty("--balloon-drift-mid", `${Math.round(Math.random() * 90 - 45)}px`);
  detail.style.setProperty("--balloon-drift-end", `${Math.round(Math.random() * 70 - 35)}px`);

  if (celebration) {
    detail.classList.add("floating-detail--celebration");
    if (prefersReducedMotion) {
      window.setTimeout(() => detail.remove(), 3200);
    } else {
      detail.addEventListener("animationend", () => detail.remove(), { once: true });
    }
  }

  return detail;
}

function createFallingParticle(symbol, type) {
  const particle = document.createElement("span");
  particle.className = `falling-particle falling-particle--${type}`;
  particle.textContent = symbol;
  particle.setAttribute("aria-hidden", "true");
  particle.style.setProperty("--fall-left", `${Math.random() * 96}%`);
  particle.style.setProperty("--fall-duration", `${5.8 + Math.random() * 2.2}s`);
  particle.style.setProperty("--fall-delay", `${Math.random() * 0.45}s`);
  particle.style.setProperty("--fall-drift", `${Math.round(Math.random() * 140 - 70)}px`);
  particle.style.setProperty("--fall-rotation", `${Math.round(Math.random() * 720 - 360)}deg`);
  particle.addEventListener("animationend", () => particle.remove(), { once: true });

  return particle;
}

function releaseCelebration() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 30; index += 1) {
    fragment.append(createBalloon(true));
  }

  for (let index = 0; index < 9; index += 1) {
    fragment.append(createFloatingDetail(index % 2 === 0 ? "♡" : "✦", index % 2 === 0 ? "heart" : "sparkle", true));
  }

  for (let index = 0; index < 20; index += 1) {
    fragment.append(createFallingParticle("🌹", "rose"));
    fragment.append(createFallingParticle("♥", "heart"));
  }

  const confettiColors = ["#e8a5b8", "#f3c6b6", "#d8b4d8", "#f7e0c8", "#c87992", "#fff6ee"];
  for (let index = 0; index < 36; index += 1) {
    const confetti = document.createElement("span");
    confetti.className = "confetti-particle";
    confetti.setAttribute("aria-hidden", "true");
    confetti.style.setProperty("--confetti-left", `${Math.random() * 100}%`);
    confetti.style.setProperty("--confetti-size", `${7 + Math.random() * 7}px`);
    confetti.style.setProperty("--confetti-color", confettiColors[index % confettiColors.length]);
    confetti.style.setProperty("--confetti-duration", `${3.4 + Math.random() * 2.4}s`);
    confetti.style.setProperty("--confetti-delay", `${Math.random() * 0.8}s`);
    confetti.style.setProperty("--confetti-drift", `${Math.round(Math.random() * 160 - 80)}px`);
    confetti.style.setProperty("--confetti-rotate", `${Math.round(Math.random() * 900 - 450)}deg`);
    confetti.addEventListener("animationend", () => confetti.remove(), { once: true });
    fragment.append(confetti);
  }

  balloonLayer.append(fragment);
}

function typeBirthdayWish() {
  if (!birthdayWish) {
    return;
  }

  const paragraphs = Array.from(birthdayWish.querySelectorAll("p"));
  const words = paragraphs.map((paragraph) => paragraph.textContent.match(/\S+\s*/gu) || []);
  const fullParagraphs = words.map((paragraphWords) => paragraphWords.join(""));

  paragraphs.forEach((paragraph) => {
    paragraph.textContent = "";
  });

  let paragraphIndex = 0;
  let wordIndex = 0;
  let typingSkipped = false;
  const typingDelay = prefersReducedMotion ? 10 : 24;

  function typeNextWord() {
    if (typingSkipped) {
      return;
    }

    while (paragraphIndex < paragraphs.length && wordIndex >= words[paragraphIndex].length) {
      paragraphIndex += 1;
      wordIndex = 0;
    }

    if (paragraphIndex >= paragraphs.length) {
      birthdayWish.classList.remove("birthday-wish--typing");
      if (skipTypingButton) skipTypingButton.hidden = true;
      return;
    }

    const word = words[paragraphIndex][wordIndex];
    paragraphs[paragraphIndex].textContent += word;
    wordIndex += 1;

    const sentencePause = /[.!?]\s*$/.test(word) ? typingDelay * 3 : typingDelay;
    window.setTimeout(typeNextWord, sentencePause);
  }

  birthdayWish.classList.add("birthday-wish--typing");
  if (skipTypingButton) {
    skipTypingButton.hidden = false;
    skipTypingButton.addEventListener("click", () => {
      typingSkipped = true;
      paragraphs.forEach((paragraph, index) => {
        paragraph.textContent = fullParagraphs[index];
      });
      birthdayWish.classList.remove("birthday-wish--typing");
      skipTypingButton.hidden = true;
    }, { once: true });
  }
  typeNextWord();
}

for (let index = 0; index < 8; index += 1) {
  balloonLayer.append(createBalloon());
}

for (let index = 0; index < 5; index += 1) {
  balloonLayer.append(createFloatingDetail(index % 2 === 0 ? "♡" : "✧", index % 2 === 0 ? "heart" : "sparkle"));
}

function renderCalendarDays(month) {
  const firstWeekday = new Date(calendarYear, month, 1).getDay();
  const daysInMonth = new Date(calendarYear, month + 1, 0).getDate();
  const monthName = calendarMonth.options[calendarMonth.selectedIndex].textContent;
  const cellsInCalendar = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  calendarGrid.replaceChildren();
  calendarDays.hidden = false;

  for (let cell = 0; cell < cellsInCalendar; cell += 1) {
    const day = cell - firstWeekday + 1;

    if (day < 1 || day > daysInMonth) {
      const emptyCell = document.createElement("span");
      emptyCell.className = "calendar__empty-day";
      emptyCell.setAttribute("aria-hidden", "true");
      calendarGrid.append(emptyCell);
      continue;
    }

    const dayButton = document.createElement("button");
    dayButton.className = "calendar__day";
    dayButton.type = "button";
    dayButton.textContent = String(day);
    dayButton.setAttribute(
      "aria-label",
      new Intl.DateTimeFormat(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(calendarYear, month, day)),
    );
    dayButton.setAttribute(
      "aria-pressed",
      String(selectedDate?.month === month && selectedDate?.day === day),
    );

    dayButton.addEventListener("click", () => {
      selectedDate = { month, day };
      datePickerLabel.textContent = `${day} ${monthName}`;
      dateFeedback.textContent = "";
      calendarPopover.hidden = true;
      datePickerTrigger.setAttribute("aria-expanded", "false");
      datePickerTrigger.focus();
    });

    calendarGrid.append(dayButton);
  }
}

function openCalendar() {
  calendarPopover.hidden = false;
  datePickerTrigger.setAttribute("aria-expanded", "true");

  if (selectedDate) {
    calendarMonth.value = String(selectedDate.month);
    renderCalendarDays(selectedDate.month);
  }

  window.requestAnimationFrame(() => calendarMonth.focus());
}

function closeCalendar(restoreFocus) {
  calendarPopover.hidden = true;
  datePickerTrigger.setAttribute("aria-expanded", "false");

  if (restoreFocus) {
    datePickerTrigger.focus();
  }
}

if (beginButton) {
  beginButton.addEventListener("click", () => {
    window.location.href = "date1.html";
  });
}

if (openGiftButton) {
  openGiftButton.addEventListener("click", () => {
    window.location.href = "surprise3.html?playPrompt=1";
  });
}

if (datePickerTrigger && calendarPopover && calendarMonth && dateForm) {
  datePickerTrigger.addEventListener("click", () => {
    dateFeedback.textContent = "";

    if (calendarPopover.hidden) {
      openCalendar();
    } else {
      closeCalendar(false);
    }
  });

  calendarMonth.addEventListener("change", () => {
    if (calendarMonth.value === "") {
      selectedDate = null;
      datePickerLabel.textContent = "Choose a date";
      calendarDays.hidden = true;
      calendarGrid.replaceChildren();
      return;
    }

    selectedDate = null;
    datePickerLabel.textContent = "Choose a day";
    dateFeedback.textContent = "";
    renderCalendarDays(Number(calendarMonth.value));
  });

  document.addEventListener("pointerdown", (event) => {
    if (!calendarPopover.hidden && !datePicker.contains(event.target)) {
      closeCalendar(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !calendarPopover.hidden) {
      closeCalendar(true);
    }
  });

  dateForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!selectedDate) {
      dateFeedback.textContent = "Choose a month and day from the calendar first.";
      openCalendar();
      return;
    }

    if (selectedDate.month === 3 && selectedDate.day === 29) {
      window.location.href = "unlocked2.html";
      return;
    }

    errorDialog.showModal();
  });
}

if (closeErrorDialogButton && errorDialog) {
  closeErrorDialogButton.addEventListener("click", () => {
    errorDialog.close();
  });

  errorDialog.addEventListener("close", () => {
    datePickerTrigger.focus();
  });
}

if (feedbackForm && feedbackStatus) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(feedbackForm);
    const rating = formData.get("rating");
    const message = String(formData.get("message") || "").trim();

    if (typeof rating !== "string") {
      feedbackStatus.textContent = "Please choose a star rating before sending.";
      return;
    }

    const subject = "Birthday surprise feedback";
    const body = `Rating: ${rating}/5\n\nMessage:\n${message || "(No message provided)"}`;
    const mailtoUrl = `mailto:sudipburman01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    feedbackStatus.textContent = "Your email app is opening with your feedback. Press Send there to share it.";
    window.location.href = mailtoUrl;
  });
}

if (surpriseScreen && artPanel) {
  artPanel.classList.add("art-panel--opening");
  releaseCelebration();
  typeBirthdayWish();

}

if (artPanel && !prefersReducedMotion) {
  const artwork = artPanel.querySelector(".artwork");
  if (artwork) {
    artPanel.addEventListener("pointermove", (event) => {
      const rect = artPanel.getBoundingClientRect();
      const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
      artwork.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });
    artPanel.addEventListener("pointerleave", () => {
      artwork.style.transform = "";
    });
  }
}
