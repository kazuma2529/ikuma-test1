(function () {
  "use strict";

  // Mobile navigation
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    if (open) {
      mobileNav.removeAttribute("hidden");
    } else {
      mobileNav.setAttribute("hidden", "");
    }
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var open = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  // Smooth scroll for in-page links (respect reduced motion via CSS on html)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.pushState) {
          history.pushState(null, "", id);
        }
      }
    });
  });

  // FAQ accordion (single-open: opening one closes others)
  var faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      if (!expanded) {
        faqTriggers.forEach(function (other) {
          if (other === btn) return;
          other.setAttribute("aria-expanded", "false");
          var oid = other.getAttribute("aria-controls");
          var op = oid ? document.getElementById(oid) : null;
          if (op) op.setAttribute("hidden", "");
        });
        btn.setAttribute("aria-expanded", "true");
        panel.removeAttribute("hidden");
      } else {
        btn.setAttribute("aria-expanded", "false");
        panel.setAttribute("hidden", "");
      }
    });
  });

  // Contact form — demo validation + success
  var form = document.getElementById("contact-form");
  if (form) {
    var fieldsWrap = document.getElementById("form-fields");
    var successEl = document.getElementById("form-success");
    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var messageInput = document.getElementById("message");
    var nameErr = document.getElementById("name-error");
    var emailErr = document.getElementById("email-error");
    var messageErr = document.getElementById("message-error");

    function clearErrors() {
      [nameErr, emailErr, messageErr].forEach(function (el) {
        if (el) el.textContent = "";
      });
    }

    function validateEmail(value) {
      // pragmatic check
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    var resetDemoBtn = document.getElementById("form-reset-demo");
    if (resetDemoBtn) {
      resetDemoBtn.addEventListener("click", function () {
        if (successEl) successEl.setAttribute("hidden", "");
        if (fieldsWrap) fieldsWrap.removeAttribute("hidden");
        clearErrors();
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
      var ok = true;

      if (!nameInput || !nameInput.value.trim()) {
        ok = false;
        if (nameErr) nameErr.textContent = "お名前を入力してください。";
      }

      if (!emailInput || !emailInput.value.trim()) {
        ok = false;
        if (emailErr) emailErr.textContent = "メールアドレスを入力してください。";
      } else if (!validateEmail(emailInput.value)) {
        ok = false;
        if (emailErr) emailErr.textContent = "有効なメールアドレスを入力してください。";
      }

      if (!messageInput || !messageInput.value.trim()) {
        ok = false;
        if (messageErr) messageErr.textContent = "お問い合わせ内容を入力してください。";
      }

      if (!ok) return;

      form.reset();
      if (successEl) {
        successEl.removeAttribute("hidden");
      }
      if (fieldsWrap) {
        fieldsWrap.setAttribute("hidden", "");
      }
      if (successEl && typeof successEl.focus === "function") {
        successEl.focus();
      }
    });
  }
})();
