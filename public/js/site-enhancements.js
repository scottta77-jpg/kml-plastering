(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var forceFallback = params.get("fallback") === "1";
  var isTestEnquiry = params.get("test_enquiry") === "1";

  // 1. Mobile menu accessible open/close labels & keyboard Escape handling
  var menuToggle = document.querySelector(".slide-out-widget-area-toggle a");
  var closeBtn = document.querySelector("#slide-out-widget-area .slide_out_area_close");
  var ocmArea = document.getElementById("slide-out-widget-area");

  function syncMenuLabels() {
    if (!menuToggle) return;
    var isOpen = menuToggle.classList.contains("open") || (ocmArea && ocmArea.classList.contains("open"));
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setTimeout(syncMenuLabels, 60);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      setTimeout(syncMenuLabels, 60);
      if (menuToggle) menuToggle.focus();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && ocmArea && ocmArea.classList.contains("open") && closeBtn) {
      closeBtn.click();
    }
  });
  if (ocmArea) {
    ocmArea.querySelectorAll("a[href*='#']").forEach(function (link) {
      link.addEventListener("click", function () {
        if (closeBtn && ocmArea.classList.contains("open")) {
          closeBtn.click();
        }
      });
    });
  }

  // 2. Shared KML Quote Form handling (validation, live status region, duplicate guard & fallback)
  function validateField(fieldWrap) {
    var input = fieldWrap.querySelector("input, textarea");
    var errEl = fieldWrap.querySelector(".kml-field__error");
    if (!input || !errEl) return true;

    var val = (input.value || "").trim();
    var name = input.name;
    var required = input.hasAttribute("required") || input.getAttribute("aria-required") === "true";
    var errMsg = "";

    if (name === "name" && required && !val) {
      errMsg = "Enter your name.";
    } else if (name === "email") {
      if ((required && !val) || (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))) {
        errMsg = "Enter a valid email address.";
      }
    } else if (name === "message" && required && !val) {
      errMsg = "Tell us a little about your project.";
    }

    if (errMsg) {
      input.setAttribute("aria-invalid", "true");
      errEl.textContent = errMsg;
      errEl.hidden = false;
      return false;
    }

    input.setAttribute("aria-invalid", "false");
    errEl.textContent = "";
    errEl.hidden = true;
    return true;
  }

  document.querySelectorAll("[data-kml-quote-card]").forEach(function (card) {
    var form = card.querySelector("form.kml-form");
    var fallbackBox = card.querySelector(".kml-fallback-box");
    var subEl = card.querySelector(".pbr-form__sub");

    if (forceFallback || card.getAttribute("data-form-mode") === "fallback") {
      if (form) form.hidden = true;
      if (fallbackBox) fallbackBox.hidden = false;
      if (subEl) {
        subEl.textContent = "Call or email us with the property postcode and what you’d like done.";
      }
      return;
    }

    if (!form) return;

    var statusEl = form.querySelector(".kml-form-status");
    var submitBtn = form.querySelector(".kml-submit");
    var inFlight = false;

    form.querySelectorAll(".kml-field").forEach(function (fieldWrap) {
      var input = fieldWrap.querySelector("input, textarea");
      if (!input) return;
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(fieldWrap);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (inFlight) return;

      var allValid = true;
      var firstInvalid = null;
      form.querySelectorAll(".kml-field").forEach(function (fieldWrap) {
        if (!validateField(fieldWrap)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = fieldWrap.querySelector("input, textarea");
        }
      });

      if (!allValid) {
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.className = "kml-form-status";
          statusEl.textContent = "";
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      inFlight = true;
      var origBtnText = submitBtn ? submitBtn.textContent : "REQUEST A QUOTE";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending your enquiry…";
      }
      if (statusEl) {
        statusEl.className = "kml-form-status kml-form-status--sending";
        statusEl.textContent = "Sending your enquiry…";
        statusEl.hidden = false;
      }

      var payload = {
        name: (form.elements.name && form.elements.name.value || "").trim(),
        email: (form.elements.email && form.elements.email.value || "").trim(),
        phone: (form.elements.phone && form.elements.phone.value || "").trim(),
        message: (form.elements.message && form.elements.message.value || "").trim(),
        sourcePage: window.location.pathname
      };

      var headers = { "Content-Type": "application/json" };
      if (isTestEnquiry || form.getAttribute("data-test-enquiry") === "1") {
        headers["X-KML-Test-Enquiry"] = "1";
      }

      fetch("/api/enquiry", {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (body) {
            return { status: res.status, ok: res.ok, body: body };
          });
        })
        .then(function (result) {
          inFlight = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origBtnText;
          }
          if (result.ok && result.body && result.body.accepted === true) {
            form.reset();
            if (statusEl) {
              statusEl.className = "kml-form-status kml-form-status--success";
              statusEl.textContent = "Thanks for getting in touch. We’ve received your enquiry and will get back to you.";
              statusEl.hidden = false;
            }
          } else {
            if (statusEl) {
              statusEl.className = "kml-form-status kml-form-status--error";
              statusEl.innerHTML =
                "<span>We couldn’t send your enquiry. Try again, or call <a href=\"tel:+447468585240\">07468 585240</a>.</span>" +
                "<div class=\"kml-form-status__actions\">" +
                "<a href=\"tel:+447468585240\">Call 07468 585240</a>" +
                "<a href=\"mailto:kmlplastering@yahoo.co.uk?subject=New%20KML%20website%20enquiry\">Email KML</a>" +
                "</div>";
              statusEl.hidden = false;
            }
          }
        })
        .catch(function () {
          inFlight = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origBtnText;
          }
          if (statusEl) {
            statusEl.className = "kml-form-status kml-form-status--error";
            statusEl.innerHTML =
              "<span>We couldn’t send your enquiry. Try again, or call <a href=\"tel:+447468585240\">07468 585240</a>.</span>" +
              "<div class=\"kml-form-status__actions\">" +
              "<a href=\"tel:+447468585240\">Call 07468 585240</a>" +
              "<a href=\"mailto:kmlplastering@yahoo.co.uk?subject=New%20KML%20website%20enquiry\">Email KML</a>" +
              "</div>";
            statusEl.hidden = false;
          }
        });
    });
  });

  // 3. Gallery category filter buttons + keyboard-accessible Lightbox
  var filterWrap = document.querySelector("[data-kml-filters]");
  var galleryFigures = Array.prototype.slice.call(document.querySelectorAll("[data-kml-gallery] figure[data-cat]"));

  if (filterWrap && galleryFigures.length) {
    filterWrap.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("button[data-filter]") : null;
      if (!btn) return;
      var selected = btn.getAttribute("data-filter");
      filterWrap.querySelectorAll("button[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      galleryFigures.forEach(function (fig) {
        var cats = (fig.getAttribute("data-cat") || "").split(",");
        fig.hidden = selected !== "all" && cats.indexOf(selected) === -1;
      });
    });
  }

  var lightbox = document.getElementById("kml-lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector(".kml-lightbox__media img");
    var lbTitle = lightbox.querySelector(".kml-lightbox__title");
    var lbCap = lightbox.querySelector(".kml-lightbox__caption");
    var lbClose = lightbox.querySelector(".kml-lightbox__close");
    var lbPrev = lightbox.querySelector("[data-lb-prev]");
    var lbNext = lightbox.querySelector("[data-lb-next]");
    var activeTriggers = [];
    var activeIndex = 0;
    var lastTrigger = null;

    function renderSlide(idx) {
      if (!activeTriggers.length) return;
      activeIndex = (idx + activeTriggers.length) % activeTriggers.length;
      var btn = activeTriggers[activeIndex];
      lbImg.src = btn.getAttribute("data-full-src") || "";
      lbImg.alt = btn.getAttribute("data-alt") || "";
      lbTitle.textContent = btn.getAttribute("data-title") || "";
      lbCap.textContent = btn.getAttribute("data-caption") || "";
    }

    function openLightbox(trigger) {
      activeTriggers = Array.prototype.slice
        .call(document.querySelectorAll("button[data-lightbox-item]"))
        .filter(function (b) {
          var fig = b.closest("figure");
          return !fig || !fig.hidden;
        });
      lastTrigger = trigger;
      var idx = activeTriggers.indexOf(trigger);
      renderSlide(idx >= 0 ? idx : 0);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("button[data-lightbox-item]") : null;
      if (trigger) {
        e.preventDefault();
        openLightbox(trigger);
        return;
      }
      if (!lightbox.hidden && e.target === lightbox) {
        closeLightbox();
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { renderSlide(activeIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { renderSlide(activeIndex + 1); });

    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") renderSlide(activeIndex - 1);
      else if (e.key === "ArrowRight") renderSlide(activeIndex + 1);
    });
  }

  // 4. Viewport-triggered playback + cursor spotlight on "How a project works" motion cards
  var processSections = document.querySelectorAll(".pbr-process");
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  processSections.forEach(function (sec) {
    if (prefersReduced) {
      sec.classList.add("is-in-view");
      return;
    }
    if ("IntersectionObserver" in window) {
      sec.setAttribute("data-motion-ready", "1");
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              sec.classList.add("is-in-view");
            } else {
              sec.classList.remove("is-in-view");
            }
          });
        },
        { threshold: 0.12 }
      );
      io.observe(sec);
    } else {
      sec.classList.add("is-in-view");
    }
  });

  document.querySelectorAll(".pbr-steps li").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x.toFixed(1) + "%");
      card.style.setProperty("--my", y.toFixed(1) + "%");
    });
  });
})();
