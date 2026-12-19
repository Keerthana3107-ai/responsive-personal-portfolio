/* ==========================================================================
   KEERTHANA S. — PORTFOLIO INTERACTIONS & FUNCTIONALITY
   Vanilla JavaScript (No external dependencies)
   ========================================================================== */

(() => {
  "use strict";

  /**
   * Editable Contact Configuration
   * 1. Replace `contactEmail` with your real email address.
   * 2. Optional: Add a real Formspree / Web3Forms endpoint URL to `formEndpoint`
   *    (e.g., "https://formspree.io/f/your_form_id") to enable direct form POSTing.
   */
  const PORTFOLIO_CONFIG = {
    contactEmail: "your.email@example.com",
    formEndpoint: ""
  };

  // Mark document as JS-enhanced for scroll reveal transitions
  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     1. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");

  const handleScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }
  };

  window.addEventListener("scroll", handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const setMenuState = (isOpen) => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("open", isOpen);
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuState(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("open")) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Section Highlighting in Navbar
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const matches = href === `#${sectionId}`;
      link.classList.toggle("active", matches);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. Interactive Project Category Filters
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const filterStatus = document.getElementById("project-filter-status");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedFilter = button.getAttribute("data-filter") || "all";

        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });

        let visibleCount = 0;
        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = selectedFilter === "all" || category === selectedFilter;
          card.classList.toggle("is-hidden", !shouldShow);
          if (shouldShow) {
            card.classList.add("is-visible");
            visibleCount += 1;
          }
        });

        if (filterStatus) {
          filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Freelance Service Enquiry Pre-fill
     ------------------------------------------------------------------------ */
  const serviceButtons = Array.from(document.querySelectorAll(".service-enquiry-btn"));
  const messageInput = document.getElementById("message-input");
  const fullNameInput = document.getElementById("full-name");
  const contactSection = document.getElementById("contact");

  serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const serviceName = button.getAttribute("data-service") || "Web Development Service";
      if (messageInput) {
        messageInput.value = `Hello Keerthana,\n\nI would like to enquire about your "${serviceName}" service. Here are a few details about what I need:\n- Project goal:\n- Preferred timeline:\n`;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (fullNameInput) {
        setTimeout(() => fullNameInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Copy Email Placeholder Helper
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const displayEmail = document.getElementById("display-email");

  if (copyEmailBtn && displayEmail) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = displayEmail.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailText);
          copyEmailBtn.textContent = "Copied!";
          setTimeout(() => {
            copyEmailBtn.textContent = "Copy";
          }, 2000);
        } else {
          copyEmailBtn.textContent = emailText;
        }
      } catch {
        copyEmailBtn.textContent = "Select & Copy";
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Honest Submission / Mailto Fallback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const emailAddressInput = document.getElementById("email-address");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  const showFormStatus = (type, messageHtml) => {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status status-${type}`;
    formStatus.innerHTML = messageHtml;
  };

  const escapeHtml = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (contactForm && fullNameInput && emailAddressInput && messageInput) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const fullName = fullNameInput.value.trim();
      const senderEmail = emailAddressInput.value.trim();
      const message = messageInput.value.trim();

      if (!fullName || !senderEmail || !message) {
        showFormStatus(
          "error",
          "Please fill in your <strong>Full Name</strong>, <strong>Email Address</strong>, and <strong>Message</strong> before submitting."
        );
        return;
      }

      if (!isValidEmail(senderEmail)) {
        showFormStatus("error", "Please enter a valid email address.");
        emailAddressInput.focus();
        return;
      }

      // Case A: A real form backend endpoint is configured
      if (PORTFOLIO_CONFIG.formEndpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const response = await fetch(PORTFOLIO_CONFIG.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({ fullName, email: senderEmail, message })
          });

          if (!response.ok) {
            throw new Error("Submission failed");
          }

          contactForm.reset();
          showFormStatus(
            "success",
            "Thank you! Your message has been sent successfully."
          );
        } catch {
          showFormStatus(
            "error",
            "Unable to submit through the form service right now. Please try contacting directly via LinkedIn or email."
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Case B: No backend configured yet — provide transparent mailto fallback (no fake success)
      const subject = encodeURIComponent(`Portfolio Enquiry from ${fullName}`);
      const body = encodeURIComponent(
        `Name: ${fullName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
      );
      const mailtoHref = `mailto:${PORTFOLIO_CONFIG.contactEmail}?subject=${subject}&body=${body}`;

      showFormStatus(
        "info",
        `<p><strong>Email service not yet configured on this static site.</strong> Your message is validated and ready to send via your email app:</p>
         <p style="margin-top:0.35rem;">Recipient placeholder: <code>${escapeHtml(PORTFOLIO_CONFIG.contactEmail)}</code> (configure your real email or Formspree endpoint in <code>script.js</code>).</p>
         <a href="${mailtoHref}" class="btn btn-secondary btn-sm mailto-fallback-btn">Open in Email App</a>`
      );
    });
  }
})();
