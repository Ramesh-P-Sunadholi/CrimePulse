export const SIGN_IN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CrimePulse - Sign in</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#fff;color:#0f1c2e}
.split{display:grid;grid-template-columns:1fr 1fr;min-height:100vh}
.panel{display:flex;align-items:center;justify-content:center;padding:3rem 2rem}
.lawyer{background:#0c1a2b;color:#fff}
.card{width:100%;max-width:22rem}
.brand{display:flex;align-items:center;gap:.6rem;font-size:1.2rem;font-weight:600;margin-bottom:2.5rem}
.brand-mark{display:inline-flex;width:2.25rem;height:2.25rem;align-items:center;justify-content:center;border-radius:.5rem;background:#1d3f63;color:#fff}
.lawyer .brand-mark{background:#2563eb}
h1{font-size:2rem;line-height:1.2;margin:0 0 .5rem;font-weight:700}
.sub{margin:0 0 2rem;color:#5b6b7f}
.lawyer .sub{color:#b8c4d3}
label{display:block;font-size:.85rem;font-weight:500;margin:0 0 .35rem}
input{width:100%;height:2.75rem;padding:0 .9rem;margin-bottom:1rem;border-radius:.5rem;border:1px solid #cdd6e1;background:#f3f6fa;color:inherit;font:inherit;font-size:.95rem}
input:focus{outline:2px solid #2563eb;outline-offset:1px}
.lawyer input{background:transparent;border-color:#3b4f68;color:#fff}
.lawyer input::placeholder{color:#8ea0b5}
button[type=submit]{width:100%;height:2.75rem;border:0;border-radius:.5rem;background:#1d3f63;color:#fff;font:inherit;font-weight:600;letter-spacing:.02em;cursor:pointer}
.lawyer button[type=submit]{background:#2563eb}
button:disabled{opacity:.6;cursor:default}
.msg{min-height:1.25rem;margin:0 0 .75rem;font-size:.85rem;color:#b91c1c}
.lawyer .msg{color:#fca5a5}
.switch{margin:1.25rem 0 0;text-align:center;font-size:.9rem;color:#5b6b7f}
.switch a{color:#1d3f63;font-weight:600;cursor:pointer}
.hidden{display:none}
@media (max-width:820px){.split{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="split">
  <section class="panel lawyer">
    <div class="card">
      <div class="brand"><span class="brand-mark">&#9878;</span>CrimePulse</div>
      <h1>Lawyer Sign In</h1>
      <p class="sub">Secure access for legal professionals.</p>
      <form id="lawyer-form">
        <label for="lawyer-email">Email</label>
        <input id="lawyer-email" type="email" autocomplete="username" required placeholder="you@lawfirm.com">
        <label for="lawyer-password">Password</label>
        <input id="lawyer-password" type="password" autocomplete="current-password" required placeholder="Password">
        <p class="msg" id="lawyer-msg" role="alert"></p>
        <button type="submit" id="lawyer-submit">Sign in to portal</button>
      </form>
    </div>
  </section>
  <section class="panel">
    <div class="card">
      <div class="brand"><span class="brand-mark">&#9878;</span>CrimePulse</div>
      <h1 id="client-title">Welcome Back, Client</h1>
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
    </div>
  </section>
</div>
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

  var lawyerForm = document.getElementById("lawyer-form");
  var lawyerMsg = document.getElementById("lawyer-msg");
  var lawyerSubmit = document.getElementById("lawyer-submit");

  lawyerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    lawyerMsg.textContent = "";
    lawyerSubmit.disabled = true;
    postJson(AUTH + "/sign-in/email", {
      email: document.getElementById("lawyer-email").value.trim(),
      password: document.getElementById("lawyer-password").value
    })
      .then(function (result) {
        if (!result.ok) {
          lawyerMsg.textContent = errorText(result.data, "The email or password is incorrect.");
          lawyerSubmit.disabled = false;
          return;
        }
        return fetch(ACTIONS + "/list-cases", { credentials: "same-origin" })
          .then(function (res) { return res.ok ? res.json() : {}; })
          .then(function (data) {
            if (data.role === "lawyer" || data.role === "admin") {
              window.location.replace("/lawyer");
              return;
            }
            return fetch("_agent-native/auth/logout", { method: "POST", credentials: "same-origin" })
              .then(function () {
                lawyerMsg.textContent = "This account does not have lawyer access.";
                lawyerSubmit.disabled = false;
              });
          });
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
    document.getElementById("client-title").textContent = signUp ? "Create Your Account" : "Welcome Back, Client";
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
