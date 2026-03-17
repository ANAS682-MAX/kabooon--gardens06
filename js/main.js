function $(selector, root = document) {
  return root.querySelector(selector);
}

function $all(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function setNavOpen(isOpen) {
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  if (!toggle || !links) return;

  links.classList.toggle("is-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
}

function initNav() {
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.contains("is-open");
    setNavOpen(!isOpen);
  });

  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    if (toggle.contains(e.target) || links.contains(e.target)) return;
    setNavOpen(false);
  });

  $all("#nav-links a").forEach((a) => {
    a.addEventListener("click", () => setNavOpen(false));
  });
}

function initHeaderElevate() {
  const header = document.querySelector("[data-elevate-on-scroll='true']");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initYear() {
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initPrefillRoom() {
  const roomSelect = $("#room-select");
  if (!roomSelect) return;

  $all("[data-prefill-room]").forEach((el) => {
    el.addEventListener("click", () => {
      const room = el.getAttribute("data-prefill-room");
      if (!room) return;
      roomSelect.value = room;
    });
  });
}

function initBookingForm() {
  const form = $("#booking-form");
  if (!(form instanceof HTMLFormElement)) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const checkin = String(fd.get("checkin") ?? "").trim();
    const checkout = String(fd.get("checkout") ?? "").trim();
    const guests = String(fd.get("guests") ?? "").trim();
    const room = String(fd.get("room") ?? "").trim();
    const notes = String(fd.get("notes") ?? "").trim();

    const subject = encodeURIComponent(`Booking request — ${room}`);
    const body = encodeURIComponent(
      [
        "Hello Kabon Garden Hotel,",
        "",
        "I would like to request a booking:",
        `- Name: ${name}`,
        `- Phone/WhatsApp: ${phone}`,
        `- Check-in: ${checkin}`,
        `- Check-out: ${checkout}`,
        `- Guests: ${guests}`,
        `- Room: ${room}`,
        notes ? `- Notes: ${notes}` : null,
        "",
        "Thank you."
      ]
        .filter(Boolean)
        .join("\n")
    );

    const to = "anastaciajemwetich06@gmail.com";
    window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
  });
}

function openLightbox(src) {
  const lb = $("#lightbox");
  const img = $("#lightbox-img");
  if (!lb || !(img instanceof HTMLImageElement)) return;

  img.src = src;
  img.alt = "Enlarged photo";
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = $("#lightbox");
  const img = $("#lightbox-img");
  if (!lb || !(img instanceof HTMLImageElement)) return;

  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  img.src = "";

  document.body.style.overflow = "";
}

function initLightbox() {
  $all("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-open-lightbox");
      if (!src) return;
      openLightbox(src);
    });
  });

  $all("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", () => closeLightbox());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

initNav();
initHeaderElevate();
initYear();
initPrefillRoom();
initBookingForm();
initLightbox();

