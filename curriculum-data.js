// Curriculum data — Forex Technical Analysis Academy
// Semua materi ditulis berdasarkan prinsip TA yang telah teruji secara luas
// (dipakai institusi & akademik), BUKAN klaim "sinyal profit terbukti".

const CURRICULUM = {
  beginner: {
    label: "Beginner",
    title: "Fondasi",
    tagline: "Memahami mekanisme pasar sebelum membaca chart",
    color: "var(--wick-neutral)",
    classes: [
      {
        id: "b1",
        title: "Cara Kerja Pasar Forex",
        duration: "45 menit",
        objectives: [
          "Memahami apa itu pip, lot, leverage, dan spread",
          "Mengetahui siapa pelaku pasar dan jam sesi trading (Asia/London/New York)",
          "Memahami margin dan risiko leverage"
        ],
        content: [
          {
            h: "Pip, Lot, dan Spread",
            body: "Pip adalah satuan pergerakan harga terkecil (umumnya 0.0001 untuk pasangan non-JPY). Lot adalah ukuran posisi: 1 standard lot = 100.000 unit mata uang dasar. Spread adalah selisih bid-ask yang menjadi biaya transaksi implisit — semakin likuid pasangan mata uang, umumnya semakin sempit spread-nya."
          },
          {
            h: "Leverage: Pedang Bermata Dua",
            body: "Leverage memperbesar eksposur modal (mis. 1:100 berarti $1.000 mengontrol posisi $100.000), tapi memperbesar kerugian dengan proporsi yang sama. Leverage tinggi bukan berarti profit lebih tinggi — itu hanya memperbesar volatilitas hasil, ke arah manapun."
          },
          {
            h: "Sesi Trading",
            body: "Volatilitas tertinggi biasanya terjadi saat overlap sesi London-New York (19:00-23:00 WIB). Sesi Asia cenderung lebih sempit range-nya. Mengetahui sesi membantu memilih waktu yang sesuai dengan strategi (breakout vs range)."
          }
        ],
        quiz: [
          { q: "Leverage 1:100 pada modal $500 mengontrol posisi senilai?", options: ["$500", "$5.000", "$50.000", "$100"], answer: 2 }
        ]
      },
      {
        id: "b2",
        title: "Membaca Candlestick",
        duration: "50 menit",
        objectives: [
          "Memahami anatomi candlestick (body, wick, open, close)",
          "Mengenali pola dasar: doji, hammer, engulfing",
          "Membedakan sinyal candlestick kuat vs lemah berdasarkan konteks"
        ],
        content: [
          {
            h: "Anatomi Satu Candle",
            body: "Body menunjukkan jarak open-close; wick (sumbu) menunjukkan high-low dalam periode tersebut. Body panjang = tekanan beli/jual dominan. Wick panjang = penolakan harga (rejection) di level tersebut."
          },
          {
            h: "Pola Dasar",
            body: "Doji (open≈close) menandakan keraguan pasar. Hammer/Hanging Man (body kecil di atas, wick bawah panjang) mengindikasikan potensi rejection dari level bawah. Bullish/Bearish Engulfing terjadi saat body candle kedua menutupi seluruh body candle sebelumnya — sering diinterpretasikan sebagai pergeseran momentum, TAPI validitasnya bergantung pada konteks: di dekat support/resistance jauh lebih bermakna dibanding di tengah range kosong."
          },
          {
            h: "Prinsip Penting",
            body: "Satu candle tunggal jarang cukup sebagai dasar keputusan. Pola candlestick paling berguna sebagai KONFIRMASI terhadap analisis struktur/level yang sudah ada, bukan sinyal berdiri sendiri."
          }
        ],
        quiz: [
          { q: "Wick bawah yang panjang pada sebuah candle paling mengindikasikan?", options: ["Tren naik pasti berlanjut", "Penolakan harga di area bawah", "Volume rendah", "Breakout akan terjadi"], answer: 1 }
        ]
      },
      {
        id: "b3",
        title: "Support & Resistance",
        duration: "40 menit",
        objectives: [
          "Mengidentifikasi level support dan resistance dari price history",
          "Memahami konsep role-reversal (S/R flip)",
          "Menggambar level dengan objektif, bukan subjektif berlebihan"
        ],
        content: [
          {
            h: "Definisi",
            body: "Support adalah area di mana tekanan beli historis cukup kuat menahan penurunan harga. Resistance adalah kebalikannya. Level ini bukan garis presisi satu angka, melainkan ZONA — karena reaksi pasar jarang terjadi di harga yang identik persis."
          },
          {
            h: "Role Reversal",
            body: "Ketika resistance ditembus dengan valid (bukan sekadar wick), level tersebut berpotensi berubah fungsi menjadi support pada retest berikutnya, begitu pula sebaliknya."
          },
          {
            h: "Kesalahan Umum Pemula",
            body: "Menggambar terlalu banyak garis S/R sehingga semua titik terlihat 'penting' (chart clutter), atau membuat garis pas-pasan mengikuti setiap ayunan kecil. Fokus pada level yang direspons harga berkali-kali di timeframe yang relevan."
          }
        ],
        quiz: [
          { q: "Setelah resistance ditembus valid, level tersebut berpotensi menjadi?", options: ["Hilang selamanya", "Support baru", "Tidak relevan", "Selalu resistance lagi"], answer: 1 }
        ]
      },
      {
        id: "b4",
        title: "Tren & Struktur Pasar",
        duration: "40 menit",
        objectives: [
          "Mengenali uptrend, downtrend, dan sideways dari struktur harga",
          "Memahami Higher High/Higher Low dan Lower High/Lower Low",
          "Mengidentifikasi potensi pembalikan struktur (structure break)"
        ],
        content: [
          {
            h: "Struktur Uptrend & Downtrend",
            body: "Uptrend ditandai rangkaian Higher High (HH) dan Higher Low (HL). Downtrend ditandai Lower High (LH) dan Lower Low (LL). Sideways/ranging terjadi ketika harga gagal membentuk HH/HL maupun LH/LL secara konsisten."
          },
          {
            h: "Structure Break",
            body: "Ketika uptrend gagal membentuk Higher High baru dan malah menembus Higher Low sebelumnya, ini disebut potensi Break of Structure — indikasi awal kemungkinan pembalikan atau setidaknya jeda tren."
          }
        ],
        quiz: [
          { q: "Ciri uptrend yang sehat adalah?", options: ["Lower Low berulang", "Higher High & Higher Low", "Harga flat", "Volume selalu turun"], answer: 1 }
        ]
      },
      {
        id: "b5",
        title: "Manajemen Risiko Dasar",
        duration: "45 menit",
        objectives: [
          "Menentukan risiko per transaksi yang wajar",
          "Menghitung position size berdasarkan stop loss",
          "Memahami pentingnya stop loss sebagai kewajiban, bukan opsi"
        ],
        content: [
          {
            h: "Aturan Risiko per Transaksi",
            body: "Praktik umum yang dipakai trader institusional/profesional: risiko 1-2% dari modal per transaksi. Ini BUKAN jaminan profit — tujuannya adalah bertahan dari rangkaian kerugian beruntun (drawdown) tanpa menghabiskan modal."
          },
          {
            h: "Rumus Position Sizing",
            body: "Lot Size = (Modal × Risiko%) ÷ (Jarak Stop Loss dalam pip × Nilai per pip). Contoh: modal $1.000, risiko 1% ($10), stop loss 20 pip, nilai per pip $1/lot standar → lot size = $10 ÷ (20 × $10) = 0.05 lot."
          },
          {
            h: "Stop Loss Bukan Pilihan",
            body: "Trading tanpa stop loss sama dengan membiarkan kerugian tidak terbatas. Stop loss harus ditentukan SEBELUM entry berdasarkan struktur pasar (di luar level invalidasi), bukan berdasarkan berapa besar kerugian yang 'nyaman' diterima."
          }
        ],
        quiz: [
          { q: "Modal $2.000, risiko 1%, SL 25 pip, nilai pip $10/lot standar. Berapa lot size?", options: ["0.08 lot", "0.8 lot", "8 lot", "0.008 lot"], answer: 0 }
        ]
      }
    ]
  },
  intermediate: {
    label: "Intermediate",
    title: "Pengembangan Strategi",
    tagline: "Menggabungkan indikator, pola, dan konfirmasi multi-timeframe",
    color: "var(--wick-bull)",
    classes: [
      {
        id: "i1",
        title: "Indikator Trend: Moving Average & MACD",
        duration: "50 menit",
        objectives: [
          "Memahami SMA vs EMA dan kapan masing-masing relevan",
          "Menggunakan MA crossover sebagai konfirmasi tren",
          "Membaca MACD histogram dan signal line"
        ],
        content: [
          {
            h: "SMA vs EMA",
            body: "Simple Moving Average (SMA) memberi bobot sama ke semua data; Exponential Moving Average (EMA) memberi bobot lebih besar ke data terbaru sehingga lebih responsif tapi lebih rentan noise/whipsaw."
          },
          {
            h: "MA Crossover",
            body: "Golden cross (MA cepat memotong ke atas MA lambat) sering diasosiasikan sinyal bullish; death cross kebalikannya. PENTING: MA adalah indikator LAGGING (mengikuti harga, bukan mendahului) — sinyal crossover baru muncul setelah pergerakan sudah terjadi, sehingga rawan false signal di pasar sideways."
          },
          {
            h: "MACD",
            body: "MACD = EMA cepat − EMA lambat, dengan signal line berupa EMA dari MACD itu sendiri. Histogram menunjukkan jarak antara MACD line dan signal line — mengecil menandakan momentum melemah meski harga masih bergerak searah tren (potensi divergence)."
          }
        ],
        quiz: [
          { q: "Kelemahan utama MA crossover adalah?", options: ["Terlalu cepat bereaksi", "Sifatnya lagging, rawan false signal di sideways", "Tidak bisa dihitung", "Hanya berlaku di saham"], answer: 1 }
        ]
      },
      {
        id: "i2",
        title: "Indikator Momentum: RSI & Stochastic",
        duration: "45 menit",
        objectives: [
          "Memahami cara kerja RSI dan area overbought/oversold",
          "Mengenali RSI/price divergence",
          "Memahami keterbatasan indikator momentum di tren kuat"
        ],
        content: [
          {
            h: "RSI (Relative Strength Index)",
            body: "RSI mengukur kecepatan & besaran perubahan harga pada skala 0-100. Area >70 sering disebut overbought, <30 oversold — namun pada tren kuat, RSI bisa bertahan di area ekstrem dalam waktu lama tanpa reversal (jangan diartikan sebagai sinyal reversal otomatis)."
          },
          {
            h: "Divergence",
            body: "Bullish divergence: harga membuat Lower Low baru tapi RSI membuat Higher Low — mengindikasikan momentum jual melemah meski harga masih turun. Ini salah satu sinyal paling dihormati di kalangan analis TA, tapi tetap butuh konfirmasi struktur harga, bukan berdiri sendiri."
          },
          {
            h: "Stochastic Oscillator",
            body: "Mirip RSI namun berbasis posisi close relatif terhadap range high-low periode tertentu. Lebih sensitif/cepat berubah dibanding RSI, sehingga sering menghasilkan lebih banyak sinyal — termasuk lebih banyak false signal."
          }
        ],
        quiz: [
          { q: "RSI di atas 70 pada tren naik kuat berarti?", options: ["Harus segera sell", "Bisa saja bertahan lama tanpa reversal", "Pasti akan turun", "Indikator error"], answer: 1 }
        ]
      },
      {
        id: "i3",
        title: "Chart Pattern Lanjutan",
        duration: "50 menit",
        objectives: [
          "Mengenali Head & Shoulders, Double Top/Bottom",
          "Mengenali pola kontinuasi: Triangle, Flag, Pennant",
          "Memahami target proyeksi berbasis pengukuran pola"
        ],
        content: [
          {
            h: "Pola Pembalikan",
            body: "Head & Shoulders terdiri dari tiga puncak dengan puncak tengah tertinggi (head), dikonfirmasi saat neckline ditembus. Double Top/Bottom terbentuk dari dua puncak/lembah setara — validitas meningkat jika disertai volume/momentum yang melemah pada puncak kedua."
          },
          {
            h: "Pola Kontinuasi",
            body: "Triangle (ascending/descending/symmetrical), Flag, dan Pennant umumnya menandakan jeda sementara sebelum tren berlanjut. Target proyeksi lazimnya diukur dari tinggi pola diproyeksikan dari titik breakout — ini heuristik, bukan hukum pasti."
          },
          {
            h: "Batasan Penting",
            body: "Pola chart bersifat probabilistik dan rentan terhadap bias konfirmasi (melihat pola yang 'ingin' dilihat). Selalu validasi dengan breakout yang disertai penutupan candle di luar level kunci, bukan sekadar tembus sesaat (wick)."
          }
        ],
        quiz: [
          { q: "Target proyeksi pola triangle biasanya diukur dari?", options: ["Waktu terbentuknya pola", "Tinggi pola dari titik breakout", "Jumlah candle", "Warna candle"], answer: 1 }
        ]
      },
      {
        id: "i4",
        title: "Price Action & Konfirmasi Multi-Timeframe",
        duration: "55 menit",
        objectives: [
          "Menggabungkan analisis top-down dari timeframe besar ke kecil",
          "Memahami konsep confluence (penumpukan sinyal)",
          "Menghindari sinyal kontradiktif antar-timeframe"
        ],
        content: [
          {
            h: "Analisis Top-Down",
            body: "Tentukan bias arah di timeframe lebih tinggi (mis. Daily/H4) terlebih dahulu, baru cari entry presisi di timeframe lebih rendah (mis. H1/M15) yang searah dengan bias tersebut. Trading melawan bias timeframe besar meningkatkan risiko signifikan."
          },
          {
            h: "Confluence",
            body: "Confluence terjadi ketika beberapa faktor independen (level S/R, pola candlestick, indikator, struktur tren) sama-sama menunjuk ke arah yang sama pada satu area harga. Semakin banyak faktor independen yang selaras, secara teori semakin kuat area tersebut — namun ini tetap probabilistik, bukan jaminan."
          }
        ],
        quiz: [
          { q: "Dalam analisis top-down, urutan yang benar adalah?", options: ["Timeframe kecil dulu, lalu besar", "Timeframe besar untuk bias, kecil untuk entry", "Hanya pakai satu timeframe", "Tidak ada urutan"], answer: 1 }
        ]
      },
      {
        id: "i5",
        title: "Money Management Lanjutan",
        duration: "45 menit",
        objectives: [
          "Memahami rasio Risk:Reward dan ekspektasi matematis",
          "Menghitung expectancy sebuah sistem trading",
          "Mengelola drawdown secara terstruktur"
        ],
        content: [
          {
            h: "Risk:Reward & Win Rate",
            body: "Sistem tidak harus punya win rate tinggi untuk profitable, selama Risk:Reward mendukung. Rumus expectancy = (Win Rate × Avg Win) − (Loss Rate × Avg Loss). Sistem dengan win rate 40% tapi R:R 1:3 bisa punya expectancy positif, sementara win rate 70% dengan R:R 1:0.3 bisa negatif."
          },
          {
            h: "Mengelola Drawdown",
            body: "Tetapkan batas drawdown maksimum (mis. 10-15% dari modal) sebagai titik berhenti trading sementara untuk evaluasi ulang sistem — bukan menambah risiko untuk 'balas dendam' (revenge trading)."
          }
        ],
        quiz: [
          { q: "Sistem win rate 40%, avg win 3R, avg loss 1R. Expectancy per trade?", options: ["+0.6R", "-0.6R", "0R", "+1.2R"], answer: 0 }
        ]
      }
    ]
  },
  advanced: {
    label: "Advanced",
    title: "Profesional & Validasi",
    tagline: "Menguji strategi secara ilmiah sebelum menggunakan modal riil",
    color: "var(--wick-bear)",
    classes: [
      {
        id: "a1",
        title: "Trading Plan & Psikologi Trading",
        duration: "45 menit",
        objectives: [
          "Menyusun trading plan tertulis dan terukur",
          "Mengenali bias psikologis umum (loss aversion, overconfidence)",
          "Membangun trading journal yang konsisten"
        ],
        content: [
          {
            h: "Komponen Trading Plan",
            body: "Trading plan minimal mencakup: kriteria entry objektif, aturan stop loss & take profit, ukuran posisi, dan kondisi pasar di mana strategi TIDAK digunakan. Tanpa plan tertulis, evaluasi hasil trading menjadi subjektif dan sulit diperbaiki."
          },
          {
            h: "Bias Psikologis Umum",
            body: "Loss aversion mendorong menahan posisi rugi terlalu lama (berharap balik modal) dan menutup posisi profit terlalu cepat. Overconfidence bias setelah rangkaian profit sering mendorong pelanggaran risk management sendiri."
          }
        ],
        quiz: [
          { q: "Trading plan yang baik harus mencakup?", options: ["Hanya target profit", "Kriteria entry, exit, dan kondisi untuk TIDAK trading", "Prediksi harga pasti", "Testimoni trader lain"], answer: 1 }
        ]
      },
      {
        id: "a2",
        title: "Metodologi Backtesting yang Valid",
        duration: "60 menit",
        objectives: [
          "Memahami perbedaan backtest valid vs bias",
          "Mengenali overfitting, look-ahead bias, dan survivorship bias",
          "Menyusun kerangka pengujian strategi yang jujur"
        ],
        content: [
          {
            h: "Kenapa Banyak 'Bukti Profit' Itu Menyesatkan",
            body: "Klaim strategi 'sudah terbukti profit tinggi' yang beredar di internet sering berasal dari: (1) cherry-picking periode data yang kebetulan menguntungkan, (2) overfitting — parameter dioptimalkan pas-pasan mengikuti data historis spesifik sehingga gagal di data baru, (3) tidak memperhitungkan spread/slippage/komisi riil, (4) look-ahead bias — memakai informasi yang sebenarnya belum tersedia saat sinyal muncul."
          },
          {
            h: "Kerangka Backtest yang Jujur",
            body: "Backtest yang valid: gunakan data out-of-sample (data yang TIDAK dipakai saat menyusun strategi), sertakan biaya transaksi riil, uji di berbagai kondisi pasar (trending & ranging), dan laporkan metrik lengkap — bukan hanya total profit, tapi juga max drawdown, profit factor, dan jumlah sampel transaksi (sampel kecil = tidak signifikan secara statistik)."
          },
          {
            h: "Praktik di Modul Ini",
            body: "Gunakan tool Backtest di menu 'Validasi Strategi' pada aplikasi ini. Tool tersebut menghitung metrik langsung dari data historis yang ANDA input — sehingga hasilnya transparan dan bisa direplikasi, bukan angka klaim pihak lain yang tidak bisa diverifikasi."
          }
        ],
        quiz: [
          { q: "Overfitting terjadi ketika?", options: ["Strategi diuji di banyak data", "Parameter terlalu disesuaikan ke data historis spesifik", "Stop loss digunakan", "Sample size besar"], answer: 1 }
        ]
      },
      {
        id: "a3",
        title: "Studi Kasus: Menguji Strategi MA Crossover",
        duration: "50 menit",
        objectives: [
          "Mempraktikkan backtest strategi MA crossover dengan data nyata",
          "Menginterpretasikan hasil metrik secara kritis",
          "Memahami bahwa hasil backtest historis ≠ jaminan hasil masa depan"
        ],
        content: [
          {
            h: "Langkah Praktik",
            body: "Buka tab 'Validasi Strategi', masukkan data historis OHLC (format CSV: Date,Open,High,Low,Close) dari pasangan mata uang & timeframe pilihan Anda, atur parameter MA cepat/lambat, lalu jalankan backtest."
          },
          {
            h: "Cara Membaca Hasil",
            body: "Perhatikan bukan hanya Total Return, tapi Profit Factor (>1 berarti total profit melebihi total loss), Max Drawdown (seberapa dalam penurunan ekuitas terparah), dan jumlah transaksi (di bawah ~30 sampel, kesimpulan statistik lemah)."
          },
          {
            h: "Disclaimer Penting",
            body: "Performa historis tidak menjamin performa masa depan. Pasar berubah rezim (volatilitas, likuiditas, sentimen), sehingga strategi yang bekerja baik di data lampau bisa gagal di kondisi mendatang. Backtest adalah alat SELEKSI AWAL untuk membuang strategi yang jelas tidak masuk akal — bukan alat prediksi."
          }
        ],
        quiz: [
          { q: "Profit Factor > 1 berarti?", options: ["Semua transaksi profit", "Total profit melebihi total loss", "Win rate 100%", "Tidak ada drawdown"], answer: 1 }
        ]
      },
      {
        id: "a4",
        title: "Risk of Ruin & Portfolio Heat",
        duration: "45 menit",
        objectives: [
          "Memahami konsep risk of ruin",
          "Menghitung portfolio heat saat multiple posisi terbuka",
          "Menyesuaikan ukuran posisi saat korelasi antar pair tinggi"
        ],
        content: [
          {
            h: "Risk of Ruin",
            body: "Risk of ruin adalah probabilitas kehilangan modal secara signifikan berdasarkan win rate, R:R, dan ukuran risiko per transaksi. Menaikkan risiko per transaksi dari 1% ke 5% dapat melipatgandakan risk of ruin secara non-linear, bukan sekadar 5x lipat."
          },
          {
            h: "Portfolio Heat",
            body: "Jika membuka beberapa posisi bersamaan (mis. EUR/USD dan GBP/USD yang berkorelasi tinggi), risiko gabungan (portfolio heat) bisa jauh lebih besar dari jumlah risiko per posisi individual karena pergerakannya cenderung searah."
          }
        ],
        quiz: [
          { q: "Membuka posisi di pair yang berkorelasi tinggi secara bersamaan akan?", options: ["Mengurangi risiko total", "Meningkatkan portfolio heat", "Tidak berpengaruh", "Selalu menguntungkan"], answer: 1 }
        ]
      },
      {
        id: "a5",
        title: "Trading Journal & Continuous Improvement",
        duration: "40 menit",
        objectives: [
          "Menyusun format trading journal yang informatif",
          "Melakukan review periodik berbasis data, bukan perasaan",
          "Menentukan kapan strategi perlu direvisi vs dihentikan"
        ],
        content: [
          {
            h: "Format Journal Minimal",
            body: "Tanggal, pair, alasan entry (sesuai kriteria plan), ukuran posisi, hasil (R multiple), dan catatan kualitatif (apakah eksekusi sesuai plan atau melenceng karena emosi)."
          },
          {
            h: "Review Berbasis Data",
            body: "Setelah minimal 30-50 transaksi tercatat, evaluasi expectancy, profit factor, dan konsistensi eksekusi. Jika hasil negatif tapi eksekusi telah sesuai plan, masalah ada di strategi. Jika eksekusi sering melenceng dari plan, masalah ada di disiplin — solusinya berbeda untuk masing-masing kasus."
          }
        ],
        quiz: [
          { q: "Jika hasil trading negatif namun eksekusi selalu sesuai plan, kemungkinan besar masalah ada di?", options: ["Disiplin trader", "Strategi itu sendiri", "Broker", "Waktu tidur"], answer: 1 }
        ]
      }
    ]
  }
};
