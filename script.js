
/* =========================================
   FASHION FEVER — MAIN JAVASCRIPT
   Responsive interactions & functionality
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. CONFIGURATION
  ========================================= */

  // Add the owner's verified WhatsApp number.
  // Format: 91 followed by 10 digits.
  // Keep empty until the number is confirmed.
  const WHATSAPP_NUMBER = "919140593158";


  /* =========================================
     2. ELEMENT REFERENCES
  ========================================= */

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const header = document.querySelector(".site-header");

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  const whatsappButtons = document.querySelectorAll("[data-whatsapp]");
  const productButtons = document.querySelectorAll("[data-product]");

  const currentYear = document.getElementById("currentYear");


  /* =========================================
     3. TOAST NOTIFICATION
  ========================================= */

  let toastTimer;

  function showToast(message) {
    let toast = document.querySelector(".site-notice");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "site-notice";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }


  /* =========================================
     4. MOBILE NAVIGATION
  ========================================= */

  function closeMenu() {
    if (!menuToggle || !mobileNav) return;

    menuToggle.classList.remove("active");
    mobileNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  function openMenu() {
    if (!menuToggle || !mobileNav) return;

    menuToggle.classList.add("active");
    mobileNav.classList.add("open");

    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu after clicking a navigation link.
    mobileNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside the navigation.
    document.addEventListener("click", event => {
      const clickedInside =
        mobileNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }
    });

    // Close menu using Escape key.
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close mobile menu when switching to desktop.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeMenu();
      }
    });
  }


  /* =========================================
     5. COLLECTION FILTERS
  ========================================= */

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedFilter = button.dataset.filter;

      // Update active filter button.
      filterButtons.forEach(filterButton => {
        const isActive = filterButton === button;

        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      });

      // Filter product cards.
      productCards.forEach(card => {

        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.hidden = !shouldShow;

        card.setAttribute(
          "aria-hidden",
          String(!shouldShow)
        );
      });

    });

  });


  /* =========================================
     6. WHATSAPP CONFIGURATION
  ========================================= */

  function isValidWhatsAppNumber(number) {
    return /^91\d{10}$/.test(number);
  }

  function openWhatsApp(message) {

    if (!isValidWhatsAppNumber(WHATSAPP_NUMBER)) {
      showToast(
        "WhatsApp enquiries will be available once the store number is added."
      );
      return;
    }

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    const whatsappWindow = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    if (!whatsappWindow) {
      showToast("Please allow pop-ups to continue to WhatsApp.");
    }
  }


  /* =========================================
     7. GENERAL WHATSAPP ENQUIRIES
  ========================================= */

  whatsappButtons.forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const message =
        "Hello Fashion Fever! I would like to know more about your men's clothing collection.";

      openWhatsApp(message);

    });

  });


  /* =========================================
     8. PRODUCT ENQUIRIES
  ========================================= */

  productButtons.forEach(button => {

    button.addEventListener("click", () => {

      const productCard = button.closest(".product-card");

      if (!productCard) return;

      const productName =
        productCard.querySelector(".product-info h3")?.textContent.trim()
        || button.dataset.product
        || "a product";

      const message =
        `Hello Fashion Fever! I am interested in ${productName}. Please share more details.`;

      openWhatsApp(message);

    });

  });


  /* =========================================
     9. HEADER SCROLL EFFECT
  ========================================= */

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  /* =========================================
     10. FOOTER YEAR
  ========================================= */

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* =========================================
     11. IMAGE ERROR HANDLING
  ========================================= */

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

      image.classList.add("image-error");

      image.alt = "Fashion Fever collection image unavailable";

    });

  });


  /* =========================================
     12. INITIAL ACCESSIBILITY STATES
  ========================================= */

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (mobileNav) {
    mobileNav.setAttribute("aria-label", "Mobile navigation");
  }

  filterButtons.forEach(button => {

    if (!button.hasAttribute("aria-pressed")) {
      button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
      );
    }

  });


  console.log("Fashion Fever website initialized successfully.");

});
