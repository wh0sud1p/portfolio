"use strict";

const beginButton = document.querySelector("#begin-button");
const openGiftButton = document.querySelector("#open-gift-button");
const surpriseScreen = document.querySelector("#surprise-screen");
const birthdayWish = document.querySelector("#birthday-wish");
const skipTypingButton = document.querySelector("#skip-typing-button");
const artPanel = document.querySelector(".art-panel");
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

let selectedDate = null;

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
    window.location.href = "surprise3.html";
  });
}

if (datePickerTrigger && calendarPopover && calendarMonth && dateForm && datePicker && calendarDays && calendarGrid) {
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
  typeBirthdayWish();
}
