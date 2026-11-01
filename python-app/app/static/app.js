(function () {
  var MAX_PDF_BYTES = 10 * 1024 * 1024;

  var form = document.getElementById("analyze-form");
  var input = document.getElementById("pdf-input");
  var attach = document.getElementById("attach-btn");
  var chip = document.getElementById("pdf-chip");
  var nameEl = document.getElementById("pdf-name");
  var removeBtn = document.getElementById("pdf-remove");
  var errorEl = document.getElementById("pdf-error");
  var description = document.getElementById("description");

  if (form && input) {
    var submitBtn = form.querySelector('button[type="submit"]');

    attach.addEventListener("click", function () {
      input.click();
    });

    input.addEventListener("change", function () {
      var file = input.files[0];
      errorEl.textContent = "";
      if (!file) return;
      if (file.type !== "application/pdf") {
        input.value = "";
        errorEl.textContent = form.dataset.notPdf;
        return;
      }
      if (file.size > MAX_PDF_BYTES) {
        input.value = "";
        errorEl.textContent = form.dataset.tooLarge;
        return;
      }
      nameEl.textContent = file.name;
      chip.hidden = false;
      attach.hidden = true;
    });

    removeBtn.addEventListener("click", function () {
      input.value = "";
      chip.hidden = true;
      attach.hidden = false;
    });

    form.addEventListener("submit", function () {
      if (submitBtn && submitBtn.dataset.analyzing) {
        submitBtn.disabled = true;
        submitBtn.textContent = submitBtn.dataset.analyzing;
      }
    });
  }

  document.querySelectorAll("[data-example]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (description) description.value = btn.dataset.example;
    });
  });
})();
