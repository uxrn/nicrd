(function () {
  // Inserts the shared pieces. The component files are scripts (components/*.js)
  // because a page opened from disk cannot read other local HTML files.
  function mount() {
    var slots = document.querySelectorAll("[data-component]");
    for (var i = 0; i < slots.length; i++) {
      var key = slots[i].getAttribute("data-component");
      var html = window.RDNIC_PARTS && window.RDNIC_PARTS[key];
      if (html) slots[i].outerHTML = html;
      else slots[i].innerHTML = '<p class="form-error">Missing component: ' + key + "</p>";
    }
    if (typeof window.rdnicInit === "function") window.rdnicInit();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
