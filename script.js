(function () {
  var LABEL = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

  function normalize(input) {
    var raw = String(input || "").trim().toLowerCase();
    if (!raw) return { ok: false, error: "Nothing entered in the search bar." };
    if (raw.length > 63) return { ok: false, error: "Name cannot be longer than 63 characters." };
    var periods = raw.split(".").length - 1;
    if (periods > 1) {
      return { ok: false, error: 'Only one period allowed. Do not include "www." in your search.' };
    }
    if (raw.charAt(0) === ".") return { ok: false, error: "Name cannot start with a period." };
    if (periods === 1) {
      var dot = raw.lastIndexOf(".");
      var tld = raw.slice(dot + 1);
      var label = raw.slice(0, dot);
      if (tld !== "rd") return { ok: false, error: "This NIC only searches .rd names." };
      if (!label || !LABEL.test(label)) {
        return { ok: false, error: "Use letters, digits and hyphens only. A label cannot start or end with a hyphen." };
      }
      return { ok: true, name: label + ".rd" };
    }
    if (raw === "rd") return { ok: false, error: "Enter a name, for example example.rd — not the TLD on its own." };
    if (!LABEL.test(raw)) {
      return { ok: false, error: "Use letters, digits and hyphens only. A label cannot start or end with a hyphen." };
    }
    return { ok: true, name: raw + ".rd" };
  }

  var params = new URLSearchParams(location.search);
  var rawMissing = params.get("notfound");
  if (rawMissing) {
    var missing = rawMissing;
    try { missing = decodeURIComponent(rawMissing); } catch (e) {}
    missing = missing.replace(/\.$/, "");
    var bar = document.createElement("div");
    bar.id = "hns-notfound-banner";
    bar.setAttribute("role", "status");
    var inner = document.createElement("div");
    inner.className = "hns-banner-inner";
    var span = document.createElement("span");
    var strong = document.createElement("strong");
    strong.textContent = "Could not resolve";
    var code = document.createElement("code");
    code.className = "hns-name";
    code.textContent = missing;
    span.appendChild(strong);
    span.appendChild(document.createTextNode(" "));
    span.appendChild(code);
    span.appendChild(document.createTextNode(", name not found. Reasons: No DNS records, incorrect DNS/host setup, or does not exist."));
    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", function () { bar.remove(); });
    inner.appendChild(span);
    inner.appendChild(close);
    bar.appendChild(inner);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  // Called once on load (for forms in the page body) and again after the
  // header / sidebars / footer components have been inserted.
  window.rdnicInit = function () {
    var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (!file || file.indexOf(".") === -1) file = "index.html";
    var navs = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < navs.length; i++) {
      if (navs[i].getAttribute("data-nav") === file) {
        navs[i].classList.add("here");
        navs[i].setAttribute("aria-current", "page");
      }
    }

    var forms = document.querySelectorAll("form.search-form");
    for (var f = 0; f < forms.length; f++) {
      if (forms[f].getAttribute("data-bound")) continue;
      forms[f].setAttribute("data-bound", "1");
      forms[f].addEventListener("submit", function (event) {
        var input = this.querySelector('input[name="q"]');
        var result = normalize(input.value);
        var old = this.querySelector(".form-error");
        if (old) old.remove();
        if (!result.ok) {
          event.preventDefault();
          var p = document.createElement("p");
          p.className = "form-error";
          p.setAttribute("role", "alert");
          p.textContent = result.error;
          this.appendChild(p);
          return;
        }
        input.value = result.name;
      });
    }
  };

  var box = document.getElementById("search-result");
  if (box) {
    var q = params.get("q");
    if (q) {
      var found = normalize(q);
      var field = document.getElementById("reg-search");
      if (field) field.value = q;
      if (!found.ok) {
        var err = document.createElement("p");
        err.className = "form-error";
        err.setAttribute("role", "alert");
        err.textContent = found.error;
        box.appendChild(err);
      } else {
        if (field) field.value = found.name;
        var panel = document.createElement("div");
        panel.className = "panel";
        var cap = document.createElement("div");
        cap.className = "caption";
        cap.textContent = "Search result";
        var body = document.createElement("div");
        body.className = "body";
        var line = document.createElement("p");
        line.appendChild(document.createTextNode("Name: "));
        var nameCode = document.createElement("code");
        nameCode.className = "mono";
        nameCode.textContent = found.name;
        line.appendChild(nameCode);
        var actions = document.createElement("p");
        var whois = document.createElement("a");
        whois.className = "btn";
        whois.href = "https://shakeshift.com/whois/" + encodeURIComponent(found.name);
        whois.textContent = "WHOIS " + found.name + " on Shakeshift";
        var avail = document.createElement("a");
        avail.className = "btn btn-plain";
        avail.href = "https://www.namebase.io/search?q=" + encodeURIComponent(found.name);
        avail.textContent = "Check availability at Namebase";
        actions.appendChild(whois);
        actions.appendChild(document.createTextNode(" "));
        actions.appendChild(avail);
        var note = document.createElement("p");
        note.className = "small";
        note.textContent = "Shakeshift is the WHOIS operator for .rd. Namebase shows whether the name can be registered and takes the USD 2.25 yearly fee.";
        body.appendChild(line);
        body.appendChild(actions);
        body.appendChild(note);
        panel.appendChild(cap);
        panel.appendChild(body);
        box.appendChild(panel);
      }
    }
  }

  window.rdnicInit();
})();
