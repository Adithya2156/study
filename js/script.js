/* ==========================================================================
   Adithya Nair — Portfolio Interactive Scripts (Vanilla JS)
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
  ------------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     2. Dark / Light Theme Toggle
  ------------------------------------------------------------------------- */
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "light" ? "#fafafa" : "#050505"
      );
    }
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function initTheme() {
    let savedTheme = "dark";
    try {
      const stored = localStorage.getItem("portfolio-theme");
      if (stored === "light" || stored === "dark") {
        savedTheme = stored;
      }
    } catch {
      savedTheme = "dark";
    }
    applyTheme(savedTheme);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const current = rootEl.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header, Mobile Navigation & Active Link Highlighting
  ------------------------------------------------------------------------- */
  const headerEl = document.getElementById("site-header");
  const navToggleBtn = document.getElementById("nav-toggle");
  const navLinksList = document.getElementById("nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggleBtn || !navLinksList) return;
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
    navToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    navLinksList.classList.toggle("is-open", isOpen);
  }

  function initNavigation() {
    // Sticky header glass effect on scroll
    const onScroll = () => {
      if (!headerEl) return;
      headerEl.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile menu toggle
    if (navToggleBtn && navLinksList) {
      navToggleBtn.addEventListener("click", () => {
        const isOpen = navToggleBtn.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
        }
      });

      document.addEventListener("click", (event) => {
        if (
          navLinksList.classList.contains("is-open") &&
          !navLinksList.contains(event.target) &&
          !navToggleBtn.contains(event.target)
        ) {
          setMenuOpen(false);
        }
      });
    }

    // Active section highlighting
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                const isMatch = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("active", isMatch);
              });
            }
          });
        },
        {
          rootMargin: "-40% 0px -50% 0px",
          threshold: 0.01,
        }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     4. Hero Typing Animation
  ------------------------------------------------------------------------- */
  function initTypingAnimation() {
    const typingEl = document.getElementById("typing-text");
    if (!typingEl) return;

    const roles = [
      "IT Student",
      "Aspiring Developer",
      "Machine Learning Enthusiast",
      "AI Explorer",
    ];

    if (prefersReducedMotion) {
      typingEl.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tick() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typingEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 380);
          return;
        }
        setTimeout(tick, 45);
      } else {
        charIndex += 1;
        typingEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex >= currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 80);
      }
    }

    setTimeout(tick, 1500);
  }

  /* ------------------------------------------------------------------------
     5. Hero 3D Particle Sphere (HTML5 Canvas)
  ------------------------------------------------------------------------- */
  function initParticleSphere() {
    const canvas = document.getElementById("hero-sphere");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointCount = 140;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < pointCount; i += 1) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      });
    }

    let angleY = 0;
    let angleX = 0.25;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let animFrameId = null;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(240, Math.round(rect.width));
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const heroVisual = canvas.closest(".hero-visual");
    if (heroVisual && !prefersReducedMotion) {
      heroVisual.addEventListener("mousemove", (event) => {
        const rect = heroVisual.getBoundingClientRect();
        targetOffsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.45;
        targetOffsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.45;
      });
      heroVisual.addEventListener("mouseleave", () => {
        targetOffsetX = 0;
        targetOffsetY = 0;
      });
    }

    function renderFrame() {
      const width = canvas.clientWidth || 360;
      const height = canvas.clientHeight || 360;
      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.34;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        angleY += 0.0055;
        angleX += (0.25 + targetOffsetY - angleX) * 0.05;
      }

      const cosY = Math.cos(angleY + targetOffsetX);
      const sinY = Math.sin(angleY + targetOffsetX);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = points.map((p) => {
        // Rotate around Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate around X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 2.4 / (2.4 - z2 * 0.65);
        return {
          px: cx + x1 * sphereRadius * scale,
          py: cy + y2 * sphereRadius * scale,
          pz: z2,
          alpha: Math.max(0.18, (z2 + 1.2) / 2.2),
          size: Math.max(1.4, 2.8 * scale),
        };
      });

      // Draw subtle neural connections between nearby front-facing nodes
      const isLight = rootEl.getAttribute("data-theme") === "light";
      const rgbPrimary = isLight ? "10, 10, 10" : "255, 255, 255";
      const rgbSecondary = isLight ? "82, 82, 82" : "163, 163, 163";

      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.pz < -0.15) continue;
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (b.pz < -0.15) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < 1850) {
            const lineAlpha = (1 - distSq / 1850) * 0.26 * a.alpha;
            ctx.strokeStyle = `rgba(${rgbPrimary}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Draw nodes sorted back-to-front
      projected.sort((a, b) => a.pz - b.pz);
      for (const node of projected) {
        ctx.fillStyle =
          node.pz > 0
            ? `rgba(${rgbPrimary}, ${node.alpha.toFixed(3)})`
            : `rgba(${rgbSecondary}, ${(node.alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.px, node.py, node.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animFrameId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      } else if (!document.hidden && !prefersReducedMotion && !animFrameId) {
        animFrameId = requestAnimationFrame(renderFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations & Editable Skill Indicators
  ------------------------------------------------------------------------- */
  function initScrollRevealAndSkills() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const skillItems = Array.from(document.querySelectorAll(".skill-item"));

    function applySkillProficiency(item) {
      const raw = item.getAttribute("data-proficiency");
      const bar = item.querySelector(".skill-bar");
      const fill = item.querySelector(".skill-fill");
      const label = item.querySelector(".skill-level-label");
      if (!bar || !fill) return;

      const parsed = raw !== null && raw.trim() !== "" ? Number(raw) : NaN;
      if (!Number.isNaN(parsed)) {
        const clamped = Math.max(0, Math.min(100, parsed));
        fill.style.setProperty("--proficiency", `${clamped}%`);
        bar.setAttribute("aria-valuenow", String(clamped));
        if (label) label.textContent = `${clamped}%`;
      } else {
        fill.style.setProperty("--proficiency", "0%");
        if (label) label.textContent = "Editable";
      }
    }

    skillItems.forEach(applySkillProficiency);

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Interactive Project Cards (Spotlight & Subtle Tilt)
  ------------------------------------------------------------------------- */
  function initProjectCards() {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const cards = Array.from(document.querySelectorAll(".project-card"));
    cards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        const rotateX = ((y / rect.height) - 0.5) * -4;
        const rotateY = ((x / rect.width) - 0.5) * 4;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Placeholder Links, Copy Email & Static Contact Form
  ------------------------------------------------------------------------- */
  function initContactAndLinks() {
    // Handle editable placeholder links gracefully
    const placeholderLinks = Array.from(
      document.querySelectorAll("[data-placeholder-link]")
    );
    placeholderLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (href === "#" || href === "#contact") {
          if (href === "#") event.preventDefault();
          const label = link.getAttribute("data-placeholder-link") || "link";
          showToast(
            `Placeholder ${label}: update its href attribute in index.html.`
          );
        }
      });
    });

    // Copy email button
    const copyBtn = document.getElementById("copy-email-btn");
    const emailEl = document.getElementById("email-address");
    if (copyBtn && emailEl) {
      copyBtn.addEventListener("click", async () => {
        const emailText = emailEl.textContent.trim();
        try {
          await navigator.clipboard.writeText(emailText);
          showToast(`Copied "${emailText}" to clipboard.`);
        } catch {
          showToast(`Email: ${emailText}`);
        }
      });
    }

    // Static contact form handler
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    if (contactForm && formStatus) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.checkValidity()) {
          contactForm.reportValidity();
          return;
        }
        formStatus.textContent =
          "Form validated locally. No message was sent because this is a static site — connect a form service (e.g., Formspree or EmailJS) to enable submissions.";
        showToast("Static site: connect a backend or form service to send.");
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Footer Dynamic Year & Back-to-Top
  ------------------------------------------------------------------------- */
  function initFooter() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Optional Desktop Custom Cursor
  ------------------------------------------------------------------------- */
  function initCustomCursor() {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    });

    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const interactiveSelector = "a, button, input, textarea";
    document.addEventListener("mouseover", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.remove("is-hovering");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
  ------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initTypingAnimation();
    initParticleSphere();
    initScrollRevealAndSkills();
    initProjectCards();
    initContactAndLinks();
    initFooter();
    initCustomCursor();
  });
})();
