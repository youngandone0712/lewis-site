(function () {
  "use strict";

  var body = document.body;
  var enterBtn = document.getElementById("enterBtn");
  var loader = document.getElementById("loader");
  var header = document.getElementById("siteHeader");
  var menuToggle = document.getElementById("menuToggle");
  var menuOverlay = document.getElementById("menuOverlay");
  var timeline = document.getElementById("timeline");
  var cursor = document.querySelector(".cursor");
  var progressBar = document.querySelector(".scroll-progress");

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function enterSite(targetHash) {
    if (body.classList.contains("entered")) {
      scrollToSection(targetHash);
      return;
    }
    body.classList.add("entered");
    window.scrollTo(0, 0);
    if (targetHash) {
      window.setTimeout(function () {
        scrollToSection(targetHash);
      }, 1000);
    }
  }

  function scrollToSection(targetHash) {
    var selector = targetHash || "#about";
    var target = document.querySelector(selector);
    if (!target) return;
    window.setTimeout(function () {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    menuOverlay.setAttribute("aria-hidden", String(!open));
  }

  if (enterBtn) {
    enterBtn.addEventListener("click", function () {
      enterSite("#about");
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!body.classList.contains("menu-open"));
    });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[data-nav]');
    if (!link) return;
    event.preventDefault();

    var targetHash = link.getAttribute("href");
    if (targetHash === "#home") {
      body.classList.remove("entered");
      setMenu(false);
      window.scrollTo(0, 0);
      return;
    }

    setMenu(false);
    if (!body.classList.contains("entered")) {
      body.classList.add("entered");
      window.scrollTo(0, 0);
      window.setTimeout(function () {
        scrollToSection(targetHash);
      }, 950);
    } else {
      scrollToSection(targetHash);
    }
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  revealItems.forEach(function (item, index) {
    if (item.parentElement && item.parentElement.querySelectorAll(".reveal").length > 1) {
      item.style.setProperty("--reveal-delay", ((index % 4) * 0.08).toFixed(2) + "s");
    }
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = clamp((timestamp - start) / duration, 0, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll("[data-count]").forEach(function (el) {
    counterObserver.observe(el);
  });

  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progressBar.style.transform = "scaleX(" + ratio + ")";

    if (timeline) {
      var rect = timeline.getBoundingClientRect();
      var progress = clamp((window.innerHeight * 0.82 - rect.top) / rect.height, 0, 1);
      timeline.style.setProperty("--progress", (progress * 100).toFixed(2) + "%");
    }

    var sectionIds = ["about", "path", "work", "projects", "education", "campus"];
    var current = "about";
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
        current = id;
      }
    });

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === current);
    });
  }

  window.addEventListener("scroll", updateProgress, { passive: true });

  var mouse = { x: 0, y: 0 };
  var cursorPos = { x: 0, y: 0 };
  var cursorVisible = false;

  window.addEventListener("mousemove", function (event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    if (!cursorVisible && window.matchMedia("(pointer: fine)").matches) {
      cursorVisible = true;
      cursor.classList.add("is-visible");
    }
  });

  (function animateCursor() {
    cursorPos.x += (mouse.x - cursorPos.x) * 0.16;
    cursorPos.y += (mouse.y - cursorPos.y) * 0.16;
    cursor.style.transform = "translate3d(" + cursorPos.x + "px, " + cursorPos.y + "px, 0)";
    window.requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll("a, button, .section-card").forEach(function (el) {
    el.addEventListener("mouseenter", function () {
      cursor.classList.add("is-hover");
    });
    el.addEventListener("mouseleave", function () {
      cursor.classList.remove("is-hover");
    });
  });

  document.querySelectorAll(".magnetic").forEach(function (el) {
    el.addEventListener("mousemove", function (event) {
      var rect = el.getBoundingClientRect();
      var x = event.clientX - rect.left - rect.width / 2;
      var y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = "translate3d(" + x * 0.16 + "px, " + y * 0.24 + "px, 0)";
    });
    el.addEventListener("mouseleave", function () {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });

  var hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("mousemove", function (event) {
      var x = (event.clientX / window.innerWidth - 0.5) * 14;
      var y = (event.clientY / window.innerHeight - 0.5) * 10;
      var name = hero.querySelector(".hero-name");
      var meta = hero.querySelector(".hero-meta");
      if (name) name.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
      if (meta) meta.style.transform = "translate3d(" + x * -0.7 + "px, " + y * -0.7 + "px, 0)";
    });
    hero.addEventListener("mouseleave", function () {
      var name = hero.querySelector(".hero-name");
      var meta = hero.querySelector(".hero-meta");
      if (name) name.style.transform = "translate3d(0, 0, 0)";
      if (meta) meta.style.transform = "translate3d(0, 0, 0)";
    });
  }

  function boot() {
    body.classList.add("is-ready");
    var hash = window.location.hash;
    if (hash && hash !== "#home") {
      enterSite(hash);
    }
    window.setTimeout(updateProgress, 100);
  }

  if (document.readyState === "complete") {
    boot();
  } else {
    window.addEventListener("load", boot);
    window.setTimeout(function () {
      if (!body.classList.contains("is-ready")) {
        boot();
      }
    }, 2500);
  }
})();
