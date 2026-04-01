(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  function setNavOpen(open) {
    if (!siteNav || !navToggle) return;
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    document.body.classList.toggle("nav-locked", open);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!siteNav.classList.contains("is-open"));
    });

    siteNav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  var form = document.getElementById("contactForm");
  var footnote = document.getElementById("formFootnote");
  var success = document.getElementById("formSuccess");

  function showError(id, msg) {
    var el = document.getElementById("err-" + id);
    if (el) el.textContent = msg || "";
  }

  function clearErrors() {
    ["parentName", "email", "childAge", "message"].forEach(function (id) {
      showError(id, "");
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();

      var parentName = document.getElementById("parentName");
      var email = document.getElementById("email");
      var phone = document.getElementById("phone");
      var childAge = document.getElementById("childAge");
      var message = document.getElementById("message");

      var ok = true;
      if (!parentName || !parentName.value.trim()) {
        showError("parentName", "Vui lòng nhập tên của bạn.");
        ok = false;
      }
      if (!email || !email.value.trim()) {
        showError("email", "Vui lòng nhập email của bạn.");
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError("email", "Vui lòng nhập địa chỉ email hợp lệ.");
        ok = false;
      }
      if (!childAge || !childAge.value.trim()) {
        showError("childAge", "Vui lòng cho chúng tôi biết tuổi của bé hoặc chương trình quan tâm.");
        ok = false;
      }
      if (!message || !message.value.trim()) {
        showError("message", "Vui lòng thêm một lời nhắn ngắn.");
        ok = false;
      }

      if (!ok) return;

      var to = "hello@littlemeadow.example";
      var subject = encodeURIComponent("Little Meadow — yêu cầu từ " + parentName.value.trim());
      var bodyLines = [
        "Tên: " + parentName.value.trim(),
        "Email: " + email.value.trim(),
        "Điện thoại: " + (phone && phone.value.trim() ? phone.value.trim() : "(không cung cấp)"),
        "Bé / Chương trình: " + childAge.value.trim(),
        "",
        message.value.trim(),
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));
      var mailto = "mailto:" + to + "?subject=" + subject + "&body=" + body;

      window.location.href = mailto;

      if (footnote) footnote.hidden = true;
      if (success) success.hidden = false;
      form.reset();
    });
  }
})();
