const LEVEL_KEYS = ["beginner", "intermediate", "advanced"];
const STORAGE_KEY = "forex-ta-academy-progress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch { return {}; }
}
function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}
let progress = loadProgress();

let currentLevel = "beginner";
let currentView = "level"; // "level" | "backtest"

function allClassesFlat() {
  const flat = [];
  LEVEL_KEYS.forEach(lvl => {
    CURRICULUM[lvl].classes.forEach(c => flat.push({ ...c, level: lvl }));
  });
  return flat;
}

function firstIncompleteId() {
  const flat = allClassesFlat();
  const found = flat.find(c => !progress[c.id]);
  return found ? found.id : flat[flat.length - 1].id;
}

/* ---------------- Candle nav (signature element) ---------------- */
function renderCandleNav() {
  const el = document.getElementById("candleNav");
  el.innerHTML = "";
  const flat = allClassesFlat();
  const currentId = firstIncompleteId();
  flat.forEach((c, i) => {
    const done = !!progress[c.id];
    const isCurrent = c.id === currentId && !done;
    const state = done ? "done" : (isCurrent ? "current" : "locked");
    const heightPx = 22 + (i % 5) * 9; // varied heights, evokes real price action
    const wrap = document.createElement("button");
    wrap.className = "candle-btn";
    wrap.setAttribute("data-state", state);
    wrap.title = `${CURRICULUM[c.level].label} · ${c.title}`;
    wrap.innerHTML = `
      <div class="wick" style="height:${Math.round(heightPx * 0.35)}px"></div>
      <div class="body" style="height:${heightPx}px"></div>
      <div class="tick">${i + 1}</div>
    `;
    wrap.addEventListener("click", () => {
      currentLevel = c.level;
      currentView = "level";
      renderAll();
      setTimeout(() => {
        const target = document.getElementById(`class-${c.id}`);
        if (target) { target.open = true; target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      }, 30);
    });
    el.appendChild(wrap);
  });
}

/* ---------------- Level tabs ---------------- */
function renderLevelTabs() {
  const el = document.getElementById("levelTabs");
  el.innerHTML = "";
  const tabs = [
    ...LEVEL_KEYS.map(k => ({ key: k, label: CURRICULUM[k].label })),
    { key: "backtest", label: "Validasi Strategi" }
  ];
  tabs.forEach(t => {
    const btn = document.createElement("button");
    btn.className = "level-tab" + ((currentView === "level" && currentLevel === t.key) || (currentView === "backtest" && t.key === "backtest") ? " active" : "");
    btn.textContent = t.label;
    btn.addEventListener("click", () => {
      if (t.key === "backtest") { currentView = "backtest"; }
      else { currentView = "level"; currentLevel = t.key; }
      renderAll();
      window.scrollTo({ top: document.querySelector("main").offsetTop - 20, behavior: "smooth" });
    });
    el.appendChild(btn);
  });
}

/* ---------------- Level / class content ---------------- */
function renderLevelView() {
  const main = document.getElementById("mainContent");
  const lvl = CURRICULUM[currentLevel];
  const accentVarMap = { beginner: "var(--wick-neutral)", intermediate: "var(--wick-bull)", advanced: "var(--wick-bear)" };
  main.style.setProperty("--accent", accentVarMap[currentLevel]);

  const doneCount = lvl.classes.filter(c => progress[c.id]).length;

  main.innerHTML = `
    <div class="level-header">
      <div>
        <h2>${lvl.title}</h2>
        <div class="tagline">${lvl.tagline}</div>
      </div>
      <div class="tagline" style="font-family:'IBM Plex Mono',monospace;">${doneCount}/${lvl.classes.length} kelas selesai</div>
    </div>
    <div class="class-list">
      ${lvl.classes.map((c, i) => renderClassCard(c, i)).join("")}
    </div>
  `;

  lvl.classes.forEach(c => wireClassCard(c));
}

function renderClassCard(c, i) {
  const done = !!progress[c.id];
  return `
    <details class="class-card" id="class-${c.id}">
      <summary class="class-card-head">
        <span class="class-num">${done ? "✓" : String(i + 1).padStart(2, "0")}</span>
        <span class="class-title">${c.title}</span>
        <span class="class-duration">${c.duration}</span>
        <span class="chevron">▸</span>
      </summary>
      <div class="class-body">
        <div class="objectives">
          <p>Tujuan pembelajaran</p>
          <ul>${c.objectives.map(o => `<li>${o}</li>`).join("")}</ul>
        </div>
        ${c.content.map(sec => `
          <div class="lesson-section">
            <h4>${sec.h}</h4>
            <p>${sec.body}</p>
          </div>
        `).join("")}
        ${c.quiz.map((q, qi) => `
          <div class="quiz-box" data-qid="${c.id}-${qi}">
            <div class="q">🔍 ${q.q}</div>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => `<button class="quiz-option" data-oi="${oi}" data-correct="${q.answer}">${opt}</button>`).join("")}
            </div>
            <div class="quiz-feedback"></div>
          </div>
        `).join("")}
        <div class="mark-done-row">
          <button class="mark-done-btn" data-id="${c.id}" ${done ? "disabled" : ""}>${done ? "✓ Selesai" : "Tandai selesai"}</button>
        </div>
      </div>
    </details>
  `;
}

function wireClassCard(c) {
  const card = document.getElementById(`class-${c.id}`);
  if (!card) return;

  card.querySelectorAll(".quiz-box").forEach(box => {
    const opts = box.querySelectorAll(".quiz-option");
    const feedback = box.querySelector(".quiz-feedback");
    opts.forEach(opt => {
      opt.addEventListener("click", () => {
        if (box.dataset.answered) return;
        box.dataset.answered = "1";
        const correctIdx = parseInt(opt.dataset.correct, 10);
        const chosenIdx = parseInt(opt.dataset.oi, 10);
        opts.forEach((o, oi) => {
          if (oi === correctIdx) o.classList.add("correct");
          else if (oi === chosenIdx) o.classList.add("incorrect");
        });
        feedback.textContent = chosenIdx === correctIdx ? "Benar." : "Kurang tepat — jawaban benar ditandai hijau.";
        feedback.className = "quiz-feedback " + (chosenIdx === correctIdx ? "correct" : "incorrect");
      });
    });
  });

  const markBtn = card.querySelector(".mark-done-btn");
  markBtn.addEventListener("click", () => {
    progress[c.id] = true;
    saveProgress(progress);
    renderAll();
    setTimeout(() => { const t = document.getElementById(`class-${c.id}`); if (t) t.open = true; }, 30);
  });
}

/* ---------------- Backtest view ---------------- */
function renderBacktestView() {
  const main = document.getElementById("mainContent");
  main.style.setProperty("--accent", "var(--wick-bear)");
  main.innerHTML = `
    <div class="level-header">
      <div>
        <h2>Validasi Strategi</h2>
        <div class="tagline">Backtest MA Crossover dari data historis yang Anda masukkan sendiri</div>
      </div>
    </div>
    <div class="backtest-grid">
      <div class="panel">
        <h3>Parameter</h3>
        <div class="field">
          <label>Data historis (CSV: Date,Open,High,Low,Close)</label>
          <textarea id="csvInput" placeholder="2024-01-01,1.1050,1.1080,1.1020,1.1065&#10;2024-01-02,1.1065,1.1090,1.1040,1.1075&#10;..."></textarea>
          <div class="hint">Tempel data candle harian/H4/H1 dari sumber Anda (mis. export MT4/MT5, TradingView, atau provider data historis).</div>
        </div>
        <button class="sample-btn" id="sampleBtn">Isi contoh data acak (demo saja, bukan data pasar riil)</button>
        <div class="two-col">
          <div class="field">
            <label>MA Cepat</label>
            <input type="number" id="fastPeriod" value="10" min="2">
          </div>
          <div class="field">
            <label>MA Lambat</label>
            <input type="number" id="slowPeriod" value="30" min="3">
          </div>
        </div>
        <div class="two-col">
          <div class="field">
            <label>Stop Loss (pip)</label>
            <input type="number" id="slPips" value="20" min="1">
          </div>
          <div class="field">
            <label>Risk:Reward</label>
            <input type="number" id="rr" value="1.5" min="0.1" step="0.1">
          </div>
        </div>
        <div class="field">
          <label>Ukuran pip (mis. 0.0001 non-JPY, 0.01 untuk JPY)</label>
          <input type="number" id="pipSize" value="0.0001" step="0.0001">
        </div>
        <button class="run-btn" id="runBtn">Jalankan Backtest</button>
      </div>
      <div id="resultsPanel">
        <div class="results-empty">Masukkan data historis dan jalankan backtest untuk melihat metrik hasil.</div>
      </div>
    </div>
  `;

  document.getElementById("sampleBtn").addEventListener("click", () => {
    document.getElementById("csvInput").value = generateSampleCSV();
  });
  document.getElementById("runBtn").addEventListener("click", handleRunBacktest);
}

function generateSampleCSV() {
  // Purely synthetic random-walk series for demo/UI-testing purposes only.
  // Explicitly NOT real market data — never presented as a "proven profitable" result.
  let price = 1.1000;
  const rows = ["Date,Open,High,Low,Close"];
  let date = new Date("2024-01-01");
  for (let i = 0; i < 250; i++) {
    const open = price;
    const drift = (Math.random() - 0.5) * 0.004;
    const close = open + drift;
    const high = Math.max(open, close) + Math.random() * 0.0015;
    const low = Math.min(open, close) - Math.random() * 0.0015;
    rows.push(`${date.toISOString().slice(0, 10)},${open.toFixed(5)},${high.toFixed(5)},${low.toFixed(5)},${close.toFixed(5)}`);
    price = close;
    date.setDate(date.getDate() + 1);
  }
  return rows.join("\n");
}

function handleRunBacktest() {
  const csvText = document.getElementById("csvInput").value;
  const fastPeriod = parseInt(document.getElementById("fastPeriod").value, 10);
  const slowPeriod = parseInt(document.getElementById("slowPeriod").value, 10);
  const stopLossPips = parseFloat(document.getElementById("slPips").value);
  const riskRewardRatio = parseFloat(document.getElementById("rr").value);
  const pipSize = parseFloat(document.getElementById("pipSize").value);
  const resultsPanel = document.getElementById("resultsPanel");

  if (!csvText.trim()) {
    resultsPanel.innerHTML = `<div class="error-box">Masukkan data CSV terlebih dahulu, atau klik "Isi contoh data acak" untuk mencoba antarmuka.</div>`;
    return;
  }

  const candles = parseCSV(csvText);
  if (candles.length === 0) {
    resultsPanel.innerHTML = `<div class="error-box">Format CSV tidak terbaca. Pastikan format: Date,Open,High,Low,Close (satu baris per candle).</div>`;
    return;
  }

  const result = runBacktest({ candles, fastPeriod, slowPeriod, riskRewardRatio, stopLossPips, pipSize });

  if (result.error) {
    resultsPanel.innerHTML = `<div class="error-box">${result.error}</div>`;
    return;
  }

  const pf = result.profitFactor === Infinity ? "∞" : result.profitFactor.toFixed(2);

  resultsPanel.innerHTML = `
    <div class="metric-grid">
      <div class="metric"><div class="label">Total Transaksi</div><div class="value">${result.totalTrades}</div></div>
      <div class="metric"><div class="label">Win Rate</div><div class="value">${result.winRate.toFixed(1)}%</div></div>
      <div class="metric"><div class="label">Profit Factor</div><div class="value ${result.profitFactor >= 1 ? "pos" : "neg"}">${pf}</div></div>
      <div class="metric"><div class="label">Total Return</div><div class="value ${result.totalR >= 0 ? "pos" : "neg"}">${result.totalR >= 0 ? "+" : ""}${result.totalR.toFixed(2)}R</div></div>
      <div class="metric"><div class="label">Expectancy / Trade</div><div class="value ${result.expectancy >= 0 ? "pos" : "neg"}">${result.expectancy >= 0 ? "+" : ""}${result.expectancy.toFixed(2)}R</div></div>
      <div class="metric"><div class="label">Max Drawdown</div><div class="value neg">−${result.maxDrawdownR.toFixed(2)}R</div></div>
    </div>
    <div class="trades-scroll">
      <table class="trades-table">
        <thead><tr><th>Entry</th><th>Exit</th><th>Arah</th><th>Hasil</th><th>R</th></tr></thead>
        <tbody>
          ${result.trades.map(t => `
            <tr>
              <td>${t.entryDate}</td>
              <td>${t.exitDate}</td>
              <td>${t.direction === "long" ? "Buy" : "Sell"}</td>
              <td class="${t.result === "win" ? "result-win" : "result-loss"}">${t.result === "win" ? "Win" : "Loss"}</td>
              <td class="${t.result === "win" ? "result-win" : "result-loss"}">${t.rMultiple >= 0 ? "+" : ""}${t.rMultiple.toFixed(2)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="methodology-note">
      <strong>Catatan metodologi:</strong> Angka di atas dihitung langsung dari data yang Anda masukkan, dengan asumsi eksekusi persis di harga SL/TP tanpa slippage. Hasil TIDAK memperhitungkan spread & komisi riil broker, dan performa historis tidak menjamin performa masa depan. ${result.totalTrades < 30 ? "Jumlah sampel di bawah 30 transaksi — kesimpulan statistik masih lemah." : ""}
    </div>
  `;
}

/* ---------------- Root render ---------------- */
function renderAll() {
  renderCandleNav();
  renderLevelTabs();
  if (currentView === "backtest") renderBacktestView();
  else renderLevelView();
}

renderAll();
