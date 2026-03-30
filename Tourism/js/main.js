(function () {
  "use strict";

  /* Slide-in nav */
  var toggle = document.querySelector(".js-nav-toggle");
  var drawer = document.querySelector(".js-nav-drawer");
  var backdrop = document.querySelector(".js-nav-backdrop");

  function closeNav() {
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function openNav() {
    if (drawer) {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    }
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  if (toggle && drawer) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) closeNav();
      else openNav();
    });
  }

  if (backdrop) backdrop.addEventListener("click", closeNav);

  document.querySelectorAll(".js-nav-drawer a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) closeNav();
  });

  /* Carousels: one .js-carousel block per section */
  document.querySelectorAll(".js-carousel").forEach(function (root) {
    var vp = root.querySelector(".js-carousel-viewport");
    var prev = root.querySelector(".js-carousel-prev");
    var next = root.querySelector(".js-carousel-next");

    function scrollByViewport(dir) {
      if (!vp) return;
      var amount = vp.clientWidth * 0.88;
      vp.scrollBy({ left: dir * amount, behavior: "smooth" });
    }

    if (prev) prev.addEventListener("click", function () { scrollByViewport(-1); });
    if (next) next.addEventListener("click", function () { scrollByViewport(1); });
  });

  /* Click glass card (not the button) to open Local guide */
  document.querySelectorAll(".js-card-open").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest(".glass-card__btn")) return;
      var btn = card.querySelector("button[data-place]");
      if (btn) btn.click();
    });
  });

  /* Scroll-triggered fades */
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) en.target.classList.add("is-visible");
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      obs.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* CTA ripple */
  document.querySelectorAll(".cta-ripple").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var r = document.createElement("span");
      r.className = "cta-ripple__ring";
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      r.style.left = x + "px";
      r.style.top = y + "px";
      btn.appendChild(r);
      setTimeout(function () {
        r.remove();
      }, 650);
    });
  });
})();
