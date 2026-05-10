/* =========================================================
   思考の壁打ち場 — script.js
   - 記事一覧 / 詳細の切替
   - スクロール率・読了率・滞在時間・セクション通過の計測
   - GA4 / Microsoft Clarity への送信フック
   - スマホ固定CTA / 保存（localStorage）
   ========================================================= */

/* ================== 記事データ ==================
   ここを編集すれば記事を追加・差し替えできます。
   8セクション構造:
     1.empathy（共感導入） 2.experience（実体験）
     3.stuck（詰まり）     4.question（問い）
     5.ai（AI壁打ち）       6.shift（視点変換）
     7.readerQ（読者への問い） 8.action（小さい行動提案）
================================================== */
const articles = [
  {
    id: "a1",
    title: "「言語化できないモヤモヤ」を、AIに3行で渡す方法",
    excerpt: "頭ではグルグル考えているのに、口に出すと何も言えなくなる。そんな夜のための3行テンプレ。",
    hook: "5秒で「これ、私のことだ」と思える書き出しの話。",
    tags: ["AI壁打ち", "言語化"],
    readTime: "約4分",
    lead: "考えがまとまる前に話そうとして、結局何も言えずに終わる——そんな夜、AIに何を渡せば前に進めるのか。",
    sections: {
      empathy: [
        "頭の中ではぐるぐる考えているのに、いざ口を開いた瞬間、何も出てこない。",
        "「自分でもまだ整理できていないんです」と前置きして、結局何も話せずに終わる。",
        "そんな経験、ありませんか。"
      ],
      experience: [
        "私は最近、誰かに相談しようとして「なんて言えばいいかわからない」と固まる夜が増えました。",
        "言葉にしようとした瞬間、考えが逃げていく感覚。",
        "本当に話したいことほど、輪郭がつかめない。"
      ],
      stuck: [
        "詰まる場所はいつも同じでした。",
        "「自分は何に困っているのか」を一文で言えないこと。",
        "つまり、整理する前の段階で立ち止まっている。"
      ],
      question: [
        "整理してから話そうとするから、話せない。",
        "では、整理する前に、AIに何を渡せばいいのだろう？"
      ],
      ai: [
        { role: "私", text: "うまく言語化できないけど、最近モヤモヤしている。何から話せばいい？" },
        { role: "AI", text: "整える前に、3つだけ渡してください。①最近気になった出来事 ②そのとき感じた感情 ③違和感が残った言葉。" },
        { role: "私", text: "なるほど。整理しなくていいんだ。" }
      ],
      shift: [
        "気づいたのは、AI壁打ちは「整理されたものを渡す場」ではないということ。",
        "むしろ、整理できていない状態を一緒に並べてくれる場所。",
        "「結論を持っていかなくていい」と思えた瞬間、書き出しが止まらなくなりました。"
      ],
      readerQ: [
        "あなたが最近、言葉にできなかったモヤモヤは何ですか？",
        "それを「出来事・感情・違和感」の3行に分けるとしたら、どう書けますか？"
      ],
      action: [
        "今夜、寝る前にメモアプリに3行だけ書く。",
        "「①出来事 ②感情 ③違和感の言葉」のテンプレで。",
        "整える前の状態を、そのまま残してみてください。"
      ]
    },
    related: ["a2", "a3"]
  },
  {
    id: "a2",
    title: "本質を書きすぎて、入口が硬くなる人へ",
    excerpt: "深いことを書こうとすると、最初の一文が重くなる。読者を5秒で迎え入れる導入の作り方。",
    hook: "“本質”を後ろに置くだけで、読まれ方が変わる。",
    tags: ["書き方", "構成"],
    readTime: "約5分",
    lead: "深く書きたいほど、最初の一文が硬くなる。読者の5秒を迎え入れる導入の置き方を考えます。",
    sections: {
      empathy: [
        "「いい記事を書こう」と思うほど、最初の一文が決まらない。",
        "読者に届くより先に、自分が完璧主義の沼にはまっていく。"
      ],
      experience: [
        "私は本質的なことを最初に書きすぎる癖があります。",
        "書き終わってから読み返すと、入口がいつも“硬い扉”になっている。",
        "扉を開けるのに、読者の体力を使わせてしまっている。"
      ],
      stuck: [
        "本質を後ろに置けば優しくなる。それは知っている。",
        "でも、書いている最中はどうしても“言いたいこと”を先頭に出してしまう。"
      ],
      question: [
        "そもそも「導入」と「本論」を分けて考えていなかったのではないか？",
        "導入の役割は、結論を伝えることじゃなく、読者を“立ち止まらせる”ことなのでは？"
      ],
      ai: [
        { role: "私", text: "導入を柔らかくする方法ある？" },
        { role: "AI", text: "本論で書きたい本質を、まず読者の“あるある”に翻訳してみてください。" },
        { role: "私", text: "つまり結論は最後でいい？" },
        { role: "AI", text: "導入は『あなた、これ経験ない？』だけで成立します。" }
      ],
      shift: [
        "「本質は後ろ。入口は共感。」",
        "順番を入れ替えるだけで、同じ内容なのに読了率が変わる。",
        "硬い扉ではなく、開けっぱなしの縁側を置く感覚に近い。"
      ],
      readerQ: [
        "あなたが最近書いた文章で、いちばん硬かった一文はどれですか？",
        "それを「読者のあるある」に翻訳すると、どんな書き出しになりますか？"
      ],
      action: [
        "次の記事を書くとき、結論を一度ぜんぶ後ろに移動させる。",
        "そのうえで、冒頭を“あるある一行”だけにしてみる。"
      ]
    },
    related: ["a1", "a3"]
  },
  {
    id: "a3",
    title: "観察できるブログの作り方 — どこで読者が止まるかを見る",
    excerpt: "PVや滞在時間より大事なのは、「どの段落で読者が立ち止まったか」。観察するための土台を作る話。",
    hook: "数字より、止まった場所を見る。",
    tags: ["観察", "改善"],
    readTime: "約6分",
    lead: "読者は数字ではなく“揺れ”として現れる。どこで止まり、どこで離脱するかを見るための土台を作ります。",
    sections: {
      empathy: [
        "アクセス解析を開いて、ため息をついたことがあります。",
        "数字は出ているのに、「で、何を変えればいいの？」がわからない。"
      ],
      experience: [
        "PVを追いかけても、読者の手応えは見えてきませんでした。",
        "私が知りたかったのは「どの段落で読者が止まったか」だった。"
      ],
      stuck: [
        "全体の数字ではなく、“揺れ”を観察したい。",
        "でも、普通のアクセス解析ではそれが見えない。"
      ],
      question: [
        "ブログを「読まれる場」ではなく「観察できる場」にするには、何を仕込めばいいか？"
      ],
      ai: [
        { role: "私", text: "読者が止まる場所を観察したい。" },
        { role: "AI", text: "スクロール率・セクション通過・滞在時間。3点を粒度を変えて取りましょう。" },
        { role: "私", text: "Clarityでヒートマップ、GAで通過イベント、と。" },
        { role: "AI", text: "「数字」ではなく『迷いの跡』として読むのがコツです。" }
      ],
      shift: [
        "改善とは、書き直すことではなく、観察を続けること。",
        "「どこで止まったか」を見続けると、自分の癖が浮かび上がってくる。"
      ],
      readerQ: [
        "あなたのコンテンツで、読者が止まりそうな段落はどこですか？",
        "そこは“迷い”ですか、それとも“納得”ですか？"
      ],
      action: [
        "1記事だけでいいので、セクションごとに通過イベントを仕込む。",
        "1週間後に、止まっている場所を眺めてみてください。"
      ]
    },
    related: ["a1", "a2"]
  }
];

/* ================== 状態 ================== */
const STATE = {
  view: "list",          // "list" | "article"
  currentArticleId: null,
  startTime: Date.now(),
  activeMs: 0,
  isVisible: !document.hidden,
  lastTick: Date.now(),
  maxScrollPct: 0,
  reachedSections: new Set(),
  reachedReadEnd: false,
  activeTag: "all",
};

/* ================== ユーティリティ ================== */
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

/* 計測イベント送信（GA4 / Clarity）。
   タグを入れていなければ console.log にフォールバック。 */
function track(event, params = {}) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", event);
      Object.entries(params).forEach(([k, v]) => {
        try { window.clarity("set", k, String(v)); } catch (_) {}
      });
    }
  } catch (e) { /* noop */ }
  // 開発時の確認用
  // console.log("[track]", event, params);
}

/* トースト表示 */
function showToast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("toast--show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("toast--show"), 1800);
}

/* ================== タグ ================== */
function getAllTags() {
  const set = new Set();
  articles.forEach(a => a.tags.forEach(t => set.add(t)));
  return ["all", ...set];
}

function renderTags() {
  const wrap = $("#tagFilter");
  wrap.innerHTML = "";
  getAllTags().forEach(tag => {
    const btn = document.createElement("button");
    btn.className = "tag" + (tag === STATE.activeTag ? " tag--active" : "");
    btn.textContent = tag === "all" ? "すべて" : "#" + tag;
    btn.dataset.tag = tag;
    btn.addEventListener("click", () => {
      STATE.activeTag = tag;
      renderTags();
      renderList();
      track("filter_by_tag", { tag });
    });
    wrap.appendChild(btn);
  });
}

/* ================== 一覧描画 ================== */
function renderList() {
  const list = $("#articleList");
  list.innerHTML = "";
  const filtered = STATE.activeTag === "all"
    ? articles
    : articles.filter(a => a.tags.includes(STATE.activeTag));

  if (!filtered.length) {
    const li = document.createElement("li");
    li.style.padding = "20px";
    li.style.color = "var(--text-mute)";
    li.textContent = "このタグの記事はまだありません。";
    list.appendChild(li);
    return;
  }

  filtered.forEach(a => {
    const li = document.createElement("li");
    li.className = "article-card";
    li.tabIndex = 0;
    li.innerHTML = `
      <div class="article-card__meta">
        ${a.tags.map(t => `<span class="article-card__meta-tag">#${t}</span>`).join("")}
        <span>${a.readTime}</span>
      </div>
      <h3 class="article-card__title">${a.title}</h3>
      <p class="article-card__excerpt">${a.excerpt}</p>
      <p class="article-card__hook">▶ ${a.hook}</p>
    `;
    li.addEventListener("click", () => openArticle(a.id));
    li.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(a.id); }
    });
    list.appendChild(li);
  });
}

/* ================== 記事詳細描画 ================== */
function renderArticle(id) {
  const a = articles.find(x => x.id === id);
  if (!a) return;

  const sec = a.sections;
  const view = $("#articleView");

  const aiHtml = sec.ai.map(d => `
    <div class="dialog">
      <div class="dialog__role">${d.role}</div>
      <p class="dialog__text">${d.text}</p>
    </div>
  `).join("");

  const relHtml = (a.related || [])
    .map(rid => articles.find(x => x.id === rid))
    .filter(Boolean)
    .map(r => `
      <li>
        <a class="related__item" href="#" data-related="${r.id}">
          <p class="related__title">${r.title}</p>
          <p class="related__excerpt">${r.excerpt}</p>
        </a>
      </li>
    `).join("");

  view.innerHTML = `
    <button class="back-btn" id="backBtn">← 一覧へ戻る</button>

    <header class="article-head">
      <div class="article-head__meta">
        ${a.tags.map(t => `<span class="article-head__meta-tag">#${t}</span>`).join("")}
        <span>${a.readTime}</span>
      </div>
      <h1 class="article-head__title">${a.title}</h1>
      <p class="article-head__lead">${a.lead}</p>
    </header>

    <div class="article-body">

      <section class="article-section" data-section="empathy">
        <span class="article-section__label">01 共感導入</span>
        <h2 class="article-section__heading">${a.title.includes("？") ? "そんな夜、ありませんか？" : "もしかして、こんな経験ありませんか？"}</h2>
        <div class="article-section__body">${sec.empathy.map(p => `<p>${p}</p>`).join("")}</div>
      </section>

      <section class="article-section" data-section="experience">
        <span class="article-section__label">02 実体験</span>
        <h2 class="article-section__heading">私の場合は、こうでした</h2>
        <div class="article-section__body">${sec.experience.map(p => `<p>${p}</p>`).join("")}</div>
      </section>

      <section class="article-section" data-section="stuck">
        <span class="article-section__label">03 詰まり</span>
        <h2 class="article-section__heading">どこで詰まっていたのか</h2>
        <div class="article-section__body">${sec.stuck.map(p => `<p>${p}</p>`).join("")}</div>
      </section>

      <section class="article-section section-question" data-section="question">
        <div class="section-question__intro">▼ この記事で考えてみてほしい問い</div>
        <h2 class="article-section__heading">立ち止まった瞬間、私はこう問いました</h2>
        <ul class="section-question__list">
          ${sec.question.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </section>

      <section class="article-section section-ai" data-section="ai">
        <span class="article-section__label">04 AI壁打ち</span>
        <h2 class="article-section__heading">AIに渡してみた</h2>
        ${aiHtml}
      </section>

      <section class="article-section" data-section="shift">
        <span class="article-section__label">05 視点変換</span>
        <h2 class="article-section__heading">そして見え方が変わった</h2>
        <div class="article-section__body">${sec.shift.map(p => `<p>${p}</p>`).join("")}</div>
      </section>

      <section class="article-section" data-section="readerQ">
        <span class="article-section__label">06 読者への問い</span>
        <h2 class="article-section__heading">あなたなら、どう答えますか？</h2>
        <ul class="section-question__list">
          ${sec.readerQ.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </section>

      <section class="article-section section-action" data-section="action">
        <span class="article-section__label">07 小さい行動提案</span>
        <h2 class="article-section__heading">今日、ひとつだけ試すなら</h2>
        <ul>
          ${sec.action.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </section>

      <!-- 読了マーカー -->
      <div id="readEndMarker" aria-hidden="true" style="height:1px;"></div>

      <section class="cta-block" data-section="cta">
        <h2 class="cta-block__title">最後まで読んでくれてありがとうございます。<br />あなたのモヤモヤを、一緒に言葉にしませんか？</h2>
        <p class="cta-block__sub">3行のメモを送るだけで、AIと壁打ちを始められます。</p>
        <button class="cta-block__btn" data-cta="article-cta">壁打ちを依頼する</button>
      </section>

    </div>

    ${relHtml ? `
      <aside class="related" data-section="related">
        <h3>関連記事</h3>
        <ul class="related__list">${relHtml}</ul>
      </aside>
    ` : ""}
  `;

  // イベント結線
  $("#backBtn").addEventListener("click", () => goList());
  $$("[data-related]", view).forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      const id = el.dataset.related;
      track("related_click", { article_id: STATE.currentArticleId, to: id });
      openArticle(id);
    });
  });
  $$("[data-cta]", view).forEach(btn => {
    btn.addEventListener("click", () => onCta(btn.dataset.cta));
  });

  observeSections();
  updateSaveButton();
}

/* ================== 画面切替 ================== */
function openArticle(id) {
  // 直前記事の終了イベント
  if (STATE.view === "article" && STATE.currentArticleId) {
    flushArticleSession("navigate");
  }

  STATE.view = "article";
  STATE.currentArticleId = id;
  STATE.startTime = Date.now();
  STATE.lastTick = Date.now();
  STATE.activeMs = 0;
  STATE.maxScrollPct = 0;
  STATE.reachedSections = new Set();
  STATE.reachedReadEnd = false;

  $("#listView").classList.add("view--hidden");
  $("#articleView").classList.remove("view--hidden");
  $("#articleView").setAttribute("aria-hidden", "false");
  $("#scrollProgress").classList.add("scroll-progress--visible");

  renderArticle(id);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  track("article_open", { article_id: id });
  if (typeof history !== "undefined") {
    history.pushState({ view: "article", id }, "", "#" + id);
  }
}

function goList() {
  if (STATE.view === "article") flushArticleSession("back");

  STATE.view = "list";
  STATE.currentArticleId = null;

  $("#articleView").classList.add("view--hidden");
  $("#articleView").setAttribute("aria-hidden", "true");
  $("#listView").classList.remove("view--hidden");
  $("#scrollProgress").classList.remove("scroll-progress--visible");

  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  track("article_close");
  if (typeof history !== "undefined") {
    history.pushState({ view: "list" }, "", "#");
  }
}

/* ================== 計測 ================== */
function getScrollPct() {
  const h = document.documentElement;
  const scrollable = h.scrollHeight - h.clientHeight;
  if (scrollable <= 0) return 0;
  return Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
}

function onScroll() {
  const pct = getScrollPct();
  $("#scrollBar").style.width = pct.toFixed(1) + "%";
  $("#scrollLabel").textContent = Math.round(pct) + "%";

  if (STATE.view === "article") {
    if (pct > STATE.maxScrollPct) STATE.maxScrollPct = pct;

    // 25/50/75/100 マイルストーン
    [25, 50, 75, 100].forEach(m => {
      const key = "scroll_" + m;
      if (pct >= m && !STATE[key]) {
        STATE[key] = true;
        track("scroll_depth", { article_id: STATE.currentArticleId, depth: m });
      }
    });

    // 読了マーカーが画面に入ったら読了
    const marker = document.getElementById("readEndMarker");
    if (marker && !STATE.reachedReadEnd) {
      const r = marker.getBoundingClientRect();
      if (r.top <= window.innerHeight + 60) {
        STATE.reachedReadEnd = true;
        track("read_complete", {
          article_id: STATE.currentArticleId,
          dwell_seconds: Math.round(STATE.activeMs / 1000)
        });
      }
    }
  }
}

let scrollRaf = null;
window.addEventListener("scroll", () => {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => { scrollRaf = null; onScroll(); });
}, { passive: true });

/* セクション通過観察 */
let sectionObserver = null;
function observeSections() {
  if (sectionObserver) sectionObserver.disconnect();
  sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const sec = en.target.dataset.section;
      if (!sec || STATE.reachedSections.has(sec)) return;
      STATE.reachedSections.add(sec);
      track("section_view", {
        article_id: STATE.currentArticleId,
        section: sec
      });
    });
  }, { threshold: 0.5 });

  $$("[data-section]").forEach(el => sectionObserver.observe(el));
}

/* アクティブ滞在時間（タブが見えていて操作中の時間） */
function tickActiveTime() {
  const now = Date.now();
  if (STATE.isVisible) STATE.activeMs += now - STATE.lastTick;
  STATE.lastTick = now;
}
setInterval(tickActiveTime, 1000);

document.addEventListener("visibilitychange", () => {
  tickActiveTime();
  STATE.isVisible = !document.hidden;
  if (document.hidden && STATE.view === "article") {
    track("dwell_pause", {
      article_id: STATE.currentArticleId,
      dwell_seconds: Math.round(STATE.activeMs / 1000)
    });
  }
});

/* ページ離脱・記事切替時に滞在情報を送信 */
function flushArticleSession(reason) {
  tickActiveTime();
  track("article_session_end", {
    article_id: STATE.currentArticleId,
    reason: reason || "unload",
    dwell_seconds: Math.round(STATE.activeMs / 1000),
    max_scroll_pct: Math.round(STATE.maxScrollPct),
    sections_seen: [...STATE.reachedSections].join(","),
    read_completed: STATE.reachedReadEnd
  });
}
window.addEventListener("pagehide", () => {
  if (STATE.view === "article") flushArticleSession("pagehide");
});
window.addEventListener("beforeunload", () => {
  if (STATE.view === "article") flushArticleSession("beforeunload");
});

/* ================== 保存（ブックマーク） ================== */
const SAVE_KEY = "kabe_uchi_saved";
function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY) || "[]"); }
  catch (_) { return []; }
}
function setSaved(arr) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(arr)); } catch (_) {}
}
function isSaved(id) { return getSaved().includes(id); }
function toggleSave() {
  if (STATE.view !== "article" || !STATE.currentArticleId) {
    showToast("記事を開いてから保存できます");
    return;
  }
  const id = STATE.currentArticleId;
  let arr = getSaved();
  if (arr.includes(id)) {
    arr = arr.filter(x => x !== id);
    setSaved(arr);
    showToast("保存を解除しました");
    track("article_unsave", { article_id: id });
  } else {
    arr.push(id);
    setSaved(arr);
    showToast("保存しました ★");
    track("article_save", { article_id: id });
  }
  updateSaveButton();
}
function updateSaveButton() {
  const btn = $("#saveBtn");
  if (!btn) return;
  if (STATE.view === "article" && STATE.currentArticleId && isSaved(STATE.currentArticleId)) {
    btn.classList.add("bottom-cta__btn--saved");
    btn.querySelector("span:last-child").textContent = "保存済";
  } else {
    btn.classList.remove("bottom-cta__btn--saved");
    const lab = btn.querySelector("span:last-child");
    if (lab) lab.textContent = "保存";
  }
}

/* ================== CTA ================== */
function onCta(source) {
  track("cta_click", { source, article_id: STATE.currentArticleId || "" });
  showToast("壁打ち依頼フォームへ（リンク先を設定してください）");
  // 例: window.location.href = "https://forms.gle/xxxxxx";
}

/* ================== 初期化 ================== */
function init() {
  $("#year").textContent = new Date().getFullYear();
  renderTags();
  renderList();

  $("#logoLink").addEventListener("click", e => { e.preventDefault(); goList(); });
  $("#saveBtn").addEventListener("click", toggleSave);
  $("#ctaBtn").addEventListener("click", () => onCta("bottom-bar"));

  // ハッシュからの直接アクセス
  const hash = location.hash.replace(/^#/, "");
  if (hash && articles.find(a => a.id === hash)) {
    openArticle(hash);
  }

  window.addEventListener("popstate", () => {
    const h = location.hash.replace(/^#/, "");
    if (h && articles.find(a => a.id === h)) openArticle(h);
    else goList();
  });

  // 初回スクロール反映
  onScroll();
}

document.addEventListener("DOMContentLoaded", init);
