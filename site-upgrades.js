(() => {
  const CONFIG = {
    bookingUrl: "https://www.booking.com/hotel/lk/villa-de-jojo.en-gb.html",
    phone: "94775671678",
    email: "villadejojo@gmail.com",
  };

  const ROOMS = [
    {
      id: "garden-king",
      title: "Suite with Garden View",
      badge: "Most Popular",
      featured: true,
      summary: "A calm, softly lit suite for guests who want a restorative stay with a quieter room mood.",
      facts: {
        Guests: "Up to 3",
        Bed: "King bed",
        Balcony: "Balcony access",
        "Garden view": "Yes",
        "Best for": "Couples or solo guests",
        Mood: "Quiet, tactile, restorative",
        Family: "Works for a small child or third guest",
      },
    },
    {
      id: "balcony-room",
      title: "Deluxe Double Room",
      badge: "Best for Couples",
      featured: false,
      summary: "A breezier room choice with balcony access and a closer connection to the garden edges.",
      facts: {
        Guests: "2",
        Bed: "Double bed",
        Balcony: "Yes",
        "Garden view": "Yes",
        "Best for": "Couples who want outdoor flow",
        Mood: "Airy, shaded, connected",
        Family: "Best for two guests",
      },
    },
    {
      id: "family-room",
      title: "Garden Villa",
      badge: "Best for Families",
      featured: false,
      summary: "The most flexible garden-view setup for families or friends who want more space without losing the boutique tone.",
      facts: {
        Guests: "Up to 5",
        Bed: "King, twin, and sofa bed",
        Balcony: "First-floor garden flow",
        "Garden view": "Yes",
        "Best for": "Families and friends",
        Mood: "Spacious, warm, practical",
        Family: "Strongest family fit",
      },
    },
  ];

  const TRUST_CHIPS = ["Quiet villa setting", "Host-led support", "Pool and garden", "Boutique villa atmosphere"];

  const REVIEWS = [
    {
      guest: "Guest from the UK",
      type: "Couple stay",
      room: "Deluxe Double Room",
      title: "A calm oasis just outside Galle.",
      quote:
        "Loved for its peaceful setting, garden balcony, generous breakfast, and hosts who made the stay feel deeply personal.",
      score: "10/10",
      month: "February 2026",
    },
    {
      guest: "Guest from Iraq",
      type: "Group stay",
      room: "Suite with Garden View",
      title: "Spacious, organized, and exceptionally clean.",
      quote:
        "Guests praised the scale of the room, the quality of the facilities, and the attentive villa team that handled every need with care.",
      score: "10/10",
      month: "February 2026",
    },
    {
      guest: "Guest from Chile",
      type: "Couple stay",
      room: "Deluxe Double Room",
      title: "Warm hospitality from start to finish.",
      quote:
        "A beautiful room, fresh breakfast, and kind hosts made this short stay feel especially memorable.",
      score: "10/10",
      month: "February 2026",
    },
    {
      guest: "Guest from Sri Lanka",
      type: "Couple stay",
      room: "Garden Villa",
      title: "An amazing property with standout hosts.",
      quote:
        "Highly recommended for the villa atmosphere and the warmth of the hosting experience.",
      score: "10/10",
      month: "January 2026",
    },
    {
      guest: "Guest from the UK",
      type: "Couple stay",
      room: "Deluxe Double Room",
      title: "Private, tasteful, and beautifully hosted.",
      quote:
        "Guests especially loved the balcony, pool access, thoughtful breakfast, and the way the hosts made everything feel easy and welcoming.",
      score: "10/10",
      month: "January 2026",
    },
  ];

  const GALLERY_CATEGORIES = ["All", "Rooms", "Pool", "Garden", "Interiors", "Surroundings"];

  const GALLERY_ITEMS = [
    {
      src: "images/poolview.jpg",
      title: "Private Pool",
      caption: "A quiet pool rhythm framed by palms and tropical afternoon light.",
      category: "Pool",
    },
    {
      src: "images/suite.jpg",
      title: "Suite Outlook",
      caption: "A generous suite mood with a king bed, sofa bed, and a higher panoramic outlook.",
      category: "Rooms",
      roomId: "garden-king",
    },
    {
      src: "images/double.jpg",
      title: "Deluxe Double Room",
      caption: "A calm double-room mood with garden view, balcony flow, and a softer pace.",
      category: "Rooms",
      roomId: "balcony-room",
    },
    {
      src: "images/family.jpg",
      title: "Garden Villa",
      caption: "A first-floor garden-view setup for families or small groups who want more room to settle in.",
      category: "Rooms",
      roomId: "family-room",
    },
    {
      src: "images/pantry.jpg",
      title: "Kitchen Comfort",
      caption: "Self-stay ease with a fully equipped kitchen and practical villa details close at hand.",
      category: "Interiors",
    },
    {
      src: "images/balcony.jpg",
      title: "Garden Balcony",
      caption: "A shaded transition into greenery, breeze, and the slower villa rhythm.",
      category: "Garden",
    },
    {
      src: "images/hangout.jpg",
      title: "Outdoor Sitting Area",
      caption: "An open-air corner for reading, late coffee, and unhurried conversations after the pool.",
      category: "Garden",
    },
    {
      src: "images/villa.jpg",
      title: "Villa Setting",
      caption: "A peaceful tropical escape in a residential pocket near Galle Fort.",
      category: "Surroundings",
    },
    {
      src: "images/droneshot.jpg",
      title: "Near Galle",
      caption: "Set around 3 km from Galle Fort while keeping the feeling private and calm.",
      category: "Surroundings",
    },
  ];

  const STAY_ESSENTIALS = [
    { label: "Check-in", value: "2:00 PM", note: "Early arrival is subject to availability." },
    { label: "Check-out", value: "11:00 AM", note: "Late departure can be confirmed with the host." },
    { label: "Reservation", value: "Book or inquire", note: "Use the live listing or ask by WhatsApp/email before booking." },
    { label: "Villa setup", value: "4 ensuite rooms", note: "Suitable for families or small groups up to 12 guests." },
    { label: "Pool", value: "Private pool", note: "A calm shared villa space for slow mornings and returns." },
    { label: "Kitchen", value: "Fully equipped", note: "Self-catering comfort is available; breakfast can be confirmed with the host." },
    { label: "Wi-Fi", value: "Unlimited", note: "Available across the villa for planning or light work." },
    { label: "Parking", value: "2 vehicles", note: "On-site parking is available for guests." },
    { label: "Support", value: "24-hour caretaker", note: "Concierge-style help can be requested during the stay." },
  ];

  const STAY_FAQS = [
    {
      question: "What time are check-in and check-out?",
      answer:
        "Check-in is from 2:00 PM and check-out is by 11:00 AM. Earlier arrivals or later departures are subject to availability, so it is best to confirm with the host before arrival.",
    },
    {
      question: "Is breakfast or self-catering available?",
      answer:
        "The villa supports an easy self-stay rhythm with a fully equipped kitchen. Breakfast preferences can be discussed with the host, and any arrangements should be confirmed before your stay.",
    },
    {
      question: "Is the villa suitable for families or groups?",
      answer:
        "Yes. Villa de Jojo has 4 ensuite rooms and can host up to 12 guests, making it suitable for families or small groups who want a private villa base near Galle.",
    },
    {
      question: "What amenities should guests know about?",
      answer:
        "Confirmed amenities include unlimited Wi-Fi, satellite TV, DVD player, BBQ, generator, safety deposit box, swimming pool, mini library, indoor games, and parking for 2 vehicles.",
    },
    {
      question: "How should I reserve a stay?",
      answer:
        "You can reserve through the Booking.com listing or send a direct inquiry by WhatsApp or email if you want to confirm room fit, arrival timing, breakfast, or family/group details first.",
    },
  ];

  const LOCAL_ATTRACTIONS = [
    {
      name: "Galle Fort",
      type: "Heritage and dining",
      time: "Around 3 km / roughly 9 minutes",
      image: "images/gallefort.jpg",
      description: "An easy hop for colonial streets, galleries, sunset walks, cafes, and dinners back in town.",
    },
    {
      name: "Unawatuna Beach",
      type: "Beach afternoon",
      time: "Short coastal drive",
      image: "images/unawatunabeach.jpg",
      description: "A classic south-coast beach stop for swimming, casual lunches, and warm evening light.",
    },
    {
      name: "Jungle Beach",
      type: "Sheltered cove",
      time: "Nearby coast",
      image: "images/junglebeach.jpg",
      description: "A quieter beach-and-greenery outing when you want a softer adventure close to Galle.",
    },
    {
      name: "Turtle Conservation Encounters",
      type: "Nature experience",
      time: "Southern coast route",
      image: "images/turtle.jpg",
      description: "A thoughtful family-friendly stop to learn about turtle conservation along the coast.",
    },
    {
      name: "Southern Coast Surfing",
      type: "Surf and sea",
      time: "Ask the host for the best beach by season",
      image: "images/surfing.jpg",
      description: "Gentle beginner-friendly breaks and stronger surf pockets can be planned around the day.",
    },
    {
      name: "Yoga and Coastal Wellness",
      type: "Slow morning",
      time: "Available nearby or on request",
      image: "images/yoga.jpg",
      description: "A calm counterpoint to fort walks and beach time, with options to confirm before arrival.",
    },
  ];

  const DAY_AROUND = [
    ["Morning", "Breakfast or coffee at the villa, then a slow start by the pool."],
    ["Afternoon", "Head toward Unawatuna, Jungle Beach, or a quiet coastal plan."],
    ["Sunset", "Walk Galle Fort walls as the town cools into evening."],
    ["Dinner", "Return to the villa or stay in town for a relaxed fort dinner."],
  ];

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const whatsappUrl = (message) =>
    `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(message)}`;

  const isRoomsPage = () => /rooms\.html$/i.test(window.location.pathname);

  let activeGalleryItems = [];
  let activeGalleryIndex = -1;
  let activeGalleryTrigger = null;
  let galleryTouchStartX = 0;

  function setBookingLinks() {
    document.querySelectorAll("[data-booking-link]").forEach((link) => {
      link.href = CONFIG.bookingUrl;
      link.target = "_blank";
      link.rel = "noopener";
    });
  }

  function bindCursorHoverState(element) {
    if (!element || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    element.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-hover");
    });

    element.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-hover");
    });
  }

  function createBackToTopButton() {
    if (document.querySelector(".phase-scroll-helper--top")) return;

    const button = document.createElement("button");
    const hero = document.querySelector(".hero, .subhero");

    button.type = "button";
    button.className = "phase-scroll-helper phase-scroll-helper--top";
    button.setAttribute("aria-label", "Back to top");
    button.innerHTML = "<span>Top</span>";
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const syncVisibility = () => {
      const heroThreshold = hero ? hero.offsetHeight * 0.72 : 0;
      const viewportThreshold = window.innerHeight * 0.9;
      const threshold = Math.max(heroThreshold, viewportThreshold);
      button.classList.toggle("is-visible", window.scrollY > threshold);
    };

    bindCursorHoverState(button);
    document.body.appendChild(button);
    syncVisibility();
    window.addEventListener("scroll", syncVisibility, { passive: true });
    window.addEventListener("resize", syncVisibility);
  }

  function renderRoomComparisons() {
    const mounts = document.querySelectorAll("[data-room-comparison]");
    if (!mounts.length) return;

    mounts.forEach((mount) => {
      mount.innerHTML = ROOMS.map((room) => {
        const detailsHref = isRoomsPage() ? `#${room.id}` : `rooms.html#${room.id}`;
        const rows = Object.entries(room.facts)
          .map(
            ([label, value]) => `
              <div class="room-compare-row">
                <dt>${escapeHtml(label)}</dt>
                <dd>${escapeHtml(value)}</dd>
              </div>
            `
          )
          .join("");

        return `
          <article class="room-compare-card${room.featured ? " is-featured" : ""}">
            <div class="room-compare-top">
              <div class="room-compare-kicker">
                <span class="room-compare-badge">${escapeHtml(room.badge)}</span>
              </div>
              <h3>${escapeHtml(room.title)}</h3>
              <p class="room-compare-summary">${escapeHtml(room.summary)}</p>
            </div>
            <dl class="room-compare-list">${rows}</dl>
            <div class="room-compare-actions">
              <a class="phase-button phase-button--gold" href="#" data-booking-link>Reserve</a>
              <a class="phase-button${room.featured ? "" : " phase-button--dark"}" href="${detailsHref}">View Room</a>
            </div>
          </article>
        `;
      }).join("");
    });
  }

  function renderReviews() {
    document.querySelectorAll("[data-review-wall]").forEach((mount) => {
      const limit = Number(mount.dataset.reviewLimit || REVIEWS.length);
      const tone = mount.dataset.reviewTone || "";
      mount.classList.add("phase-review-wall");
      if (tone) mount.setAttribute("data-review-tone", tone);

      const chips = TRUST_CHIPS.map((chip) => `<span class="phase-trust-chip">${escapeHtml(chip)}</span>`).join("");
      const cards = REVIEWS.slice(0, limit)
        .map(
          (review) => `
            <article class="phase-review-card">
              <div class="phase-review-meta">
                <span>${escapeHtml(review.guest)}</span>
                <span>${escapeHtml(review.type)}</span>
              </div>
              <h3>${escapeHtml(review.title)}</h3>
              <blockquote>${escapeHtml(review.quote)}</blockquote>
            </article>
          `
        )
        .join("");

      mount.innerHTML = `
        <div class="phase-trust-chips">${chips}</div>
        <div class="phase-review-grid">${cards}</div>
      `;
    });
  }

  function galleryRoomHref(roomId) {
    return isRoomsPage() ? `#${roomId}` : `rooms.html#${roomId}`;
  }

  function ensureGalleryLightboxControls() {
    const lightbox = document.getElementById("lightbox");
    const dialog = lightbox?.querySelector(".lightbox-dialog");
    if (!dialog || dialog.querySelector("[data-phase-gallery-prev]")) return;

    const prev = document.createElement("button");
    prev.className = "phase-lightbox-nav phase-lightbox-prev";
    prev.type = "button";
    prev.setAttribute("aria-label", "Previous gallery image");
    prev.setAttribute("data-phase-gallery-prev", "");
    prev.textContent = "Previous";

    const next = document.createElement("button");
    next.className = "phase-lightbox-nav phase-lightbox-next";
    next.type = "button";
    next.setAttribute("aria-label", "Next gallery image");
    next.setAttribute("data-phase-gallery-next", "");
    next.textContent = "Next";

    dialog.append(prev, next);
    prev.addEventListener("click", () => showGalleryImage(-1));
    next.addEventListener("click", () => showGalleryImage(1));
  }

  function setGalleryLightboxImage() {
    const lightbox = document.getElementById("lightbox");
    const image = lightbox?.querySelector("img");
    const caption = lightbox?.querySelector("[data-lightbox-caption]");
    const item = activeGalleryItems[activeGalleryIndex];
    if (!lightbox || !image || !item) return;

    image.src = item.src;
    image.alt = `${item.title} at Villa de Jojo`;
    if (caption) caption.textContent = `${item.title} - ${item.caption}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function showGalleryImage(direction) {
    if (!activeGalleryItems.length) return;
    activeGalleryIndex =
      (activeGalleryIndex + direction + activeGalleryItems.length) % activeGalleryItems.length;
    setGalleryLightboxImage();
  }

  function openGalleryLightbox(items, index, trigger) {
    activeGalleryItems = items;
    activeGalleryIndex = index;
    activeGalleryTrigger = trigger || null;
    ensureGalleryLightboxControls();
    setGalleryLightboxImage();
  }

  function resetGalleryLightbox() {
    activeGalleryItems = [];
    activeGalleryIndex = -1;
    if (activeGalleryTrigger instanceof HTMLElement) activeGalleryTrigger.focus();
    activeGalleryTrigger = null;
  }

  function renderPremiumGalleries() {
    document.querySelectorAll("[data-premium-gallery]").forEach((mount) => {
      let activeCategory = "All";

      const render = () => {
        const visibleItems = GALLERY_ITEMS.filter(
          (item) => activeCategory === "All" || item.category === activeCategory
        );

        const tabs = GALLERY_CATEGORIES.map(
          (category) => `
            <button class="phase-gallery-tab${category === activeCategory ? " is-active" : ""}" type="button" data-gallery-category="${escapeHtml(category)}" aria-pressed="${category === activeCategory}">
              ${escapeHtml(category)}
            </button>
          `
        ).join("");

        const cards = visibleItems
          .map(
            (item, index) => `
              <article class="phase-gallery-card">
                <button class="phase-gallery-image" type="button" data-gallery-position="${index}" aria-label="Open ${escapeHtml(item.title)} image">
                  <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)} at Villa de Jojo" loading="lazy" />
                  <span>${escapeHtml(item.category)}</span>
                </button>
                <div class="phase-gallery-copy">
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.caption)}</p>
                  ${
                    item.roomId
                      ? `<a href="${galleryRoomHref(item.roomId)}">View room</a>`
                      : ""
                  }
                </div>
              </article>
            `
          )
          .join("");

        mount.innerHTML = `
          <div class="phase-gallery-tabs" role="tablist" aria-label="Gallery categories">${tabs}</div>
          <div class="phase-gallery-grid">${cards}</div>
        `;

        mount.querySelectorAll("[data-gallery-category]").forEach((button) => {
          button.addEventListener("click", () => {
            activeCategory = button.dataset.galleryCategory || "All";
            render();
          });
        });

        mount.querySelectorAll("[data-gallery-position]").forEach((button) => {
          button.addEventListener("click", () => {
            const index = Number(button.dataset.galleryPosition || 0);
            openGalleryLightbox(visibleItems, index, button);
          });
        });
      };

      render();
    });
  }

  function renderStayEssentials() {
    document.querySelectorAll("[data-stay-essentials]").forEach((mount) => {
      const cards = STAY_ESSENTIALS.map(
        (item) => `
          <article class="phase-essential-card">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
            <p>${escapeHtml(item.note)}</p>
          </article>
        `
      ).join("");

      const faqs = STAY_FAQS.map(
        (item, index) => {
          const id = `phase-faq-${index + 1}`;
          return `
            <article class="phase-faq-item${index === 0 ? " is-open" : ""}" data-phase-faq-item>
              <button class="phase-faq-question" type="button" aria-expanded="${index === 0}" aria-controls="${id}" data-phase-faq-toggle>
                <span>${escapeHtml(item.question)}</span>
                <span class="phase-faq-plus" aria-hidden="true">+</span>
              </button>
              <div class="phase-faq-answer" id="${id}" data-phase-faq-panel>
                <p>${escapeHtml(item.answer)}</p>
              </div>
            </article>
          `;
        }
      ).join("");

      mount.innerHTML = `
        <div class="phase-essential-grid">${cards}</div>
        <div class="phase-faq-list" data-phase-accordion>${faqs}</div>
      `;
    });

    initPhaseAccordions();
  }

  function initPhaseAccordions() {
    document.querySelectorAll("[data-phase-accordion]").forEach((list) => {
      const items = [...list.querySelectorAll("[data-phase-faq-item]")];

      const setOpen = (item, open) => {
        const button = item.querySelector("[data-phase-faq-toggle]");
        const panel = item.querySelector("[data-phase-faq-panel]");
        item.classList.toggle("is-open", open);
        button?.setAttribute("aria-expanded", String(open));
        if (panel) panel.style.maxHeight = open ? `${panel.scrollHeight}px` : "0px";
      };

      items.forEach((item, index) => {
        setOpen(item, index === 0);
        item.querySelector("[data-phase-faq-toggle]")?.addEventListener("click", () => {
          const shouldOpen = !item.classList.contains("is-open");
          items.forEach((other) => setOpen(other, other === item && shouldOpen));
        });
      });
    });
  }

  function renderLocalArea() {
    document.querySelectorAll("[data-local-area]").forEach((mount) => {
      const cards = LOCAL_ATTRACTIONS.map(
        (place) => `
          <article class="phase-local-card">
            ${
              place.image
                ? `<figure class="phase-local-media"><img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)} near Villa de Jojo" loading="lazy" /></figure>`
                : ""
            }
            <div class="phase-local-body">
              <span>${escapeHtml(place.type)}</span>
              <h3>${escapeHtml(place.name)}</h3>
              <strong>${escapeHtml(place.time)}</strong>
              <p>${escapeHtml(place.description)}</p>
            </div>
          </article>
        `
      ).join("");

      const day = DAY_AROUND.map(
        ([label, text]) => `
          <div class="phase-day-item">
            <span>${escapeHtml(label)}</span>
            <p>${escapeHtml(text)}</p>
          </div>
        `
      ).join("");

      mount.innerHTML = `
        <div class="phase-local-grid">${cards}</div>
        <div class="phase-day-strip" aria-label="A day around Villa de Jojo">${day}</div>
      `;
    });
  }

  function inquiryMessage(form) {
    const data = new FormData(form);
    const checkin = data.get("checkin") || "-";
    const checkout = data.get("checkout") || "-";
    const guests = data.get("guests") || "-";
    const room = data.get("room") || "Not sure yet";
    const message = String(data.get("message") || "").trim();

    return [
      "Hello Villa de Jojo, I would like to check availability.",
      "",
      `Check-in: ${checkin}`,
      `Check-out: ${checkout}`,
      `Guests: ${guests}`,
      `Preferred room: ${room}`,
      "",
      "Message:",
      message || "-",
    ].join("\n");
  }

  function initInquiryForms() {
    document.querySelectorAll("[data-inquiry-form]").forEach((form) => {
      const feedback = form.querySelector("[data-inquiry-feedback]");
      const checkout = form.elements.checkout;

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (checkout) checkout.setCustomValidity("");

        const checkinValue = form.elements.checkin?.value;
        const checkoutValue = checkout?.value;
        if (checkinValue && checkoutValue && checkoutValue <= checkinValue) {
          checkout.setCustomValidity("Choose a check-out date after check-in.");
          checkout.reportValidity();
          feedback?.classList.add("is-error");
          if (feedback) feedback.textContent = "Please choose a check-out date after check-in.";
          return;
        }

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const action = event.submitter?.dataset.inquiryAction || "whatsapp";
        const message = inquiryMessage(form);

        feedback?.classList.remove("is-error");
        if (action === "email") {
          const subject = encodeURIComponent("Villa de Jojo availability inquiry");
          window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
          if (feedback) feedback.textContent = "Opening your email app with the inquiry prepared.";
          return;
        }

        window.open(whatsappUrl(message), "_blank", "noopener");
        if (feedback) feedback.textContent = "Opening WhatsApp with the inquiry prepared.";
      });
    });
  }

  function createStickyBookingBar() {
    if (document.querySelector(".phase-sticky-booking")) return;

    const availabilityTarget = document.querySelector("#inquiry")
      ? "#inquiry"
      : document.querySelector("#contact")
        ? "#contact"
        : CONFIG.bookingUrl;

    const bar = document.createElement("aside");
    bar.className = "phase-sticky-booking";
    bar.setAttribute("aria-label", "Booking shortcuts");
    bar.innerHTML = `
      <div class="phase-sticky-inner">
        <div class="phase-sticky-copy">
          <strong>Villa de Jojo</strong>
          <span>Reserve direct, ask on WhatsApp, or send your travel dates.</span>
        </div>
        <nav class="phase-sticky-actions" aria-label="Booking actions">
          <a href="#" data-booking-link>Book Now</a>
          <a href="${whatsappUrl("Hello Villa de Jojo, I would like to ask about availability.")}" target="_blank" rel="noopener">WhatsApp</a>
          <a href="${availabilityTarget}">Check Availability</a>
        </nav>
      </div>
    `;
    document.body.appendChild(bar);
    document.body.classList.add("phase-widgets-ready");

    let lastY = window.scrollY;
    const mobileQuery = window.matchMedia("(max-width: 760px)");

    const sync = () => {
      const y = window.scrollY;
      const hero = document.querySelector(".hero, .subhero");
      const threshold = hero ? hero.offsetHeight * 0.68 : 260;
      const isMobile = mobileQuery.matches;
      const visible = isMobile || y > threshold;
      const scrollingDown = y > lastY && y > threshold + 180;

      bar.classList.toggle("is-visible", visible);
      bar.classList.toggle("is-tucked", !isMobile && visible && scrollingDown);
      lastY = Math.max(0, y);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
  }

  function createWhatsAppFloat() {
    if (document.querySelector(".phase-wa-float")) return;

    const options = [
      ["Ask about availability", "Hello Villa de Jojo, I would like to ask about availability."],
      ["Ask about breakfast", "Hello Villa de Jojo, could you tell me about breakfast options?"],
      ["Ask which room suits me", "Hello Villa de Jojo, could you help me choose the right room for my stay?"],
    ];

    const widget = document.createElement("aside");
    widget.className = "phase-wa-float";
    widget.setAttribute("aria-label", "WhatsApp quick help");
    widget.innerHTML = `
      <div class="phase-wa-menu" id="phaseWaMenu">
        ${options
          .map(([label, message]) => `<a href="${whatsappUrl(message)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`)
          .join("")}
      </div>
      <button class="phase-wa-button" type="button" aria-expanded="false" aria-controls="phaseWaMenu">
        <span class="phase-wa-dot" aria-hidden="true"></span>
        <span class="phase-wa-label">WhatsApp</span>
      </button>
    `;

    document.body.appendChild(widget);
    const button = widget.querySelector("button");
    button?.addEventListener("click", () => {
      const open = widget.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (event) => {
      if (!widget.contains(event.target)) {
        widget.classList.remove("is-open");
        button?.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        widget.classList.remove("is-open");
        button?.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initGalleryLightboxNavigation() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeGalleryItems.length) {
        resetGalleryLightbox();
      }

      if (!lightbox.classList.contains("open") || !activeGalleryItems.length) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showGalleryImage(1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showGalleryImage(-1);
      }

    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
        resetGalleryLightbox();
      }
    });

    lightbox.addEventListener(
      "touchstart",
      (event) => {
        galleryTouchStartX = event.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (!activeGalleryItems.length) return;
        const endX = event.changedTouches[0]?.clientX || 0;
        const delta = endX - galleryTouchStartX;
        if (Math.abs(delta) < 42) return;
        showGalleryImage(delta < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPremiumGalleries();
    renderStayEssentials();
    renderLocalArea();
    renderRoomComparisons();
    renderReviews();
    initInquiryForms();
    initGalleryLightboxNavigation();
    createBackToTopButton();
    createStickyBookingBar();
    createWhatsAppFloat();
    setBookingLinks();
  });
})();
