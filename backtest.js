// Backtest engine — SMA Crossover strategy
// PRINSIP: semua angka di sini dihitung langsung dari data yang di-input pengguna.
// Tidak ada hasil yang di-hardcode atau diklaim "sudah profit terbukti".

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/).filter(l => l.trim().length > 0);
  const header = lines[0].toLowerCase();
  const startIdx = header.includes("open") || header.includes("close") ? 1 : 0;
  const rows = [];
  for (let i = startIdx; i < lines.length; i++) {
    const parts = lines[i].split(",").map(p => p.trim());
    if (parts.length < 5) continue;
    const [date, open, high, low, close] = parts;
    const o = parseFloat(open), h = parseFloat(high), l = parseFloat(low), c = parseFloat(close);
    if ([o, h, l, c].some(v => isNaN(v))) continue;
    rows.push({ date, open: o, high: h, low: l, close: c });
  }
  return rows;
}

function sma(values, period, idx) {
  if (idx < period - 1) return null;
  let sum = 0;
  for (let i = idx - period + 1; i <= idx; i++) sum += values[i];
  return sum / period;
}

function runBacktest({ candles, fastPeriod, slowPeriod, riskRewardRatio, stopLossPips, pipSize }) {
  if (candles.length < slowPeriod + 2) {
    return { error: `Data terlalu sedikit. Minimal ${slowPeriod + 2} candle dibutuhkan, tersedia ${candles.length}.` };
  }

  const closes = candles.map(c => c.close);
  const fastMA = [], slowMA = [];
  for (let i = 0; i < closes.length; i++) {
    fastMA.push(sma(closes, fastPeriod, i));
    slowMA.push(sma(closes, slowPeriod, i));
  }

  const trades = [];
  let position = null; // { direction, entryPrice, entryIdx, stopPrice, targetPrice }

  for (let i = 1; i < candles.length; i++) {
    if (fastMA[i] == null || slowMA[i] == null || fastMA[i - 1] == null || slowMA[i - 1] == null) continue;

    const crossUp = fastMA[i - 1] <= slowMA[i - 1] && fastMA[i] > slowMA[i];
    const crossDown = fastMA[i - 1] >= slowMA[i - 1] && fastMA[i] < slowMA[i];

    // Manage open position first: check if SL or TP hit intra-candle
    if (position) {
      const c = candles[i];
      let exitPrice = null, result = null;
      if (position.direction === "long") {
        if (c.low <= position.stopPrice) { exitPrice = position.stopPrice; result = "loss"; }
        else if (c.high >= position.targetPrice) { exitPrice = position.targetPrice; result = "win"; }
      } else {
        if (c.high >= position.stopPrice) { exitPrice = position.stopPrice; result = "loss"; }
        else if (c.low <= position.targetPrice) { exitPrice = position.targetPrice; result = "win"; }
      }
      if (exitPrice != null) {
        const rMultiple = result === "win" ? riskRewardRatio : -1;
        trades.push({
          entryDate: candles[position.entryIdx].date,
          exitDate: c.date,
          direction: position.direction,
          entryPrice: position.entryPrice,
          exitPrice,
          result,
          rMultiple
        });
        position = null;
      }
    }

    // Open new position on fresh crossover (only if flat)
    if (!position) {
      if (crossUp) {
        const entryPrice = candles[i].close;
        const stopDist = stopLossPips * pipSize;
        position = {
          direction: "long",
          entryPrice,
          entryIdx: i,
          stopPrice: entryPrice - stopDist,
          targetPrice: entryPrice + stopDist * riskRewardRatio
        };
      } else if (crossDown) {
        const entryPrice = candles[i].close;
        const stopDist = stopLossPips * pipSize;
        position = {
          direction: "short",
          entryPrice,
          entryIdx: i,
          stopPrice: entryPrice + stopDist,
          targetPrice: entryPrice - stopDist * riskRewardRatio
        };
      }
    }
  }

  if (trades.length === 0) {
    return { error: "Tidak ada sinyal crossover yang menghasilkan transaksi lengkap (SL/TP tercapai) pada data ini. Coba periode MA berbeda atau data lebih panjang." };
  }

  // Metrics — all derived directly from `trades`, nothing assumed
  const totalTrades = trades.length;
  const wins = trades.filter(t => t.result === "win");
  const losses = trades.filter(t => t.result === "loss");
  const winRate = (wins.length / totalTrades) * 100;
  const totalR = trades.reduce((sum, t) => sum + t.rMultiple, 0);
  const grossWinR = wins.reduce((s, t) => s + t.rMultiple, 0);
  const grossLossR = Math.abs(losses.reduce((s, t) => s + t.rMultiple, 0));
  const profitFactor = grossLossR === 0 ? (grossWinR > 0 ? Infinity : 0) : grossWinR / grossLossR;
  const expectancy = totalR / totalTrades;

  // Equity curve & max drawdown (in R terms)
  let equity = 0, peak = 0, maxDD = 0;
  const equityCurve = [];
  for (const t of trades) {
    equity += t.rMultiple;
    peak = Math.max(peak, equity);
    maxDD = Math.max(maxDD, peak - equity);
    equityCurve.push(equity);
  }

  return {
    totalTrades,
    winRate,
    totalR,
    expectancy,
    profitFactor,
    maxDrawdownR: maxDD,
    trades,
    equityCurve
  };
}
