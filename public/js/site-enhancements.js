(function () {
  "use strict";

  // 1. Handle Case Study modal cards and any out-of-scope links cleanly
  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest("a[data-unbuilt-route='true'], a[data-case-study='true']") : null;
    if (!link) return;
    e.preventDefault();

    var workItem = link.closest(".work-item");
    if (workItem && window.jQuery && window.jQuery.fancybox) {
      var img = workItem.querySelector("img");
      var titleEl = workItem.querySelector("h3");
      var desc = link.getAttribute("data-project-copy") || "";
      var titleText = titleEl ? titleEl.textContent.trim() : "";
      var captionHtml = titleText
        ? "<strong>" + titleText + "</strong>" + (desc ? "<br>" + desc : "")
        : desc;
      var fullSrc = link.getAttribute("data-full-src");
      if (fullSrc || (img && img.src)) {
        window.jQuery.fancybox.open([
          {
            src: fullSrc || img.currentSrc || img.src,
            opts: {
              caption: captionHtml
            }
          }
        ]);
        return;
      }
    }

    var quoteForm = document.getElementById("pbr-quote");
    if (quoteForm) {
      quoteForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // 2. Local Contact Form 7 interactive validation, spinner & S.T. Plastering feedback
  function clearFieldError(wrap) {
    var tip = wrap.querySelector(".wpcf7-not-valid-tip");
    if (tip) tip.remove();
    var ctrl = wrap.querySelector(".wpcf7-form-control");
    if (ctrl) {
      ctrl.classList.remove("wpcf7-not-valid");
      ctrl.setAttribute("aria-invalid", "false");
    }
  }

  function setFieldError(wrap, message) {
    clearFieldError(wrap);
    var ctrl = wrap.querySelector(".wpcf7-form-control");
    if (ctrl) {
      ctrl.classList.add("wpcf7-not-valid");
      ctrl.setAttribute("aria-invalid", "true");
    }
    var tip = document.createElement("span");
    tip.className = "wpcf7-not-valid-tip";
    tip.setAttribute("aria-hidden", "true");
    tip.textContent = message;
    wrap.appendChild(tip);
  }

  document.querySelectorAll(".wpcf7 form.wpcf7-form").forEach(function (form) {
    var submitBtn = form.querySelector('input[type="submit"], button[type="submit"]');
    if (submitBtn && !form.querySelector(".wpcf7-spinner")) {
      var spinner = document.createElement("span");
      spinner.className = "wpcf7-spinner";
      submitBtn.insertAdjacentElement("afterend", spinner);
    }

    form.addEventListener("input", function (e) {
      var wrap = e.target && e.target.closest ? e.target.closest(".wpcf7-form-control-wrap") : null;
      if (wrap) clearFieldError(wrap);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var responseOutput = form.querySelector(".wpcf7-response-output");
      var hasError = false;

      form.querySelectorAll(".wpcf7-form-control-wrap").forEach(function (wrap) {
        clearFieldError(wrap);
        var ctrl = wrap.querySelector(".wpcf7-form-control");
        if (!ctrl) return;
        var val = (ctrl.value || "").trim();
        if (ctrl.classList.contains("wpcf7-validates-as-required") && !val) {
          setFieldError(wrap, "Please fill out this field.");
          hasError = true;
        } else if (val && ctrl.classList.contains("wpcf7-validates-as-email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setFieldError(wrap, "Please enter an email address.");
          hasError = true;
        }
      });

      form.classList.remove("init", "invalid", "sent", "submitting");
      form.classList.add("submitting");
      form.setAttribute("data-status", "submitting");

      setTimeout(function () {
        form.classList.remove("submitting");
        if (hasError) {
          form.classList.add("invalid");
          form.setAttribute("data-status", "invalid");
          if (responseOutput) {
            responseOutput.textContent = "We couldn’t send your message. Please try again or call us on 07875 512213.";
            responseOutput.removeAttribute("aria-hidden");
          }
        } else {
          form.classList.add("sent");
          form.setAttribute("data-status", "sent");
          form.reset();
          if (responseOutput) {
            responseOutput.textContent = "Thanks for getting in touch. We’ve received your enquiry and will be in touch about your project.";
            responseOutput.removeAttribute("aria-hidden");
          }
        }
      }, 350);
    });
  });

  // 3. Header search form routes cleanly across S.T. Plastering pages & articles
  var searchRoutes = [
    { keywords: ["dry lining", "plasterboard", "partition", "boarding"], url: "/dry-lining/" },
    { keywords: ["coving", "spotlight", "textured ceiling", "finishing"], url: "/plastering/#finishing-touches" },
    { keywords: ["pebbledash"], url: "/pebbledash-render-solutions/" },
    { keywords: ["colour", "color", "shade"], url: "/colours-for-rendering/" },
    { keywords: ["last", "lifespan"], url: "/how-long-does-silicone-render-last/" },
    { keywords: ["weather", "rain"], url: "/how-exterior-render-protects-your-home/" },
    { keywords: ["applied", "process"], url: "/how-silicone-render-is-applied/" },
    { keywords: ["silicone", "render"], url: "/silicone-render/" },
    { keywords: ["plaster", "skimming", "skim"], url: "/plastering/" },
    { keywords: ["gallery", "photo", "image"], url: "/gallery/" },
    { keywords: ["case", "project", "study", "studies"], url: "/case-studies/" },
    { keywords: ["blog", "guide", "advice", "article"], url: "/blog/" },
    { keywords: ["contact", "quote", "phone", "email", "wickford"], url: "/contact-us/" }
  ];

  document.querySelectorAll('form[role="search"]').forEach(function (sform) {
    sform.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = sform.querySelector('input[name="s"]');
      var q = ((input && input.value) || "").toLowerCase().trim();
      if (!q) return;
      for (var i = 0; i < searchRoutes.length; i++) {
        for (var j = 0; j < searchRoutes[i].keywords.length; j++) {
          if (q.indexOf(searchRoutes[i].keywords[j]) !== -1) {
            window.location.href = searchRoutes[i].url;
            return;
          }
        }
      }
      window.location.href = "/";
    });
  });
})();

// Interactive cursor spotlight on "How a project works" motion feature cards
(function () {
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
