export const SIGN_IN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CrimePulse - Sign in</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1.5rem;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#0f1c2e;background:radial-gradient(circle at top left,#dbeafe,transparent 45%),radial-gradient(circle at bottom right,#e0e7ff,transparent 40%),#f8fafc}
.card{width:100%;max-width:26rem;background:#fff;border-radius:1.25rem;box-shadow:0 20px 50px -20px rgba(15,28,46,.25);padding:2.25rem 2rem}
.brand{display:flex;flex-direction:column;align-items:center;gap:.5rem;margin-bottom:1.75rem}
.brand-mark{display:inline-flex;width:3rem;height:3rem;align-items:center;justify-content:center;border-radius:.9rem;background:linear-gradient(135deg,#1d3f63,#2563eb);color:#fff;font-size:1.4rem}
.brand-name{font-size:1.15rem;font-weight:700;letter-spacing:.02em}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:.25rem;padding:.25rem;margin-bottom:1.5rem;background:#eef2f7;border-radius:.75rem}
.tab{height:2.4rem;border:0;border-radius:.6rem;background:transparent;color:#5b6b7f;font:inherit;font-weight:600;font-size:.9rem;cursor:pointer}
.tab[aria-selected=true]{background:#fff;color:#0f1c2e;box-shadow:0 1px 3px rgba(15,28,46,.12)}
h1{font-size:1.35rem;margin:0 0 .35rem;font-weight:700}
.sub{margin:0 0 1.5rem;color:#5b6b7f;font-size:.92rem}
label{display:block;font-size:.85rem;font-weight:500;margin:0 0 .35rem}
input{width:100%;height:2.6rem;padding:0 .9rem;margin-bottom:1rem;border-radius:.6rem;border:1px solid #d5dde8;background:#fff;color:inherit;font:inherit;font-size:.95rem}
input:focus{outline:2px solid #2563eb;outline-offset:1px;border-color:transparent}
button[type=submit]{width:100%;height:2.7rem;margin-top:.25rem;border:0;border-radius:.6rem;background:linear-gradient(135deg,#1d3f63,#2563eb);color:#fff;font:inherit;font-weight:600;cursor:pointer}
button[type=submit]:hover{filter:brightness(1.05)}
button:disabled{opacity:.6;cursor:default}
.msg{min-height:1.25rem;margin:0 0 .5rem;font-size:.85rem;color:#b91c1c}
.switch{margin:1.25rem 0 0;text-align:center;font-size:.9rem;color:#5b6b7f}
.switch a{color:#2563eb;font-weight:600;cursor:pointer}
.hidden{display:none}
</style>
</head>
<body>
<main class="card">
  <div class="brand">
    <span class="brand-mark">&#9878;</span>
    <span class="brand-name">CrimePulse</span>
  </div>

  <div class="tabs" role="tablist">
    <button type="button" class="tab" id="tab-client" role="tab" aria-selected="true" aria-controls="panel-client">Client</button>
    <button type="button" class="tab" id="tab-lawyer" role="tab" aria-selected="false" aria-controls="panel-lawyer">Lawyer</button>
  </div>

  <section id="panel-lawyer" role="tabpanel" class="hidden">
    <h1 id="lawyer-title">Lawyer sign in</h1>
    <p class="sub" id="lawyer-sub">Secure access for legal professionals.</p>
    <form id="lawyer-form">
      <div id="lawyer-name-field" class="hidden">
        <label for="lawyer-name">Full name</label>
        <input id="lawyer-name" autocomplete="name" placeholder="Full name">
      </div>
      <label for="lawyer-email">Email</label>
      <input id="lawyer-email" type="email" autocomplete="username" required placeholder="you@lawfirm.com">
      <label for="lawyer-password">Password</label>
      <input id="lawyer-password" type="password" autocomplete="current-password" required minlength="8" placeholder="Password">
      <p class="msg" id="lawyer-msg" role="alert"></p>
      <button type="submit" id="lawyer-submit">Sign in to portal</button>
    </form>
    <p class="switch"><span id="lawyer-switch-text">New lawyer?</span> <a id="lawyer-toggle">Create account.</a></p>
  </section>

  <section id="panel-client" role="tabpanel">
    <h1 id="client-title">Welcome back</h1>
    <p class="sub" id="client-sub">Manage your legal matters with ease.</p>
    <form id="client-form">
      <div id="client-name-field" class="hidden">
        <label for="client-name">Full name</label>
        <input id="client-name" autocomplete="name" placeholder="Full name">
      </div>
      <label for="client-email">Email</label>
      <input id="client-email" type="email" autocomplete="username" required placeholder="Email address">
      <label for="client-password">Password</label>
      <input id="client-password" type="password" autocomplete="current-password" required minlength="8" placeholder="Password">
      <p class="msg" id="client-msg" role="alert"></p>
      <button type="submit" id="client-submit">Continue to account</button>
    </form>
    <p class="switch"><span id="client-switch-text">Don't have an account?</span> <a id="client-toggle">Sign up now.</a></p>
  </section>
</main>
<script>
(function () {
  var AUTH = "_agent-native/auth/ba";
  var ACTIONS = "_agent-native/actions";

  function postJson(url, body) {
    return fetch(url, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, data: data };
      });
    });
  }

  function errorText(data, fallback) {
    return data.message || data.error || fallback;
  }

  var tabs = {
    client: { tab: document.getElementById("tab-client"), panel: document.getElementById("panel-client") },
    lawyer: { tab: document.getElementById("tab-lawyer"), panel: document.getElementById("panel-lawyer") }
  };

  function showTab(name) {
    Object.keys(tabs).forEach(function (key) {
      var active = key === name;
      tabs[key].tab.setAttribute("aria-selected", String(active));
      tabs[key].panel.classList.toggle("hidden", !active);
    });
  }

  tabs.client.tab.addEventListener("click", function () { showTab("client"); });
  tabs.lawyer.tab.addEventListener("click", function () { showTab("lawyer"); });

  var lawyerForm = document.getElementById("lawyer-form");
  var lawyerMsg = document.getElementById("lawyer-msg");
  var lawyerSubmit = document.getElementById("lawyer-submit");
  var lawyerName = document.getElementById("lawyer-name");
  var lawyerNameField = document.getElementById("lawyer-name-field");
  var lawyerPassword = document.getElementById("lawyer-password");
  var lawyerSignUp = false;

  function enterLawyerPortal(noAccessMessage) {
    return fetch(ACTIONS + "/list-cases", { credentials: "same-origin" })
      .then(function (res) { return res.ok ? res.json() : {}; })
      .then(function (data) {
        if (data.role === "lawyer" || data.role === "admin") {
          window.location.replace("/lawyer");
          return;
        }
        return fetch("_agent-native/auth/logout", { method: "POST", credentials: "same-origin" })
          .then(function () {
            lawyerMsg.textContent = noAccessMessage;
            lawyerSubmit.disabled = false;
          });
      });
  }

  function renderLawyerMode() {
    lawyerNameField.classList.toggle("hidden", !lawyerSignUp);
    lawyerName.required = lawyerSignUp;
    lawyerPassword.autocomplete = lawyerSignUp ? "new-password" : "current-password";
    document.getElementById("lawyer-title").textContent = lawyerSignUp ? "Create lawyer account" : "Lawyer sign in";
    document.getElementById("lawyer-sub").textContent = lawyerSignUp
      ? "Use the same email an admin added for you."
      : "Secure access for legal professionals.";
    lawyerSubmit.textContent = lawyerSignUp ? "Create account" : "Sign in to portal";
    document.getElementById("lawyer-switch-text").textContent = lawyerSignUp
      ? "Already have an account?"
      : "New lawyer?";
    document.getElementById("lawyer-toggle").textContent = lawyerSignUp ? "Sign in." : "Create account.";
    lawyerMsg.textContent = "";
  }

  document.getElementById("lawyer-toggle").addEventListener("click", function () {
    lawyerSignUp = !lawyerSignUp;
    renderLawyerMode();
  });

  lawyerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    lawyerMsg.textContent = "";
    lawyerSubmit.disabled = true;
    var email = document.getElementById("lawyer-email").value.trim();
    var password = lawyerPassword.value;
    var request = lawyerSignUp
      ? postJson(AUTH + "/sign-up/email", { name: lawyerName.value.trim(), email: email, password: password })
      : postJson(AUTH + "/sign-in/email", { email: email, password: password });
    request
      .then(function (result) {
        if (!result.ok) {
          lawyerMsg.textContent = errorText(result.data, lawyerSignUp ? "Could not create the account. Try again." : "The email or password is incorrect.");
          lawyerSubmit.disabled = false;
          return;
        }
        return enterLawyerPortal(lawyerSignUp
          ? "Account created. Ask an admin to add this email as a lawyer, then sign in here."
          : "This account does not have lawyer access.");
      })
      .catch(function () {
        lawyerMsg.textContent = "Could not reach the server. Try again.";
        lawyerSubmit.disabled = false;
      });
  });

  var signUp = false;
  var clientForm = document.getElementById("client-form");
  var clientMsg = document.getElementById("client-msg");
  var clientSubmit = document.getElementById("client-submit");
  var clientName = document.getElementById("client-name");
  var clientNameField = document.getElementById("client-name-field");
  var clientPassword = document.getElementById("client-password");

  function renderClientMode() {
    clientNameField.classList.toggle("hidden", !signUp);
    clientName.required = signUp;
    clientPassword.autocomplete = signUp ? "new-password" : "current-password";
    document.getElementById("client-title").textContent = signUp ? "Create your account" : "Welcome back";
    document.getElementById("client-sub").textContent = signUp
      ? "Start with your name, email and a password."
      : "Manage your legal matters with ease.";
    clientSubmit.textContent = signUp ? "Create account" : "Continue to account";
    document.getElementById("client-switch-text").textContent = signUp
      ? "Already have an account?"
      : "Don't have an account?";
    document.getElementById("client-toggle").textContent = signUp ? "Sign in." : "Sign up now.";
    clientMsg.textContent = "";
  }

  document.getElementById("client-toggle").addEventListener("click", function () {
    signUp = !signUp;
    renderClientMode();
  });

  clientForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clientMsg.textContent = "";
    clientSubmit.disabled = true;
    var email = document.getElementById("client-email").value.trim();
    var password = clientPassword.value;
    var request = signUp
      ? postJson(AUTH + "/sign-up/email", { name: clientName.value.trim(), email: email, password: password })
      : postJson(AUTH + "/sign-in/email", { email: email, password: password });
    request
      .then(function (result) {
        if (!result.ok) {
          clientMsg.textContent = errorText(result.data, "Something went wrong. Try again.");
          clientSubmit.disabled = false;
          return;
        }
        window.location.replace("/");
      })
      .catch(function () {
        clientMsg.textContent = "Could not reach the server. Try again.";
        clientSubmit.disabled = false;
      });
  });
})();
</script>
</body>
</html>
`;
