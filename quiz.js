/* Batch 2 (stories 91-100) — one question per screen, saved progress. */
(function () {
  "use strict";
  var SB = "https://ptyuycnsbxizgnxgswdt.supabase.co";
  var ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0eXV5Y25zYnhpemdueGdzd2R0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MTI3OTAsImV4cCI6MjExMjI4ODc5MH0.yxyCeW2QB1SOlJNDJb1rZP499bXlUFQHGEiJN6iU77E";
  var IDS = { 91: 1, 92: 1, 93: 1, 94: 1, 95: 1, 96: 1, 97: 1, 98: 1, 99: 1, 100: 1 };

  var card = null, payload = null, clips = {}, st = null, builtIn = null;

  function sess() { try { var r = localStorage.getItem("kh-auth"); if (!r) return null; var s = JSON.parse(r); return s && s.access_token ? s : null; } catch (e) { return null; } }
  function tok() { var s = sess(); return s ? s.access_token : ANON; }
  function uid() { var s = sess(); return s && s.user ? s.user.id : null; }
  function H(extra) { var h = { apikey: ANON, Authorization: "Bearer " + tok() }; if (extra) for (var k in extra) h[k] = extra[k]; return h; }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function routeId() { var m = (location.hash || "").match(/story-(\d+)/); return m ? +m[1] : null; }

  function getStory(id) {
    return fetch(SB + "/rest/v1/stories?id=eq." + id + "&select=payload", { headers: H() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && d[0] ? d[0].payload : null; })
      .catch(function () { return null; });
  }
  function signClips(id) {
    var out = {};
    return Promise.all(["l1", "l2", "l3"].map(function (k) {
      return fetch(SB + "/storage/v1/object/sign/course-audio/" + id + "-" + k + ".mp3", {
        method: "POST", headers: H({ "content-type": "application/json" }), body: JSON.stringify({ expiresIn: 7200 })
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (d && d.signedURL) out[k] = SB + "/storage/v1" + d.signedURL;
      }).catch(function () { });
    })).then(function () { return out; });
  }
  function getProg(id, user) {
    if (!user) return Promise.resolve(null);
    return fetch(SB + "/rest/v1/progress?user_id=eq." + user + "&story_id=eq." + id + "&select=*", { headers: H() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && d[0] ? d[0] : null; }).catch(function () { return null; });
  }
  function saveProg(id, user, score, total) {
    if (!user) return Promise.resolve(false);
    return fetch(SB + "/rest/v1/progress", {
      method: "POST",
      headers: H({ "content-type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify([{ user_id: user, story_id: id, done: true, score: score, total: total, updated_at: new Date().toISOString() }])
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function saveWords(id, user, words) {
    if (!user || !words || !words.length) return Promise.resolve(false);
    var due = new Date(Date.now() + 86400000).toISOString();
    var rows = words.map(function (w) {
      return { user_id: user, de: w.de, ar: w.ar, story_id: id, box: 1, due_at: due, added_at: new Date().toISOString() };
    });
    return fetch(SB + "/rest/v1/words", {
      method: "POST",
      headers: H({ "content-type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify(rows)
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function dueCount(user) {
    if (!user) return Promise.resolve(null);
    return fetch(SB + "/rest/v1/words?user_id=eq." + user + "&due_at=lte." + encodeURIComponent(new Date().toISOString()) + "&select=de", { headers: H() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d ? d.length : null; }).catch(function () { return null; });
  }


  /* The page header prints the level range from the levels actually loaded.
     The site now shows A1 only, so A1.1 and A1.2 are the only levels that count;
     higher levels stay in the database but must never widen the header. */
  var LEVELS = ["A1.1", "A1.2"];
  function fixHeader() {
    try {
      var all = (window.__KH_GATE__ && window.__KH_GATE__.stories) || [];
      if (!all.length) return false;
      var seen = {}, max = null, min = null;
      all.forEach(function (s) {
        var lv = s && s.level;
        if (!lv || seen[lv]) return;
        seen[lv] = 1;
        if (LEVELS.indexOf(lv) < 0) return;
        if (min === null || LEVELS.indexOf(lv) < LEVELS.indexOf(min)) min = lv;
        if (max === null || LEVELS.indexOf(lv) > LEVELS.indexOf(max)) max = lv;
      });
      if (!min || !max || min === max) return false;
      var nodes = document.querySelectorAll("p,span,div");
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.children.length) continue;
        var t = (n.textContent || "").trim();
        if (t.indexOf("·") < 0 || t.indexOf("←") < 0) continue;
        if (!/\d+\s*\S*\s*·/.test(t)) continue;
        if (/[AB]\d\.\d\s*←\s*[AB]\d\.\d\s*$/.test(t)) {
          n.textContent = t.replace(/[AB]\d\.\d\s*←\s*[AB]\d\.\d\s*$/, min + " ← " + max);
          return true;
        }
      }
    } catch (e) { }
    return false;
  }
  function keepHeader() {
    var n = 0;
    var t = setInterval(function () {
      n += 1;
      if (fixHeader() || n > 40) clearInterval(t);
    }, 1500);
    fixHeader();
  }

  function norm(s) { return (s || "").toLowerCase().replace(/[.,!?;:«»"']/g, " ").replace(/\s+/g, " ").trim(); }

  function highlight(sentence) {
    if (!sentence) return;
    var target = norm(sentence);
    var nodes = document.querySelectorAll("p,li,div");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.closest && n.closest(".qz-card")) continue;
      if (n.children.length > 0) continue;
      if (norm(n.textContent) === target) {
        n.classList.add("qz-hl");
        try { n.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { n.scrollIntoView(); }
        setTimeout(function () { n.classList.remove("qz-hl"); }, 4000);
        return;
      }
    }
  }

  /* ---------- UI ---------- */
  function progressBar() {
    var wrap = el("div", "qz-bar");
    var fill = el("i");
    fill.style.width = Math.round((st.idx / st.qs.length) * 100) + "%";
    wrap.appendChild(fill);
    return wrap;
  }

  function head(label) {
    var h = el("div", "qz-head");
    h.appendChild(el("span", "qz-kicker", label || "اختبر نفسك"));
    h.appendChild(el("span", "qz-count", "سؤال " + Math.min(st.idx + 1, st.qs.length) + " من " + st.qs.length));
    return h;
  }

  function paint(node) {
    card.innerHTML = "";
    card.appendChild(node);
  }

  function renderStart(prev) {
    var box = el("div");
    var h = el("div", "qz-head");
    h.appendChild(el("span", "qz-kicker", "اختبر نفسك"));
    h.appendChild(el("span", "qz-count", st.qs.length + " سؤال"));
    box.appendChild(h);
    if (prev && prev.done) {
      var p = el("p", "qz-msg");
      p.textContent = "خلصت القصة دي قبل كده: " + prev.score + " من " + prev.total + ". تحب تعيدها؟";
      box.appendChild(p);
    } else {
      box.appendChild(el("p", "qz-msg", "سؤال سؤال، وبعد كل إجابة تعرف ليه. في الآخر بتشوف نتيجتك والكلمات بتتسجل للمراجعة."));
    }
    if (!uid()) box.appendChild(el("p", "qz-note", "مش مسجّل دخول — النتيجة هتتحفظ على الجهاز بس."));
    var row = el("div", "qz-next");
    var b = el("button", "qz-btn", prev && prev.done ? "ابدأ من الأول" : "ابدأ الأسئلة");
    b.type = "button";
    b.onclick = function () { st.idx = 0; st.answers = []; st.started = true; renderQuestion(); };
    row.appendChild(b);
    box.appendChild(row);
    paint(box);
  }

  function renderQuestion() {
    var q = st.qs[st.idx];
    var box = el("div");
    box.appendChild(head());
    box.appendChild(progressBar());
    box.appendChild(el("p", "qz-q", q.q));

    if (q.t === "listen" && q.clip) {
      var ar = el("div", "qz-audio");
      var play = el("button", "qz-play", "▶ اسمع الجملة");
      play.type = "button";
      play.onclick = function () {
        if (!clips[q.clip]) { play.textContent = "الصوت مش متاح"; return; }
        var a = new Audio(clips[q.clip]);
        a.play().catch(function () { });
      };
      ar.appendChild(play);
      ar.appendChild(el("span", "qz-note", "اسمعها أكتر من مرة لو محتاج."));
      box.appendChild(ar);
    }

    var fb = el("div");
    var nextRow = el("div", "qz-next");

    if (q.t === "free") {
      var inp = el("input", "qz-input");
      inp.type = "text";
      inp.dir = "ltr";
      inp.placeholder = "اكتب بالألماني…";
      box.appendChild(inp);
      var check = el("button", "qz-btn", "تحقق");
      check.type = "button";
      check.onclick = function () {
        var val = norm(inp.value);
        var acc = q.acc || [];
        var hit = acc.filter(function (k) { return val.indexOf(norm(k)) >= 0; }).length;
        var ok = hit >= Math.max(1, acc.length - 1);
        inp.disabled = true; check.disabled = true;
        fb.className = "qz-fb " + (ok ? "ok" : "no");
        fb.innerHTML = "";
        fb.appendChild(el("div", null, (ok ? "تمام. " : "قربت. ") + q.w));
        if (!ok && acc.length) fb.appendChild(el("div", null, "الكلمات المطلوبة: " + acc.join(" / ")));
        if (q.s) {
          var sb = el("button", "qz-btn ghost small", "شوف الجملة في القصة");
          sb.type = "button"; sb.onclick = function () { highlight(q.s); };
          nextRow.appendChild(sb);
        }
        st.answers.push({ ok: ok });
        var nb = el("button", "qz-btn", st.idx + 1 < st.qs.length ? "السؤال اللي بعده" : "خلصت الأسئلة");
        nb.type = "button"; nb.onclick = advance;
        nextRow.appendChild(nb);
      };
      box.appendChild(check);
    } else {
      var opts = el("div", "qz-opts");
      q.o.forEach(function (text, i) {
        var b = el("button", "qz-opt" + (/[A-Za-zÄÖÜäöüß]/.test(text) ? " de" : ""), text);
        b.type = "button";
        b.onclick = function () {
          var ok = i === q.a;
          Array.prototype.forEach.call(opts.children, function (c, j) {
            c.disabled = true;
            if (j === q.a) c.classList.add("is-right");
            else if (j === i) c.classList.add("is-wrong");
          });
          fb.className = "qz-fb " + (ok ? "ok" : "no");
          fb.innerHTML = "";
          fb.appendChild(el("div", null, (ok ? "صح. " : "لأ. ") + q.w));
          st.answers.push({ ok: ok });
          if (q.s) {
            var sb = el("button", "qz-btn ghost small", "شوف الجملة في القصة");
            sb.type = "button"; sb.onclick = function () { highlight(q.s); };
            nextRow.appendChild(sb);
          }
          var nb = el("button", "qz-btn", st.idx + 1 < st.qs.length ? "السؤال اللي بعده" : "خلصت الأسئلة");
          nb.type = "button"; nb.onclick = advance;
          nextRow.appendChild(nb);
        };
        opts.appendChild(b);
      });
      box.appendChild(opts);
    }
    box.appendChild(fb);
    box.appendChild(nextRow);
    paint(box);
  }

  function advance() {
    st.idx += 1;
    if (st.idx < st.qs.length) { renderQuestion(); return; }
    renderSpeak();
  }

  function renderSpeak() {
    var box = el("div");
    var h = el("div", "qz-head");
    h.appendChild(el("span", "qz-kicker", "قول بصوتك"));
    h.appendChild(el("span", "qz-count", "آخر خطوة"));
    box.appendChild(h);
    box.appendChild(el("p", "qz-msg", "قول العبارات دي بصوت عالي، وسجّل نفسك واسمعها."));
    (payload.phrases || []).forEach(function (p) {
      var row = el("div", "qz-phrase");
      row.appendChild(el("span", null, p.de));
      row.appendChild(el("span", "qz-note", p.ar));
      box.appendChild(row);
    });
    var rec = el("div", "qz-rec");
    var b = el("button", "qz-btn", "سجّل صوتك");
    b.type = "button";
    var player = el("audio");
    player.controls = true;
    player.style.display = "none";
    var chunks = [], mr = null;
    b.onclick = function () {
      if (mr && mr.state === "recording") { mr.stop(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { b.textContent = "التسجيل مش متاح"; return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        mr.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          var blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : "audio/webm" });
          player.src = URL.createObjectURL(blob); player.style.display = "block";
          b.textContent = "سجّل تاني";
        };
        mr.start(); b.textContent = "وقّف التسجيل";
      }).catch(function () { b.textContent = "التسجيل محتاج إذن الميكروفون"; });
    };
    rec.appendChild(b); rec.appendChild(player);
    box.appendChild(rec);
    var row = el("div", "qz-next");
    var fin = el("button", "qz-btn", "شوف نتيجتي");
    fin.type = "button"; fin.onclick = finish;
    row.appendChild(fin);
    box.appendChild(row);
    paint(box);
  }

  function finish() {
    var right = st.answers.filter(function (a) { return a.ok; }).length;
    var total = st.qs.length;
    var user = uid();
    var box = el("div", "qz-end");
    box.appendChild(el("p", "qz-kicker", "نتيجتك"));
    box.appendChild(el("div", "qz-score", right + " / " + total));
    box.appendChild(el("div", "qz-score-sub", Math.round((right / total) * 100) + "% صح"));
    var msg = right === total ? "كل الأسئلة صح. القصة دي خلصت تمام."
      : right >= total * 0.7 ? "كويس. راجع الجمل اللي غلطت فيها وأعد القصة بكرة."
        : "محتاج ترجع للقصة تاني. اسمع البطيء مرة كمان وبعدها أعد الأسئلة.";
    box.appendChild(el("p", "qz-msg", msg));
    var info = el("p", "qz-words");
    info.textContent = "بنحفظ نتيجتك" + (user ? " والكلمات بتتسجل للمراجعة…" : " على الجهاز بس…");
    box.appendChild(info);
    paint(box);

    saveProg(payload.id, user, right, total);
    saveWords(payload.id, user, (payload.words || []).filter(function (w) { return w["new"]; }))
      .then(function () { return dueCount(user); })
      .then(function (n) {
        info.textContent = (user ? "النتيجة اتحفظت." : "النتيجة اتحفظت على الجهاز بس (مش مسجّل دخول).") +
          ((payload.words || []).filter(function (w) { return w["new"]; }).length ?
            " اتضاف " + (payload.words || []).filter(function (w) { return w["new"]; }).length + " كلمة جديدة للمراجعة." : "") +
          (n != null ? " عندك " + n + " كلمة مستحقة النهارده." : "");
      });

    var row = el("div", "qz-next");
    var again = el("button", "qz-btn ghost", "أعد الأسئلة");
    again.type = "button";
    again.onclick = function () { st.idx = 0; st.answers = []; st.started = true; renderQuestion(); };
    row.appendChild(again);
    var nxt = payload.id + 1;
    if (IDS[nxt]) {
      var a = el("a", "qz-btn", "القصة الجاية");
      a.href = "#/story-" + nxt;
      row.appendChild(a);
    }
    var back = el("a", "qz-btn ghost", "ارجع للقصة");
    back.href = "#/story-" + payload.id;
    back.onclick = function () { setTimeout(function () { window.scrollTo(0, 0); }, 50); };
    row.appendChild(back);
    box.appendChild(row);
  }

  function findBuiltIn() {
    var all = document.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (n.children.length === 0 && (n.textContent || "").trim() === "اختبر نفسك") {
        var cur = n;
        for (var k = 0; k < 8 && cur; k++) {
          if (cur.querySelectorAll && cur.querySelectorAll("button").length >= 3) return cur;
          cur = cur.parentElement;
        }
        return n.parentElement;
      }
    }
    return null;
  }

  function teardown() {
    if (card && card.parentNode) card.parentNode.removeChild(card);
    if (builtIn) { builtIn.style.display = ""; builtIn = null; }
    card = null; payload = null; st = null; clips = {};
  }

  var currentId = 0, prevProg = null;

  function attach() {
    var b = findBuiltIn();
    if (!b) return false;
    builtIn = b;
    card = el("div", "qz-card");
    card.setAttribute("data-qz", String(currentId));
    b.style.display = "none";
    b.parentNode.insertBefore(card, b.nextSibling);
    if (st && st.qs && st.started) {
      if (st.idx < st.qs.length) renderQuestion(); else renderSpeak();
    } else if (st && st.qs) {
      renderStart(prevProg);
    } else {
      card.innerHTML = '<p class="qz-msg">بنحمّل الأسئلة…</p>';
    }
    return true;
  }

  function boot() {
    keepHeader();
    var id = routeId();
    if (id !== currentId) { teardown(); st = null; payload = null; prevProg = null; currentId = id || 0; }
    if (!id || !IDS[id]) return;
    var tries = 0;
    (function wait() {
      if (!attach()) { if (tries++ < 25) return setTimeout(wait, 300); return; }
      if (payload) return;
      getStory(id).then(function (p) {
        if (!p || !p.q2 || !p.q2.length) { teardown(); return; }
        payload = p;
        st = { idx: 0, answers: [], qs: p.q2, started: false };
        return getProg(id, uid()).then(function (prev) {
          prevProg = prev;
          renderStart(prev);
          return signClips(id).then(function (c) { clips = c || {}; });
        });
      }).catch(function () { if (card) card.innerHTML = '<p class="qz-msg">مش قادر أحمّل الأسئلة دلوقتي. جرّب تحديث الصفحة.</p>'; });
    })();
  }

  /* React re-renders the story view after audio signing; if that wipes our card,
     put it back without losing the answers already given. */
  setInterval(function () {
    var id = routeId();
    if (!id || !IDS[id]) return;
    if (document.querySelector('.qz-card')) return;
    if (!document.querySelector('.file-group-label')) return;
    boot();
  }, 900);

  window.addEventListener("hashchange", function () { setTimeout(boot, 400); });
  if (document.readyState === "complete" || document.readyState === "interactive") setTimeout(boot, 1200);
  else window.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 1200); });
})();
