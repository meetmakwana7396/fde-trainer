/* Connects the page to Supabase (login and data) and to the Netlify function (scenario writing and scoring).
   The page code in app.js talks to a small "claude.use(...)" interface; this file provides it. */
(function () {
  var cfg = window.APP_CONFIG || {};
  // Read the address before the client starts: it removes the sign-in details from it.
  var recovering = /(^|[#&])type=recovery(&|$)/.test(location.hash);
  var linkFailed = /(^|[#&])error_(code|description)=/.test(location.hash);
  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  var session = null, isAdmin = false;
  var readyResolve;
  var ready = new Promise(function (r) { readyResolve = r; });

  /* ---------- login ---------- */
  function showLogin(msg) {
    var box = document.getElementById("authbox");
    if (!box) {
      box = document.createElement("div");
      box.id = "authbox";
      box.className = "stage";
      box.style.maxWidth = "420px";
      box.innerHTML =
        '<div class="center" id="authArt"></div>' +
        '<h2>Sign in</h2>' +
        '<p class="mute">Use your email and a password. New here? Choose "Create account".</p>' +
        '<label><b>Email</b><br><input id="authEmail" type="email" autocomplete="email" style="width:100%;font:inherit;padding:9px;margin:4px 0 12px;border:1px solid var(--line2);border-radius:10px;background:var(--card);color:var(--ink)"></label>' +
        '<label><b>Password</b><br><input id="authPass" type="password" autocomplete="current-password" style="width:100%;font:inherit;padding:9px;margin:4px 0 12px;border:1px solid var(--line2);border-radius:10px;background:var(--card);color:var(--ink)"></label>' +
        '<div class="btns" style="margin-top:4px"><button id="authIn">Sign in</button><button id="authUp" class="ghost">Create account</button></div>' +
        '<p style="margin:12px 0 0"><button id="authForgot" class="ghost small">Forgot password?</button></p>' +
        '<p class="mute" id="authMsg" style="margin-top:12px"></p>';
      var boot = document.getElementById("v-boot");
      boot.parentNode.insertBefore(box, boot);
      document.getElementById("authArt").appendChild(window.ART.draw("chat"));
      document.getElementById("authIn").onclick = function () { submit("in"); };
      document.getElementById("authUp").onclick = function () { submit("up"); };
      document.getElementById("authForgot").onclick = forgot;
      document.getElementById("authPass").addEventListener("keydown", function (e) { if (e.key === "Enter") submit("in"); });
    }
    document.getElementById("v-boot").hidden = true;
    document.getElementById("who").textContent = "Please sign in.";
    if (msg) document.getElementById("authMsg").textContent = msg;
  }
  async function submit(kind) {
    var email = document.getElementById("authEmail").value.trim();
    var pass = document.getElementById("authPass").value;
    var msg = document.getElementById("authMsg");
    if (!email || pass.length < 6) { msg.textContent = "Enter your email and a password of at least 6 characters."; return; }
    msg.textContent = "Working…";
    try {
      var r = kind === "up"
        ? await sb.auth.signUp({ email: email, password: pass })
        : await sb.auth.signInWithPassword({ email: email, password: pass });
      if (r.error) { msg.textContent = r.error.message; return; }
      if (r.data && r.data.session) { await onSession(r.data.session); return; }
      msg.textContent = "Account created. Check your email to confirm it, then sign in.";
    } catch (e) { msg.textContent = "Could not reach the sign-in service. Try again."; }
  }
  async function forgot() {
    var email = document.getElementById("authEmail").value.trim();
    var msg = document.getElementById("authMsg");
    if (!email) { msg.textContent = "Enter your email above, then choose Forgot password."; return; }
    msg.textContent = "Working…";
    try {
      var r = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
      msg.textContent = r.error ? r.error.message : "If that email has an account, a reset link is on its way. Open it on this device.";
    } catch (e) { msg.textContent = "Could not reach the sign-in service. Try again."; }
  }
  /* Shown after someone opens the link in the reset email. */
  function showNewPassword(s) {
    if (document.getElementById("resetbox")) return;
    var box = document.createElement("div");
    box.id = "resetbox";
    box.className = "stage";
    box.style.maxWidth = "420px";
    box.innerHTML =
      '<h2>Choose a new password</h2>' +
      '<label><b>New password</b><br><input id="newPass" type="password" autocomplete="new-password" style="width:100%;font:inherit;padding:9px;margin:4px 0 12px;border:1px solid var(--line2);border-radius:10px;background:var(--card);color:var(--ink)"></label>' +
      '<div class="btns" style="margin-top:4px"><button id="newPassSave">Save password</button></div>' +
      '<p class="mute" id="newPassMsg" style="margin-top:12px"></p>';
    var boot = document.getElementById("v-boot");
    boot.parentNode.insertBefore(box, boot);
    boot.hidden = true;
    document.getElementById("who").textContent = "Resetting your password.";
    var input = document.getElementById("newPass"), btn = document.getElementById("newPassSave");
    async function save() {
      var msg = document.getElementById("newPassMsg");
      if (input.value.length < 6) { msg.textContent = "Use at least 6 characters."; return; }
      btn.disabled = true; msg.textContent = "Working…";
      try {
        var r = await sb.auth.updateUser({ password: input.value });
        if (r.error) { msg.textContent = r.error.message; btn.disabled = false; return; }
        box.remove(); recovering = false;
        await onSession(s);
      } catch (e) { msg.textContent = "Could not reach the sign-in service. Try again."; btn.disabled = false; }
    }
    btn.onclick = save;
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") save(); });
  }
  async function onSession(s) {
    session = s;
    try {
      var a = await sb.from("admins").select("user_id").eq("user_id", s.user.id).maybeSingle();
      isAdmin = !!(a && a.data);
    } catch (e) { isAdmin = false; }
    var box = document.getElementById("authbox");
    if (box) box.remove();
    document.getElementById("v-boot").hidden = false;
    document.getElementById("bootmsg").textContent = "Loading…";
    readyResolve(s);
  }
  async function init() {
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      document.getElementById("bootmsg").textContent = "This site is not configured yet. Add the Supabase settings (see README).";
      return;
    }
    try {
      var r = await sb.auth.getSession();
      var s = r.data && r.data.session;
      if (s && recovering) showNewPassword(s);
      else if (s) await onSession(s);
      else showLogin(linkFailed ? "That link has expired or was already used. Enter your email and choose Forgot password again." : "");
    } catch (e) { showLogin("Could not reach the sign-in service."); }
  }
  sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT" && session) location.reload(); });

  /* ---------- the person's own Gemini key: kept in this browser only, one per account ---------- */
  function keyName() { return "geminiKey:" + session.user.id; }
  function ownKey() { try { return localStorage.getItem(keyName()) || ""; } catch (e) { return ""; } }
  /* ---------- identity ---------- */
  var user = {
    id: async function () { return session.user.id; },
    isOwner: async function () { return isAdmin; },
    canEdit: async function () { return isAdmin; },
    can: async function () { return true; },
    me: async function () {
      return { id: session.user.id, name: session.user.email || "", email: session.user.email || "", isOwner: isAdmin, canEdit: isAdmin };
    },
    changeEmail: async function (email) {
      var r = await sb.auth.updateUser({ email: email }, { emailRedirectTo: location.origin + location.pathname });
      if (r.error) throw new Error(r.error.message);
    },
    changePassword: async function (current, next) {
      // signing in again proves the person knows the current password
      var check = await sb.auth.signInWithPassword({ email: session.user.email, password: current });
      if (check.error) throw new Error("Your current password is not right.");
      var r = await sb.auth.updateUser({ password: next });
      if (r.error) throw new Error(r.error.message);
    },
    getKey: function () { return ownKey(); },
    setKey: function (k) {
      if (k) localStorage.setItem(keyName(), k); else localStorage.removeItem(keyName());
    },
    signOut: async function () {
      if (window.flushDraft) await window.flushDraft(); // save typed answers while still signed in
      await sb.auth.signOut(); location.reload();
    },
    profiles: async function (ids) {
      var out = {};
      ids.forEach(function (i) { out[i] = { id: i, name: "" }; });
      try {
        var r = await sb.from("people").select("user_id,email");
        (r.data || []).forEach(function (p) { if (out[p.user_id]) out[p.user_id].name = p.email || ""; });
      } catch (e) {}
      return out;
    }
  };

  /* ---------- data: same document paths the page already uses ---------- */
  function parse(path) {
    var s = path.split("/");
    if (s[0] === "people" && s.length === 2) return { t: "people", uid: s[1] };
    if (s[0] === "people" && s[2] === "days" && s.length === 4) return { t: "days", uid: s[1], id: s[3] };
    return null;
  }
  function snap(exists, data) { return { exists: exists, data: function () { return data; }, metadata: { fromCache: false } }; }
  var db = {
    doc: function (path) {
      var p = parse(path);
      return {
        get: async function () {
          if (!p) return snap(false);
          var q = sb.from(p.t).select("doc").eq("user_id", p.uid);
          if (p.t === "days") q = q.eq("id", p.id);
          var r = await q.maybeSingle();
          if (r.error) throw r.error;
          return snap(!!r.data, r.data ? r.data.doc : undefined);
        },
        set: async function (d) {
          if (!p) throw new Error("unsupported path");
          var row, conflict;
          if (p.t === "people") { row = { user_id: p.uid, email: session.user.email, doc: d, updated_at: new Date().toISOString() }; conflict = "user_id"; }
          else { row = { user_id: p.uid, id: p.id, doc: d, updated_at: new Date().toISOString() }; conflict = "user_id,id"; }
          var r = await sb.from(p.t).upsert(row, { onConflict: conflict });
          if (r.error) throw r.error;
        },
        onSnapshot: function () { return function () {}; }
      };
    },
    collection: function (path) {
      return {
        onSnapshot: function (cb, err) {
          if (path === "people") {
            sb.from("people").select("doc").then(function (r) {
              if (r.error) { if (err) err(r.error); return; }
              cb({ docs: (r.data || []).map(function (x) { return { data: function () { return x.doc; } }; }) });
            });
          } else cb({ docs: [] });
          return function () {};
        }
      };
    }
  };

  /* ---------- scenario writing and scoring (server function) ---------- */
  async function call(action, payload) {
    var cur = await sb.auth.getSession();
    var tok = cur.data && cur.data.session && cur.data.session.access_token;
    var headers = { "Content-Type": "application/json", Authorization: "Bearer " + tok };
    if (ownKey()) headers["X-Gemini-Key"] = ownKey();
    var res;
    try {
      res = await fetch("/.netlify/functions/ai", {
        method: "POST",
        headers: headers,
        body: JSON.stringify(Object.assign({ action: action }, payload))
      });
    } catch (e) { throw { code: "upstream_error", message: "network" }; }
    var j = null;
    try { j = await res.json(); } catch (e) {}
    if (!res.ok) {
      var code = res.status === 401 ? "session_expired" : (j && j.code) || (res.status === 429 ? "busy" : "upstream_error");
      throw { code: code, message: (j && j.error) || "error" };
    }
    return j.result;
  }
  var sample = {
    scenario: function (domain) { return call("scenario", { domain: domain }); },
    feedback: function (scenario, answers) { return call("feedback", { scenario: scenario, answers: answers }); }
  };

  window.claude = {
    use: async function (name) {
      if (name === "user" || name === "db" || name === "sample") await ready;
      return ({ user: user, db: db, sample: sample })[name] || null;
    }
  };
  init();
})();
