(function () {
  const { words, grammar } = DATA;
  const NEW_PER_DAY = 10, ROUND = 10, KEY = "hoc-tieng-anh";
  const main = document.querySelector("main");
  const today = () => SRS.dayKey();

  // ---------- Lưu tiến độ ----------
  let state = { cards: {}, days: {}, grammar: {} };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* dữ liệu hỏng: bắt đầu lại */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* trình duyệt chặn lưu */ } }
  const day = () => state.days[today()] || { done: 0, fresh: 0 };
  function log(fresh) {
    const d = day();
    state.days[today()] = { done: d.done + 1, fresh: d.fresh + (fresh ? 1 : 0) };
    save();
  }

  // ---------- Tiện ích ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const canSpeak = "speechSynthesis" in window;
  function speak(text, rate = 0.9) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = rate;
    const v = speechSynthesis.getVoices().find((x) => x.lang.replace("_", "-") === "en-US");
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  const speakBtn = (t) => canSpeak ? `<button class="icon" data-say="${esc(t)}" aria-label="Nghe phát âm">🔊</button>` : "";
  const bar = (i, n) => `<div class="bar" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${n ? (i / n) * 100 : 0}%"></i></div>`;
  const $ = (s) => main.querySelector(s);
  const on = (s, fn) => main.querySelectorAll(s).forEach((el) => el.addEventListener("click", () => fn(el)));
  function result(title, text, again) {
    main.innerHTML = `<section class="card center"><h1>${title}</h1><p>${text}</p>
      <div class="row"><button class="primary" id="again">${again.label}</button><a class="btn" href="#home">Trang chủ</a></div></section>`;
    on("#again", again.run);
    $("#again").focus();
  }

  // ---------- Trang chủ ----------
  function home() {
    const cards = state.cards, known = Object.keys(cards).length;
    const mastered = Object.values(cards).filter((c) => c.box >= SRS.MASTERED).length;
    const queue = SRS.buildQueue(words, cards, today(), NEW_PER_DAY - day().fresh);
    const due = queue.filter((w) => cards[w.en]).length;
    main.innerHTML = `
      <section class="card">
        <h1>Hôm nay học gì?</h1>
        <p>${queue.length ? `${due} từ cần ôn và ${queue.length - due} từ mới đang chờ bạn.` : "Bạn đã học xong từ vựng hôm nay. Thử trắc nghiệm hoặc nghe chép nhé!"}</p>
        <a class="btn primary" href="#${queue.length ? "cards" : "quiz"}">${queue.length ? "Bắt đầu học" : "Làm trắc nghiệm"}</a>
      </section>
      <section class="stats">
        <div><b>${SRS.streak(state.days, today())}</b>ngày liên tiếp</div>
        <div><b>${day().done}</b>lượt học hôm nay</div>
        <div><b>${known}/${words.length}</b>từ đã học</div>
        <div><b>${mastered}</b>từ đã thuộc</div>
      </section>
      <h2>Từ vựng theo chủ đề</h2>
      <section class="grid">${[...new Set(words.map((w) => w.topic))].map((t, i) => {
        const list = words.filter((w) => w.topic === t), n = list.filter((w) => cards[w.en]).length;
        return `<a class="card topic" href="#topic/${i}"><strong>${t}</strong><span>${n}/${list.length} từ</span>${bar(n, list.length)}</a>`;
      }).join("")}</section>
      <p class="center"><button class="link" id="reset">Xóa tiến độ học</button></p>`;
    on("#reset", () => {
      if (confirm("Xóa toàn bộ tiến độ? Không thể khôi phục.")) { state = { cards: {}, days: {}, grammar: {} }; save(); home(); }
    });
  }

  function topic(i) {
    const t = [...new Set(words.map((w) => w.topic))][i];
    if (!t) return home();
    main.innerHTML = `<h1>${t}</h1><section class="card list">${words.filter((w) => w.topic === t).map((w) => `
      <div class="word">${speakBtn(w.en)}<div><strong lang="en">${w.en}</strong> <span class="ipa">${w.ipa}</span><br>${w.vi}
      <div class="muted"><span lang="en">${w.ex}</span> ${w.exVi}</div></div></div>`).join("")}</section>
      <a class="btn" href="#home">← Trang chủ</a>`;
  }

  // ---------- Thẻ từ ----------
  function flashcards() {
    const queue = SRS.buildQueue(words, state.cards, today(), NEW_PER_DAY - day().fresh);
    const total = queue.length;
    if (!total) return result("Xong bài hôm nay 🎉", "Không còn từ nào cần ôn. Mai quay lại nhé!", { label: "Làm trắc nghiệm", run: () => { location.hash = "quiz"; } });
    let learned = 0;
    (function next() {
      const w = queue[0];
      if (!w) return result("Hoàn thành 🎉", `Bạn vừa học ${total} từ.`, { label: "Làm trắc nghiệm", run: () => { location.hash = "quiz"; } });
      main.innerHTML = `${bar(learned, total)}<section class="card center flash">
        <span class="tag">${state.cards[w.en] ? "Ôn lại" : "Từ mới"}</span>
        <div class="big" lang="en">${w.en}</div><div><span class="ipa">${w.ipa}</span> ${speakBtn(w.en)}</div>
        <div id="back" hidden><div class="meaning">${w.vi}</div><p><span lang="en">${w.ex}</span> ${speakBtn(w.ex)}<br><span class="muted">${w.exVi}</span></p></div>
        <div class="row" id="acts"><button class="primary" id="show">Xem nghĩa</button></div></section>`;
      speak(w.en);
      bindSay();
      on("#show", () => {
        $("#back").hidden = false;
        $("#acts").innerHTML = `<button class="bad" id="no">Chưa nhớ</button><button class="good" id="yes">Đã nhớ</button>`;
        const rate = (ok) => {
          log(!state.cards[w.en]);
          state.cards[w.en] = SRS.grade(state.cards[w.en], ok, today());
          save();
          queue.shift();
          if (ok) learned++; else queue.push(w); // chưa nhớ thì gặp lại cuối lượt
          next();
        };
        on("#no", () => rate(false));
        on("#yes", () => rate(true));
        $("#yes").focus();
      });
      $("#show").focus();
    })();
  }

  // ---------- Câu hỏi chọn đáp án (dùng chung cho trắc nghiệm và ngữ pháp) ----------
  function choices(items, { intro = "", onAnswer, onEnd }) {
    let i = 0, score = 0;
    (function next() {
      if (i >= items.length) return onEnd(score);
      const it = items[i];
      main.innerHTML = `${intro}${bar(i, items.length)}<section class="card"><p class="muted">Câu ${i + 1}/${items.length}</p>
        <div class="question">${it.q}</div>
        <div class="options">${it.o.map((o, k) => `<button data-k="${k}">${o}</button>`).join("")}</div><div id="fb" aria-live="polite"></div></section>`;
      bindSay();
      on("[data-k]", (el) => {
        const ok = +el.dataset.k === it.a;
        if (ok) score++;
        main.querySelectorAll("[data-k]").forEach((b, k) => {
          b.disabled = true;
          if (k === it.a) b.classList.add("good"); else if (b === el) b.classList.add("bad");
        });
        log(false);
        if (onAnswer) onAnswer(it, ok);
        $("#fb").innerHTML = `<p><strong>${ok ? "✓ Chính xác." : "✗ Chưa đúng."}</strong> ${it.why}</p><button class="primary" id="next">Tiếp tục</button>`;
        on("#next", () => { i++; next(); });
        $("#next").focus();
      });
    })();
  }

  function quiz() {
    const seen = words.filter((w) => state.cards[w.en]);
    const pool = shuffle(seen.length >= ROUND ? seen : words).slice(0, ROUND);
    const items = pool.map((w) => {
      const toVi = Math.random() < 0.5, f = toVi ? "vi" : "en";
      const o = shuffle([w, ...shuffle(words.filter((x) => x.en !== w.en)).slice(0, 3)]);
      return { w, o: o.map((x) => x[f]), a: o.indexOf(w), why: `${w.en} = ${w.vi}. <span lang="en">${w.ex}</span>`,
        q: toVi ? `<span lang="en">${w.en}</span> ${speakBtn(w.en)} nghĩa là gì?` : `“${w.vi}” tiếng Anh là gì?` };
    });
    choices(items, {
      onAnswer(it, ok) { // sai từ đã học thì đưa về ôn lại ngay
        if (!ok && state.cards[it.w.en]) { state.cards[it.w.en] = SRS.grade(state.cards[it.w.en], false, today()); save(); }
      },
      onEnd: (s) => result(`${s}/${items.length} câu đúng`, s === items.length ? "Tuyệt vời!" : "Từ đã học mà bạn trả lời sai sẽ xuất hiện lại trong phần Từ vựng.", { label: "Làm lượt mới", run: quiz })
    });
  }

  // ---------- Nghe chép ----------
  function dictation() {
    if (!canSpeak) { main.innerHTML = `<section class="card"><h1>Nghe chép</h1><p>Trình duyệt này không hỗ trợ đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p></section>`; return; }
    const items = shuffle(words).slice(0, 5);
    let i = 0, score = 0;
    (function next() {
      if (i >= items.length) return result(`${score}/${items.length} câu đúng`, "Nghe lại nhiều lần giúp tai quen dần với tiếng Anh.", { label: "Nghe lượt mới", run: dictation });
      const w = items[i];
      main.innerHTML = `${bar(i, items.length)}<section class="card"><h1>Nghe và chép lại câu</h1>
        <div class="row left"><button id="play">🔊 Nghe</button><button id="slow">🐢 Nghe chậm</button></div>
        <form><label for="ans">Câu bạn nghe được</label><input id="ans" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required>
        <button class="primary">Kiểm tra</button></form><div id="fb" aria-live="polite"></div></section>`;
      on("#play", () => speak(w.ex)); on("#slow", () => speak(w.ex, 0.55));
      speak(w.ex);
      $("#ans").focus();
      $("form").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = $("#ans");
        const ok = SRS.normalize(input.value) === SRS.normalize(w.ex);
        if (ok) score++;
        log(false);
        input.readOnly = true;
        $("form button").remove();
        $("#fb").innerHTML = `<p><strong>${ok ? "✓ Chính xác." : "✗ Chưa đúng. Câu đúng là:"}</strong></p><p class="question" lang="en">${w.ex}</p><p class="muted">${w.exVi}</p><button class="primary" id="next">Tiếp tục</button>`;
        on("#next", () => { i++; next(); });
        $("#next").focus();
      }, { once: true });
    })();
  }

  // ---------- Ngữ pháp ----------
  function grammarList() {
    main.innerHTML = `<h1>Ngữ pháp</h1><section class="grid">${grammar.map((g, i) => `
      <a class="card topic" href="#grammar/${i}"><strong>${g.title}</strong><span>${state.grammar[i] === undefined ? "Chưa làm" : `Điểm cao nhất: ${state.grammar[i]}/${g.qs.length}`}</span></a>`).join("")}</section>`;
  }
  function lesson(i) {
    const g = grammar[i];
    if (!g) return grammarList();
    choices(g.qs, {
      intro: `<section class="card"><h1>${g.title}</h1><p>${g.use}</p><p class="form">${g.form}</p><p>Ví dụ: <em lang="en">${g.ex}</em> ${speakBtn(g.ex)}</p></section>`,
      onEnd(s) {
        state.grammar[i] = Math.max(s, state.grammar[i] || 0);
        save();
        result(`${s}/${g.qs.length} câu đúng`, g.title, { label: "Làm lại", run: () => lesson(i) });
      }
    });
  }

  // ---------- Điều hướng ----------
  function bindSay() { on("[data-say]", (el) => speak(el.dataset.say)); }
  const routes = { home, cards: flashcards, quiz, listen: dictation, grammar: (i) => (i === undefined ? grammarList() : lesson(i)), topic };
  function route() {
    if (canSpeak) speechSynthesis.cancel();
    const [name, arg] = location.hash.slice(1).split("/");
    const page = routes[name] ? name : "home";
    document.querySelectorAll("nav a").forEach((a) => {
      if (a.hash === `#${page}`) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    routes[page](arg === undefined ? undefined : +arg);
    if (page === "topic") bindSay();
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
})();
