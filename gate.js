/* Kalma wa Hikaya — login gate. Loads gated stories + audio from Supabase after sign-in. */
(function () {
  var CFG = {"supabaseUrl":"https://ptyuycnsbxizgnxgswdt.supabase.co","supabaseAnonKey":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0eXV5Y25zYnhpemdueGdzd2R0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MTI3OTAsImV4cCI6MjExMjI4ODc5MH0.yxyCeW2QB1SOlJNDJb1rZP499bXlUFQHGEiJN6iU77E","table":"stories","bucket":"course-audio","signedTtl":43200,"freeStories":3,"totalStories":100,"assetVersion":"mxesgo7y","clipKinds":{"4":["l1","l3","l2"],"5":["l1","l3","l2"],"6":["l1","l3","l2"],"7":["l1","l3","l2"],"8":["l1","l3","l2"],"9":["l1","l3","l2"],"10":["l1","l3","l2"],"11":["l1","l3","l2"],"12":["l1","l3","l2"],"13":["l1","l3","l2"],"14":["l1","l3","l2"],"15":["l1","l3","l2"],"16":["l1","l3","l2"],"17":["l1","l3","l2"],"18":["l1","l3","l2"],"19":["l1","l3","l2"],"20":["l1","l3","l2"],"21":["l1","l3","l2"],"22":["l1","l3","l2"],"23":["l1","l3","l2"],"24":["l1","l3","l2"],"25":["l1","l3","l2"],"26":["l1","l3","l2"],"27":["l1","l3","l2"],"28":["l1","l3","l2"],"29":["l1","l3","l2"],"30":["l1","l3","l2"],"31":["l1","l3","l2"],"32":["l1","l3","l2"],"33":["l1","l3","l2"],"34":["l1","l3","l2"],"35":["l1","l3","l2"],"36":["l1","l3","l2"],"37":["l1","l3","l2"],"38":["l1","l3","l2"],"39":["l1","l3","l2"],"40":["l1","l3","l2"],"41":["l1","l3","l2"],"42":["l1","l3","l2"],"43":["l1","l3","l2"],"44":["l1","l3","l2"],"45":["l1","l3","l2"],"46":["l1","l3","l2"],"47":["l1","l3","l2"],"48":["l1","l3","l2"],"49":["l1","l3","l2"],"50":["l1","l3","l2"],"51":["l1","l3","l2"],"52":["l1","l3","l2"],"53":["l1","l3","l2"],"54":["l1","l3","l2"],"55":["l1","l3","l2"],"56":["l1","l3","l2"],"57":["l1","l3","l2"],"58":["l1","l3","l2"],"59":["l1","l3","l2"],"60":["l1","l3","l2"],"61":["l1","l3","l2"],"62":["l1","l3","l2"],"63":["l1","l3","l2"],"64":["l1","l3","l2"],"65":["l1","l3","l2"],"66":["l1","l3","l2"],"67":["l1","l3","l2"],"68":["l1","l3","l2"],"69":["l1","l3","l2"],"70":["l1","l3","l2"],"71":["l1","l3","l2"],"72":["l1","l3","l2"],"73":["l1","l3","l2"],"74":["l1","l3","l2"],"75":["l1","l3","l2"],"76":["l1","l3","l2"],"77":["l1","l3","l2"],"78":["l1","l3","l2"],"79":["l1","l3","l2"],"80":["l1","l3","l2"],"81":["l1","l3","l2"],"82":["l1","l3","l2"],"83":["l1","l3","l2"],"84":["l1","l3","l2"],"85":["l1","l3","l2"],"86":["l1","l3","l2"],"87":["l1","l3","l2"],"88":["l1","l3","l2"],"89":["l1","l3","l2"],"90":["l1","l3","l2"]}};
  var client = null;
  var state = { session: null, email: "" };

  function sb() {
    if (!client) {
      client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "kh-auth" }
      });
    }
    return client;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  async function isMember(c) {
    try {
      var r = await c.from("members").select("email").limit(1);
      if (r.error) return null;
      return (r.data || []).length > 0;
    } catch (e) {
      return null;
    }
  }

  async function loadGated() {
    var c = sb();
    var T = window.__KH_TIMING = {};
    var t0 = Date.now();
    var got = await c.auth.getSession();
    var session = got && got.data ? got.data.session : null;
    if (!session) return null;
    state.session = session;
    state.email = session.user ? session.user.email || "" : "";
    state.userId = session.user ? session.user.id || "" : "";
    T.session = Date.now() - t0;
    var member = await isMember(c);
    T.member = member;
    if (member === false) {
      T.total = Date.now() - t0;
      return { stories: [], audio: {}, clips: {}, member: false };
    }
    var t1 = Date.now();
    var res = await c.from(CFG.table).select("id,payload").order("id", { ascending: true });
    if (res.error) throw res.error;
    T.query = Date.now() - t1;
    var t2 = Date.now();
    var stories = (res.data || []).map(function (r) { return r.payload; });
    var paths = [];
    function clipKinds(id) { return (CFG.clipKinds || {})[id] || []; }
    stories.forEach(function (s) {
      paths.push(s.id + "-slow.mp3", s.id + "-normal.mp3");
      clipKinds(s.id).forEach(function (k) { paths.push(s.id + "-" + k + ".mp3"); });
    });
    var map = {};
    if (paths.length) {
      /* sign in parallel batches: one big request is slow enough to stall first paint */
      var batches = [];
      for (var bi = 0; bi < paths.length; bi += 50) batches.push(paths.slice(bi, bi + 50));
      var lists = await Promise.all(batches.map(function (batch) {
        return c.storage.from(CFG.bucket).createSignedUrls(batch, CFG.signedTtl)
          .then(function (r) { return (!r || r.error || !r.data) ? [] : r.data; })
          .catch(function () { return []; });
      }));
      lists.forEach(function (list) {
        list.forEach(function (d) { if (d && d.signedUrl) map[d.path] = d.signedUrl; });
      });
    }
    T.sign = Date.now() - t2;
    T.total = Date.now() - t0;
    var audio = {}, clips = {};
    stories.forEach(function (s) {
      audio[s.id] = { slow: map[s.id + "-slow.mp3"] || "", normal: map[s.id + "-normal.mp3"] || "" };
      clipKinds(s.id).forEach(function (k) {
        var u = map[s.id + "-" + k + ".mp3"];
        if (u) clips["s" + s.id + "-" + k] = u;
      });
    });
    return { stories: stories, audio: audio, clips: clips, member: true };
  }

  /* main.js keeps the quiz answers in component state and never resets the
     scroll container, so the next story reused the previous answers and kept
     the old scroll. Patch the bundle on its way in: key the story view by id
     (fresh state for every story) and reset the scroll before paint. */
  function patchMain(src) {
    var a = "(0, import_jsx_runtime27.jsx)(StoryView, { story })";
    var b = "    (0, import_react30.useEffect)(() => {\n" +
      "      try {\n" +
      "        localStorage.setItem(\"khs-last\", String(story.id));\n" +
      "      } catch (e2) {\n" +
      "      }\n" +
      "    }, [story.id]);";
    if (src.indexOf(a) < 0 || src.indexOf(b) < 0) return null;
    var out = src.replace(a, "(0, import_jsx_runtime27.jsx)(StoryView, { story, key: story.id })");
    var reset = b + "\n" +
      "    (0, import_react30.useLayoutEffect)(() => {\n" +
      "      const resetScroll = () => {\n" +
      "        try { window.scrollTo(0, 0); } catch (e4) {}\n" +
      "        if (document.documentElement) document.documentElement.scrollTop = 0;\n" +
      "        if (document.body) document.body.scrollTop = 0;\n" +
      "        const nodes = document.querySelectorAll(\"*\");\n" +
      "        for (let i = 0; i < nodes.length; i++) { if (nodes[i].scrollTop) nodes[i].scrollTop = 0; }\n" +
      "      };\n" +
      "      resetScroll();\n" +
      "      const t = setTimeout(resetScroll, 60);\n" +
      "      return () => clearTimeout(t);\n" +
      "    }, [story.id]);";
    return out.replace(b, reset);
  }

  function bootApp() {
    if (document.getElementById("kh-main-script")) return;
    var s = document.createElement("script");
    s.id = "kh-main-script";
    var url = "main.js" + (CFG.assetVersion ? "?v=" + CFG.assetVersion : "");
    function plain() { s.src = url; document.body.appendChild(s); }
    try {
      fetch(url, { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("main.js fetch failed");
        return r.text();
      }).then(function (src) {
        var out = patchMain(src);
        s.src = out ? URL.createObjectURL(new Blob([out], { type: "text/javascript" })) : url;
        document.body.appendChild(s);
      }).catch(plain);
    } catch (e) { plain(); }
  }

  /* where a blocked visitor can reach the owner */
  var WA_URL = "https://wa.me/201040428475";
  var WA_NUMBER = "+20 104 042 8475";

  /* The buyer's code: the id of the account they just made. He adds it to the
     members list instead of the address, so access follows the account, not a
     typed email. */
  function myCode() { return state.userId || ""; }

  function waLink() {
    var txt = "أهلاً، أنا مشترك في كورس Deutsch wie die Deutschen." +
      (state.email ? " الإيميل: " + state.email + "." : "") +
      (myCode() ? " الكود: " + myCode() + "." : "") +
      " رقم تحويل إنستاباي: ";
    return WA_URL + "?text=" + encodeURIComponent(txt);
  }

  function fallbackCopy(t) {
    try {
      var ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function codeBox() {
    var wrap = el("div");
    wrap.setAttribute("style", "margin:12px 0 6px;text-align:center");
    var label = el("div", null, "الكود بتاعك — ابعته لصاحب الكورس");
    label.setAttribute("style", "font-size:13px;color:#5b6b73;margin-bottom:6px");
    wrap.appendChild(label);
    var row = el("div");
    row.setAttribute("style", "display:flex;gap:8px;align-items:stretch;justify-content:center;direction:ltr");
    var code = el("code", null, myCode());
    code.setAttribute("style", "flex:1 1 auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.5;background:#f3efe7;border:1px dashed #c9bda8;border-radius:10px;padding:10px 12px;word-break:break-all;text-align:left;color:#143a4b");
    row.appendChild(code);
    var copy = el("button", null, "نسخ");
    copy.type = "button";
    copy.setAttribute("style", "flex:0 0 auto;background:#12615e;color:#fff;border:0;border-radius:10px;padding:0 14px;font-size:13px;font-family:inherit;cursor:pointer");
    copy.addEventListener("click", function () {
      var t = myCode();
      var done = function () { copy.textContent = "اتنسخ"; setTimeout(function () { copy.textContent = "نسخ"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(done, function () { fallbackCopy(t); done(); });
      } else { fallbackCopy(t); done(); }
    });
    row.appendChild(copy);
    wrap.appendChild(row);
    return wrap;
  }
  var WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
  var WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="' + WA_PATH + '"/></svg>';

  /* ---------- UI ---------- */
  var ui = {};

  var PRICE_CTA = "للدخول كلّم صاحب الكورس على واتساب";

  /* Price block for visitors who are not on the members list. */
  function renderPrice() {
    var host = document.querySelector(".file-card");
    if (!host) return;
    var existing = document.getElementById("kh-price");
    var show = !state.session || ui.member === false;
    if (!show) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }
    if (existing) return;
    var box = document.createElement("div");
    box.id = "kh-price";
    box.className = "kh-price";
    box.innerHTML =
      '<p class="kh-price-title">الكورس كامل — <bdi dir="ltr">100</bdi> قصة</p>' +
      '<p class="kh-price-main"><bdi dir="ltr">500</bdi> جنيه</p>' +
      '<p class="kh-price-offer">أول <bdi dir="ltr">5</bdi> مشتركين: <bdi dir="ltr">300</bdi> جنيه</p>' +
      '<a class="kh-price-cta" href="' + WA_URL + '" target="_blank" rel="noopener noreferrer" ' +
      'aria-label="' + PRICE_CTA + '">' + WA_SVG + "<span>" + PRICE_CTA + "</span></a>";
    var header = host.querySelector(".file-header");
    if (header && header.parentNode === host) host.insertBefore(box, header.nextSibling);
    else host.insertBefore(box, host.firstChild);
  }

  function watchPrice() {
    renderPrice();
    if (window.MutationObserver) {
      var target = document.getElementById("root") || document.body;
      var pending = false;
      var mo = new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; renderPrice(); }, 120);
      });
      mo.observe(target, { childList: true, subtree: true });
    }
  }

  function buildUi() {
    var root = el("div");
    root.id = "kh-gate";

    var bar = el("div", "kh-bar");
    var label = el("span", "kh-bar-label");
    var btn = el("button", "kh-bar-btn");
    btn.type = "button";
    bar.appendChild(label);
    bar.appendChild(btn);
    var wa = el("a", "kh-bar-wa");
    wa.href = WA_URL;
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("aria-label", "كلّم صاحب الكورس على واتساب");
    wa.innerHTML = WA_SVG + "<span>واتساب</span>";
    wa.setAttribute("hidden", "");
    bar.appendChild(wa);
    root.appendChild(bar);

    var overlay = el("div", "kh-overlay");
    overlay.setAttribute("hidden", "");
    var modal = el("div", "kh-modal");
    overlay.appendChild(modal);
    root.appendChild(overlay);

    document.body.appendChild(root);
    ui.label = label;
    ui.btn = btn;
    ui.wa = wa;
    ui.overlay = overlay;
    ui.modal = modal;

    btn.addEventListener("click", function () {
      if (ui.retry) {
        location.reload();
        return;
      }
      if (state.session) {
        signOut();
      } else {
        openModal();
      }
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    renderBar();
  }

  function renderBar() {
    if (ui.loading) {
      ui.label.textContent = "بنجهّز الكورس…";
      ui.btn.textContent = "استنى";
      ui.btn.disabled = true;
      return;
    }
    ui.btn.disabled = false;
    ui.retry = false;
    if (ui.wa) ui.wa.setAttribute("hidden", "");
    if (state.session && ui.member === false) {
      if (ui.wa) ui.wa.removeAttribute("hidden");
      ui.label.textContent = "حسابك لسه مش مفعّل — ابعت الكود لصاحب الكورس على واتساب";
      ui.btn.textContent = "تسجيل الخروج";
      return;
    }
    if (state.session && !ui.gatedOk) {
      ui.label.textContent = "الكورس محتاج تحميل — النت بطيء";
      ui.btn.textContent = "جرّب تاني";
      ui.retry = true;
      return;
    }
    if (state.session) {
      ui.label.textContent = "مسجّل الدخول: " + state.email;
      ui.btn.textContent = "تسجيل الخروج";
      ui.btn.classList.add("kh-out");
    } else {
      ui.label.textContent = CFG.freeStories + " حكايات مفتوحة مجانًا — الباقي بعد تسجيل الدخول";
      ui.btn.textContent = "تسجيل الدخول";
      ui.btn.classList.remove("kh-out");
    }
  }

  function closeModal() { ui.overlay.setAttribute("hidden", ""); }

  function showWelcome() {
    ui.overlay.removeAttribute("hidden");
    ui.modal.innerHTML = "";
    var h = el("h2", "kh-title", "حسابك اتعمل");
    var p = el("p", "kh-sub", "ابعت الكود ده لصاحب الكورس على واتساب وهو هيضيفك، وبعدها اعمل تحديث للصفحة وهتلاقي الـ" + CFG.totalStories + " قصة مفتوحة.");
    var code = codeBox();
    var hint = el("p", "kh-sub", "ولو دفعت خلاص، ابعت مع الكود رقم التحويل (من تطبيق إنستاباي) عشان يلاقيه بسرعة.");
    var wa = el("a", "kh-wa-btn");
    wa.href = waLink();
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("aria-label", "كلّم صاحب الكورس على واتساب " + WA_NUMBER);
    wa.innerHTML = WA_SVG + '<span class="kh-wa-txt">كلّم صاحب الكورس على واتساب<span class="kh-wa-num">' + WA_NUMBER + "</span></span>";
    var b = el("button", "kh-submit", "تمام");
    b.type = "button";
    b.addEventListener("click", function () { location.reload(); });
    var close = el("button", "kh-close", "×");
    close.type = "button";
    close.addEventListener("click", function () { location.reload(); });
    ui.modal.appendChild(h);
    ui.modal.appendChild(p);
    ui.modal.appendChild(code);
    ui.modal.appendChild(hint);
    ui.modal.appendChild(wa);
    ui.modal.appendChild(b);
    ui.modal.appendChild(close);
  }

  function showBlocked() {
    ui.overlay.removeAttribute("hidden");
    ui.modal.innerHTML = "";
    var h = el("h2", "kh-title", "الإيميل ده لسه مش مفعّل");
    var p = el("p", "kh-sub", "الحساب " + (state.email || "") + " مش مضاف للكورس الكامل. ابعت الكود اللي تحت لصاحب الكورس على واتساب وهو هيضيفك، وبعدها اعمل تحديث للصفحة.");
    var code = codeBox();
    var hint = el("p", "kh-sub", "ولو حوّلت خلاص، ابعت مع الكود رقم التحويل (من تطبيق إنستاباي) عشان يلاقيه بسرعة.");
    var wa = el("a", "kh-wa-btn");
    wa.href = waLink();
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("aria-label", "كلّم صاحب الكورس على واتساب " + WA_NUMBER);
    wa.innerHTML = WA_SVG + '<span class="kh-wa-txt">كلّم صاحب الكورس على واتساب<span class="kh-wa-num">' + WA_NUMBER + "</span></span>";
    var price = el("div", "kh-price-line kh-price-mini");
    price.innerHTML =
      '<span class="kh-pl-title">الكورس كامل — <bdi dir="ltr">100</bdi> قصة</span>' +
      '<span class="kh-pl-main"><bdi dir="ltr">500</bdi> جنيه</span>' +
      '<span class="kh-pl-offer">أول <bdi dir="ltr">5</bdi> مشتركين: <bdi dir="ltr">300</bdi> جنيه</span>';
    var b = el("button", "kh-submit", "حدّث الصفحة");
    b.type = "button";
    b.addEventListener("click", function () { location.reload(); });
    var close = el("button", "kh-close", "×");
    close.type = "button";
    close.addEventListener("click", closeModal);
    ui.modal.appendChild(h);
    ui.modal.appendChild(p);
    ui.modal.appendChild(code);
    ui.modal.appendChild(hint);
    ui.modal.appendChild(price);
    ui.modal.appendChild(wa);
    ui.modal.appendChild(b);
    ui.modal.appendChild(close);
  }

  function openModal(mode) {
    ui.overlay.removeAttribute("hidden");
    ui.modal.innerHTML = "";
    var h = el("h2", "kh-title", "الدخول للكورس الكامل");
    var p = el("p", "kh-sub", "سجّل بإيميلك وباسورد. لو حسابك مفعّل عند صاحب الكورس هتفتح " + CFG.totalStories + " حكاية كاملة بكل الأصوات والأسئلة، وإلا هتشوف " + CFG.freeStories + " حكايات بس.");
    ui.modal.appendChild(h);
    ui.modal.appendChild(p);

    var tabs = el("div", "kh-tabs");
    var tIn = el("button", "kh-tab", "تسجيل الدخول");
    var tUp = el("button", "kh-tab", "حساب جديد");
    tIn.type = "button"; tUp.type = "button";
    tabs.appendChild(tIn); tabs.appendChild(tUp);
    ui.modal.appendChild(tabs);

    var form = el("form", "kh-form");
    var email = el("input", "kh-input");
    email.type = "email"; email.placeholder = "الإيميل"; email.required = true; email.autocomplete = "email";
    var pass = el("input", "kh-input");
    pass.type = "password"; pass.placeholder = "الباسورد (8 حروف على الأقل)"; pass.required = true; pass.autocomplete = "current-password";
    var submit = el("button", "kh-submit");
    submit.type = "submit";
    var msg = el("p", "kh-msg");
    form.appendChild(email); form.appendChild(pass); form.appendChild(submit); form.appendChild(msg);
    ui.modal.appendChild(form);

    var modeNow = mode === "signup" ? "signup" : "signin";
    function paint() {
      tIn.classList.toggle("is-on", modeNow === "signin");
      tUp.classList.toggle("is-on", modeNow === "signup");
      submit.textContent = modeNow === "signup" ? "أنشئ الحساب" : "دخول";
      pass.autocomplete = modeNow === "signup" ? "new-password" : "current-password";
      msg.textContent = "";
      msg.className = "kh-msg";
    }
    paint();
    tIn.addEventListener("click", function () { modeNow = "signin"; paint(); });
    tUp.addEventListener("click", function () { modeNow = "signup"; paint(); });

    var close = el("button", "kh-close", "×");
    close.type = "button";
    close.addEventListener("click", closeModal);
    ui.modal.appendChild(close);

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      submit.disabled = true;
      msg.className = "kh-msg";
      msg.textContent = "لحظة…";
      try {
        if (modeNow === "signup") {
          var r = await sb().auth.signUp({ email: email.value.trim(), password: pass.value });
          if (r.error) throw r.error;
          if (r.data && r.data.session) {
            state.session = r.data.session;
            state.email = r.data.session.user ? r.data.session.user.email || email.value.trim() : email.value.trim();
            state.userId = r.data.session.user ? r.data.session.user.id || "" : "";
            showWelcome();
            return;
          }
          msg.className = "kh-msg kh-ok";
          msg.textContent = "بعتنالك لينك تأكيد على " + email.value.trim() + ". افتحه وبعدين ارجع سجّل الدخول.";
        } else {
          var s = await sb().auth.signInWithPassword({ email: email.value.trim(), password: pass.value });
          if (s.error) throw s.error;
          location.reload();
          return;
        }
      } catch (err) {
        msg.className = "kh-msg kh-err";
        msg.textContent = arabicError(err);
      } finally {
        submit.disabled = false;
      }
    });

    email.focus();
  }

  function arabicError(err) {
    var m = (err && (err.message || err.error_description || err.msg)) || "";
    var low = m.toLowerCase();
    if (low.indexOf("invalid login") >= 0) return "الإيميل أو الباسورد غلط.";
    if (low.indexOf("email not confirmed") >= 0) return "لازم تأكّد الإيميل الأول — افتح اللينك اللي بعتناه.";
    if (low.indexOf("already registered") >= 0 || low.indexOf("already exists") >= 0) return "الإيميل ده متسجل قبل كده — جرّب تسجيل الدخول.";
    if (low.indexOf("password") >= 0 && low.indexOf("least") >= 0) return "الباسورد قصير — 8 حروف على الأقل.";
    if (low.indexOf("rate limit") >= 0 || low.indexOf("too many") >= 0) return "محاولات كتير في وقت قصير — استنى شوية وجرّب تاني.";
    if (low.indexOf("unable to validate email") >= 0 || low.indexOf("invalid email") >= 0) return "الإيميل مش صحيح.";
    if (low.indexOf("failed to fetch") >= 0 || low.indexOf("networkerror") >= 0) return "النت قطع — جرّب تاني.";
    return "حصلت مشكلة: " + (m || "جرّب تاني.");
  }

  async function signOut() {
    try { await sb().auth.signOut(); } catch (e) {}
    location.reload();
  }

  /* ---------- start ---------- */
  window.__KH_ERR = [];
  window.addEventListener("error", function (e) { try { window.__KH_ERR.push(String((e && e.message) || e)); } catch (x) {} });
  window.addEventListener("unhandledrejection", function (e) { try { window.__KH_ERR.push("rej:" + String(e && e.reason)); } catch (x) {} });
  window.__KH_GATE__ = { stories: [], audio: {}, clips: {} };

  /* A story the visitor cannot open (logged out, or data not loaded yet) sends them home, never an empty page. */
  function availableIds() {
    var ids = {};
    for (var i = 1; i <= CFG.freeStories; i++) ids[i] = 1;
    ((window.__KH_GATE__ && window.__KH_GATE__.stories) || []).forEach(function (s) { ids[s.id] = 1; });
    return ids;
  }

  function guardRoute() {
    var m = /^#\/?story-(\d+)/.exec(location.hash || "");
    if (!m) return false;
    if (availableIds()[parseInt(m[1], 10)]) return false;
    /* the page shim reads its first route at parse time, so point it home too */
    if (window.instinctFile) window.instinctFile.initialRoute = "/";
    location.replace(location.pathname + location.search + "#/");
    return true;
  }

  async function start() {
    buildUi();
    ui.loading = true;
    renderBar();
    var gated = null;
    try {
      gated = await Promise.race([
        loadGated(),
        new Promise(function (res) { setTimeout(function () { res(null); }, 25000); })
      ]);
    } catch (e) {
      if (window.console) console.warn("[gate]", e && e.message ? e.message : e);
    }
    ui.member = gated ? gated.member !== false : null;
    ui.gatedOk = !!(gated && gated.stories && gated.stories.length);
    if (gated) {
      window.__KH_GATE__.stories = gated.stories;
      window.__KH_GATE__.audio = gated.audio;
      window.__KH_GATE__.clips = gated.clips;
      state.session = state.session || {};
    }
    ui.loading = false;
    renderBar();
    guardRoute();
    bootApp();
    setTimeout(watchPrice, 300);
    if (state.session && ui.member === false) showBlocked();
  }

  /* Pull-to-refresh. The app pins html/body (position:fixed, overflow:hidden,
     overscroll-behavior:none) and scrolls inside its own div, so the browser's
     native gesture can never fire. Restore it for touch screens. */
  function enablePullToRefresh() {
    var startY = 0, startX = 0, tracking = false, fired = false;

    function topScroller() {
      var best = null;
      var divs = document.querySelectorAll("div");
      for (var i = 0; i < divs.length; i++) {
        var d = divs[i];
        if (d.clientHeight > 200 && d.scrollHeight > d.clientHeight + 20) {
          if (!best || d.clientHeight > best.clientHeight) best = d;
        }
      }
      return best;
    }

    function atTop() {
      if (window.scrollY > 0) return false;
      var s = topScroller();
      return !s || s.scrollTop <= 0;
    }

    document.addEventListener("touchstart", function (e) {
      fired = false;
      if (e.touches.length !== 1 || ui.overlay.getAttribute("hidden") === null) { tracking = false; return; }
      if (!atTop()) { tracking = false; return; }
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      tracking = true;
    }, { passive: true });

    document.addEventListener("touchmove", function (e) {
      if (!tracking || fired || e.touches.length !== 1) return;
      if (!atTop()) { tracking = false; return; }
      var dy = e.touches[0].clientY - startY;
      var dx = Math.abs(e.touches[0].clientX - startX);
      if (dy > 110 && dx < 70) { fired = true; location.reload(); }
    }, { passive: true });

    document.addEventListener("touchend", function () { tracking = false; }, { passive: true });
    document.addEventListener("touchcancel", function () { tracking = false; }, { passive: true });
  }

  window.addEventListener("hashchange", function () { guardRoute(); setTimeout(renderPrice, 200); });

  enablePullToRefresh();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
