(function () {
  var GOOGLE_PLACE_ID = "";

  var reviewLink = document.getElementById("google-leave-review");
  if (reviewLink && GOOGLE_PLACE_ID) {
    reviewLink.href = "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(GOOGLE_PLACE_ID);
  }

  var yearEl = document.getElementById("y");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var tabs = document.querySelectorAll(".tab[data-tab]");
  var panels = {
    google: document.getElementById("panel-google"),
    stories: document.getElementById("panel-stories"),
  };

  function activateTab(name) {
    tabs.forEach(function (btn) {
      var on = btn.getAttribute("data-tab") === name;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    Object.keys(panels).forEach(function (key) {
      var el = panels[key];
      if (!el) return;
      var on = key === name;
      el.classList.toggle("active", on);
      if (on) {
        el.removeAttribute("hidden");
      } else {
        el.setAttribute("hidden", "");
      }
    });
  }

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll('a[data-tab-link="reviews"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      activateTab("google");
    });
  });

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var singles = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var containers = Array.prototype.slice.call(document.querySelectorAll("[data-reveal-children]"));
  containers.forEach(function (c) {
    var kids = Array.prototype.slice.call(c.children);
    kids.forEach(function (k, i) {
      k.setAttribute("data-reveal", "up");
      k.style.setProperty("--reveal-delay", i * 90 + "ms");
      singles.push(k);
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    singles.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    singles.forEach(function (el) { io.observe(el); });
  }

  var header = document.querySelector(".site-header");
  var backTop = document.getElementById("back-to-top");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (backTop) {
      if (y > 600) {
        backTop.hidden = false;
        requestAnimationFrame(function () { backTop.classList.add("is-visible"); });
      } else {
        backTop.classList.remove("is-visible");
      }
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
    backTop.addEventListener("transitionend", function (e) {
      if (e.propertyName === "opacity" && !backTop.classList.contains("is-visible")) {
        backTop.hidden = true;
      }
    });
  }
})();
