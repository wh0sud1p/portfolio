"use strict";

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// Navbar Scroll & Active Section Highlight
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  }

  const scrollPos = window.scrollY + 140;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
    if (matchingLink) {
      matchingLink.classList.toggle("active", scrollPos >= top && scrollPos < top + height);
    }
  });
});

// Scroll Reveal via IntersectionObserver
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Project Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Birthday Project Preview Dialog
const birthdayProjectLink = document.getElementById("birthday-project-link");
const projectGate = document.getElementById("project-gate");
const closeProjectGate = document.getElementById("close-project-gate");
const openBirthdayProject = document.getElementById("open-birthday-project");

if (birthdayProjectLink && projectGate && closeProjectGate && openBirthdayProject) {
  birthdayProjectLink.addEventListener("click", (event) => {
    event.preventDefault();
    projectGate.showModal();
  });

  closeProjectGate.addEventListener("click", () => projectGate.close());

  openBirthdayProject.addEventListener("click", () => {
    window.location.href = birthdayProjectLink.href;
  });
}

// Copy Email
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("sudipburman01@gmail.com");
      const label = copyEmailBtn.querySelector("span");
      if (label) {
        label.textContent = "Copied!";
        window.setTimeout(() => {
          label.textContent = "Copy Email Address";
        }, 2000);
      }
    } catch (error) {
      const label = copyEmailBtn.querySelector("span");
      if (label) {
        label.textContent = "Copy unavailable";
        window.setTimeout(() => {
          label.textContent = "Copy Email Address";
        }, 2000);
      }
      console.error("Unable to copy the email address.", error);
    }
  });
}

// Contact Form Validation & Mailto
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill out your name, email, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = `Portfolio Inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    formStatus.textContent = "Opening your email client to send the message...";
    window.location.href = `mailto:sudipburman01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
