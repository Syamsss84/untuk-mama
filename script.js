/* =====================================================
   HADIAH UNTUK MAMA — dari Syamsul, Caca, Leman, Shazfa

   BAGIAN 1  : semua teks yang boleh diedit
   BAGIAN 2+ : mesin website, tidak perlu disentuh
   ===================================================== */
"use strict";

/* =====================================================
   BAGIAN 1. TEKS YANG BOLEH DIEDIT
   ===================================================== */

const PEMBUKA =
  "Ada sesuatu yang ingin aku tunjukkan kepada Mama. " +
  "Tapi sebelum itu, Mama harus menjawab beberapa pertanyaan penting dulu ya!";

// Muncul hanya kalau dibuka tanggal 23–31 Desember. Kosongkan ("") kalau tidak mau.
const CANDAAN_TELAT =
  "Iya Ma, Hari Ibunya tanggal 22. Websitenya telat, tapi sayangnya tepat waktu.";

// Kalau Mama tidak sabar dan menyentuh kotak hadiah
const OMELAN_KADO = [
  "Eits! Belum boleh dibuka, Ma.",
  "Sabar, Ma. Katanya sabar itu disayang Tuhan.",
  "Ma, geli.",
  "Ini kado, bukan tutup panci.",
  "Isinya bukan uang, Ma. Maaf ya.",
  "Oke, Mama menang. Pencet tombol di bawah."
];

// Pertanyaan pemanasan. Format pilihan: ["teks tombol", "reaksi lucu"]
const PERTANYAAN = [
  {
    soal: "Apa yang paling Mama butuhkan setelah hari yang melelahkan?",
    pilihan: [
      ["Rebahan tanpa ada yang teriak “Maaaa!”", "Dicatat. Rekor terlama sejauh ini: empat menit."],
      ["Dipijat anak-anak", "Siap! Durasi pijat 45 detik, setelah itu tangan kami tiba-tiba pegal."],
      ["Teh hangat dan rumah yang hening", "Teh hangat: ada. Rumah hening: stok kosong sejak anak pertama lahir."],
      ["Semuanya. Sekarang juga.", "Baik, Ma. Pesanan diteruskan ke anak yang paling dekat dengan dapur."]
    ]
  },
  {
    soal: "Siapa yang paling sering membuat rumah ramai?",
    pilihan: [
      ["Caca", "Caca resmi jadi tersangka. Syamsul, seperti biasa, tidak tahu apa-apa."],
      ["Leman", "Leman dipanggil untuk dimintai keterangan. Syamsul ikut prihatin."],
      ["Shazfa", "Shazfa diminta tetap tenang. Syamsul siap jadi saksi yang memberatkan."],
      ["Syamsul", "Maaf, jawaban ini hilang tertiup angin. Kami tulis: kucing tetangga."]
    ]
  },
  {
    soal: "Barang hilang. Satu rumah sudah cari dua jam. Begitu Mama yang cari…",
    pilihan: [
      ["Tiga detik ketemu", "Di tempat yang sudah kami cek sepuluh kali. Itu ilmu apa sih, Ma?"],
      ["Ketemu, plus ceramah 20 menit", "Barangnya kembali. Harga diri kami belum."],
      ["“Awas ya kalau Mama cari terus ketemu!”", "Kalimat paling menyeramkan se-Indonesia. Dan selalu ketemu."]
    ]
  },
  {
    soal: "Kalau Mama bilang “terserah”, artinya…",
    pilihan: [
      ["Ya terserah, bebas", "Hahaha. Mama lucu. Kami hampir percaya."],
      ["Tebak, dan jangan sampai salah", "Sudah kami tebak 14 kali. Salah semua."],
      ["Siap-siap, sebentar lagi ada ceramah", "Kami sudah duduk rapi, Ma. HP juga sudah ditaruh."]
    ]
  },
  {
    soal: "Siapa superhero dalam keluarga?",
    pilihan: [
      ["Mama", "Benar! Dan ini satu-satunya soal yang tidak kami curangi."],
      ["Mama, tapi pakai daster", "Jubahnya motif bunga. Kekuatannya: masak sambil ngomel sambil angkat jemuran."],
      ["Siapa lagi kalau bukan Mama", "Betul. Pilihannya memang sengaja kami buat begitu."],
      ["Syamsul", "Sabar, Ma. Bagian Syamsul ada di soal berikutnya."]
    ]
  }
];

// Layar "yakin?" makin lama makin panik. {nama} diganti nama yang dipilih Mama.
const KONFIRMASI = [
  ["Mama yakin? 🤨", "Sepertinya Mama salah pencet. Coba pikirkan sekali lagi!"],
  ["Mama yakin seyakin-yakinnya? 😳", "{nama}? Sebentar, kami cek dulu… hmm, tidak ada di daftar kesayangan."],
  ["Kacamatanya dipakai dulu, Ma 👓", "Yang benar huruf depannya S, belakangnya L. Tombolnya juga sudah kami besarkan."],
  ["Panitia mulai keringat dingin 😰", "Ketua panitia, saksi, dan pengawasnya semua bernama Syamsul. Kebetulan saja."],
  ["Ini peringatan terakhir, Ma 🚨", "Sekali lagi pilih {nama}, tombolnya kami sita."]
];

// Setelah Mama tekan "Yakin dong!"
const HITUNG_ULANG = [
  "Suara untuk {nama} tertukar jadi Syamsul. Maklum, kurirnya Syamsul.",
  "Suara untuk {nama} dimakan kambing. Kambingnya milik Syamsul.",
  "Surat suara {nama} tidak sah karena kurang ada tulisan Syamsul-nya.",
  "Listrik padam sebentar. Waktu nyala lagi, Syamsul unggul.",
  "Tombol {nama} dan kawan-kawan resmi disita. Terima kasih atas pengertiannya."
];

// Tulisan di halaman pemilu untuk tiap percobaan
const TAHAP = [
  { sub: "Pemilu jujur, adil, dan diawasi langsung oleh Syamsul.", syamsul: "No. 1, pilihan panitia", lawan: ["Calon No. 2", "Calon No. 3", "Calon No. 4"] },
  { sub: "Tidak ada yang berubah kok, Ma. Perasaan Mama saja.", syamsul: "Paling rajin (sumber: Syamsul)", lawan: ["cadangan", "cadangan", "cadangan"] },
  { sub: "Yang kuning, Ma. Yang kuning.", syamsul: "Didukung 4 dari 4 Syamsul", lawan: ["kok sempit", "tolong", "sinyal lemah"] },
  { sub: "Sekadar mengingatkan: ada tombol besar di layar.", syamsul: "Yang INI, Ma!", lawan: ["", "", ""] },
  { sub: "", syamsul: "Pencet saja, Ma. Tidak menggigit.", lawan: ["", "", ""] },
  { sub: "ANAK KESAYANGAN MAMA ADALAH SYAMSUL!", syamsul: "Pencet di mana saja, sama saja", lawan: ["", "", ""] }
];
const JUDUL_PEMILU = "Siapa anak kesayangan Mama?";
const JUDUL_TERAKHIR = "MAAF MA, SISTEM SUDAH MEMUTUSKAN! 🤣";

const KILAS_BERITA = [
  "Syamsul unggul 100% sebelum pemungutan suara dimulai",
  "Caca, Leman, dan Shazfa diminta tetap tenang",
  "Pengamat: “Hasilnya sudah jelas,” kata Syamsul, pengamat",
  "Panitia membantah ada kecurangan, lalu lari",
  "Harga cabai naik, Mama diminta jangan panik"
];

const UCAPAN_MENANG = {
  langsung: "Sekali pencet, tanpa ragu. Terima kasih atas kejujurannya, Ma. 😎",
  berjuang: "Akhirnya Mama jujur juga, setelah {n} kali khilaf.",
  dipaksa: "Suara bulat, menang mutlak! Pilihannya memang tinggal satu."
};

const TEKS_AMPLOP = "Untuk Mama, dengan cinta yang tidak terhingga. ❤️";

// FOTO: ganti file di folder assets dengan nama yang sama
const FOTO = {
  mama:     { file: "assets/foto-mama.jpg",     keterangan: "Mama, bunga paling cantik di rumah", alt: "Foto Mama" },
  keluarga: { file: "assets/foto-keluarga.jpg", keterangan: "Kami, sumber pusingnya Mama",         alt: "Foto Mama dan keluarga" }
};

// SURAT: satu baris = satu paragraf
const SURAT = [
  "Untuk Mama tersayang,",
  "Selamat Hari Ibu, Ma. ❤️",
  "Terima kasih sudah menjadi rumah untuk kami pulang, tempat kami bercerita, dan orang yang selalu berusaha memberikan yang terbaik untuk keluarga.",
  "Maaf kalau kami berempat kadang membuat Mama pusing, ramai, atau harus mengulang nasihat yang sama berkali-kali.",
  "Kami mungkin belum selalu bisa menunjukkan rasa sayang dengan sempurna, tetapi kami sangat bersyukur punya Mama.",
  "Semoga Mama selalu sehat, bahagia, panjang umur, dan dikelilingi hal-hal baik.",
  "Terima kasih untuk semua doa, kesabaran, perhatian, dan cinta Mama yang tidak pernah habis.",
  "Dengan penuh cinta,",
  "Syamsul, Caca, Leman, dan Shazfa. ❤️"
];

const PENUTUP = "Soal pemilu tadi, kami sebenarnya sudah tahu jawabannya. Sayang Mama dari dulu dibagi rata untuk kami berempat.";
const PENUTUP_KECIL = "(Tapi piala kemenangannya tetap disimpan Syamsul.)";

/* =====================================================
   BAGIAN 2. ALAT BANTU
   ===================================================== */
const $ = (id) => document.getElementById(id);
const tunggu = (ms) => new Promise((selesai) => setTimeout(selesai, ms));
const isiNama = (teks, nama) => teks.replaceAll("{nama}", nama);
const animasiMati = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Gambar bunga berwajah ----------
   Syamsul = bunga matahari, karena "syams" artinya matahari. */
const BUNGA = {
  Syamsul: { kelopak: 14, rx: 8.5,  ry: 19, jarak: 29, warna: "#ffb300", warna2: "#ffd65c", muka: "#fff0b8", kartu: "#ffd65c" },
  Caca:    { kelopak: 6,  rx: 14,   ry: 16, jarak: 27, warna: "#ee6f96", muka: "#ffe3ec", kartu: "#ffb3c9" },
  Leman:   { kelopak: 8,  rx: 10,   ry: 17, jarak: 28, warna: "#9271d9", muka: "#eee4ff", kartu: "#c9b2f2" },
  Shazfa:  { kelopak: 10, rx: 8,    ry: 18, jarak: 28, warna: "#ffffff", muka: "#ffd98a", kartu: "#ffc7a3" },
  Mama:    { kelopak: 12, rx: 11,   ry: 18, jarak: 29, warna: "#c93765", warna2: "#ee7fa1", muka: "#ffe3ec", kartu: "#fff" }
};

function wajah(ekspresi) {
  const t = "#4a2244";
  const pipi = '<circle cx="36" cy="56" r="4" fill="#f0527f" opacity=".4"/><circle cx="64" cy="56" r="4" fill="#f0527f" opacity=".4"/>';
  const mata = (r) => `<circle cx="42" cy="48" r="${r}" fill="${t}"/><circle cx="58" cy="48" r="${r}" fill="${t}"/>`;
  const garis = (d) => `<path d="${d}" fill="none" stroke="${t}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  switch (ekspresi) {
    case "cemas":
      return pipi + mata(2.6) + garis("M37 42 L43 39.5 M63 42 L57 39.5 M43 60 Q46.5 56 50 60 T57 60") +
        '<path d="M69 38 q5 7 0 9 q-5 -2 0 -9Z" fill="#7cc4f2"/>';
    case "curiga":
      return pipi + mata(3) + garis("M36 40 L46 43 M54 39 L64 36 M44 60 L57 57");
    case "keren":
      return pipi + `<path d="M32 43 H68 V47 Q66 55 59 55 Q52 55 51 47 H49 Q48 55 41 55 Q34 55 32 47Z" fill="${t}"/><path d="M37 46 l4 4 M56 46 l4 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` +
        garis("M43 60 Q51 66 58 58");
    case "terharu":
      return pipi + garis("M37 49 Q42 44 46 49 M54 49 Q58 44 63 49 M43 57 Q50 64 57 57");
    default:
      return pipi + mata(3) + garis("M42 56 Q50 65 58 56");
  }
}

function bunga(nama, { ekspresi = "senang", mahkota = false, tangkai = false } = {}) {
  const b = BUNGA[nama];
  const lapis = (warna, geser, skala) => Array.from({ length: b.kelopak }, (_, i) =>
    `<ellipse cx="50" cy="${50 - b.jarak * skala}" rx="${b.rx}" ry="${b.ry * skala}" fill="${warna}" transform="rotate(${(360 / b.kelopak) * (i + geser)} 50 50)"/>`
  ).join("");
  const kelopak = b.warna2
    ? lapis(b.warna, 0.5, 1) + lapis(b.warna2, 0, 0.9)
    : lapis(b.warna, 0, 1);
  return `<svg viewBox="0 ${mahkota ? -14 : 0} 100 ${tangkai ? 150 : mahkota ? 114 : 100}" aria-hidden="true">
    ${tangkai ? '<path d="M50 80 Q46 115 50 150" fill="none" stroke="#6fae6b" stroke-width="5" stroke-linecap="round"/><path d="M49 126 Q28 122 26 106 Q46 106 49 126Z M49 134 Q70 130 73 114 Q52 115 49 134Z" fill="#83c17c"/>' : ""}
    <g class="rotasi">${kelopak}</g>
    <circle cx="50" cy="50" r="23" fill="${b.muka}"/>
    ${wajah(ekspresi)}
    ${mahkota ? '<path d="M32 28 L28 4 L41 15 L50 -6 L59 15 L72 4 L68 28 Q50 22 32 28Z" fill="#c93765"/><circle cx="50" cy="-6" r="3.6" fill="#fff"/><circle cx="28" cy="4" r="3" fill="#fff"/><circle cx="72" cy="4" r="3" fill="#fff"/>' : ""}
  </svg>`;
}

/* ---------- Efek mengetik ----------
   Emoji dan spasi aman karena teks dipecah per karakter utuh. */
let nomorKetik = 0;
async function ketik(elemen, teks, jeda = 32) {
  const nomor = ++nomorKetik;
  elemen.textContent = "";
  elemen.setAttribute("aria-label", teks);
  const huruf = [];
  teks.split(" ").forEach((kata, i) => {
    if (i) elemen.append(" ");
    const bungkus = document.createElement("span");
    bungkus.style.display = "inline-block";
    bungkus.setAttribute("aria-hidden", "true");
    // "❤️" terdiri dari dua kode, jadi jangan dipecah
    const potongan = /\p{Extended_Pictographic}/u.test(kata) ? [kata] : [...kata];
    potongan.forEach((h) => {
      const s = document.createElement("span");
      s.className = "huruf";
      s.textContent = h;
      bungkus.append(s);
      huruf.push(s);
    });
    elemen.append(bungkus);
  });
  for (const s of huruf) {
    if (nomor !== nomorKetik || animasiMati) break;
    s.classList.add("tampil");
    await tunggu(jeda);
  }
  huruf.forEach((s) => s.classList.add("tampil"));
}

/* ---------- Kabar singkat di atas layar ---------- */
let waktuKabar;
function kabar(teks) {
  $("kabar").textContent = teks;
  $("kabar").classList.add("muncul");
  clearTimeout(waktuKabar);
  waktuKabar = setTimeout(() => $("kabar").classList.remove("muncul"), 3200);
}

/* ---------- Pindah halaman ---------- */
let sedangPindah = false;
async function pindah(id, siapkan) {
  if (sedangPindah) return false;
  sedangPindah = true;
  $("kabar").classList.remove("muncul");
  const lama = document.querySelector(".layar:not([hidden])");
  lama.classList.add("keluar");
  await tunggu(animasiMati ? 0 : 300);
  lama.hidden = true;
  lama.classList.remove("keluar");
  if (siapkan) siapkan();
  $(id).hidden = false;
  window.scrollTo(0, 0);
  const judul = $(id).querySelector("h1, h2");
  if (judul) judul.focus({ preventScroll: true });
  sedangPindah = false;
  return true;
}

/* =====================================================
   BAGIAN 3. SUARA
   ===================================================== */
const musik = $("musik");
let musikRusak = false;

musik.volume = 0.55;
musik.addEventListener("error", () => { musikRusak = true; });
["play", "pause"].forEach((kejadian) => musik.addEventListener(kejadian, () => {
  const main = !musik.paused;
  $("tombol-musik").setAttribute("aria-pressed", main);
  $("tombol-musik").setAttribute("aria-label", main ? "Jeda musik" : "Putar musik");
  $("musik-label").textContent = main ? "Jeda" : "Musik";
}));

// Selalu dipanggil dari sentuhan Mama, jadi tidak melanggar aturan autoplay
async function putarMusik(kasihTahu) {
  try {
    if (musikRusak) throw new Error("file musik tidak ada");
    await musik.play();
  } catch {
    if (kasihTahu) kabar("Musiknya belum ada, Ma. Sementara Syamsul nyanyi dulu ya.");
  }
}
$("tombol-musik").addEventListener("click", () => {
  if (musik.paused) putarMusik(true); else musik.pause();
});

// Efek suara kecil dibuat langsung oleh browser, tanpa file tambahan
let audio;
function bunyi(jenis) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const nada = (dari, ke, mulai, lama, tipe = "sine", keras = 0.12) => {
      const t = audio.currentTime + mulai;
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = tipe;
      o.frequency.setValueAtTime(dari, t);
      o.frequency.exponentialRampToValueAtTime(ke, t + lama);
      g.gain.setValueAtTime(keras, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + lama);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + lama);
    };
    if (jenis === "pop") nada(420, 760, 0, 0.1);
    if (jenis === "tetot") { nada(330, 320, 0, 0.18, "triangle"); nada(233, 215, 0.2, 0.4, "triangle"); }
    if (jenis === "boing") { nada(150, 620, 0, 0.2); nada(620, 240, 0.2, 0.16); nada(240, 480, 0.36, 0.2, "sine", 0.07); }
    if (jenis === "menang") [523, 659, 784, 1047].forEach((f, i) => nada(f, f, i * 0.12, i === 3 ? 0.6 : 0.2, "triangle"));
  } catch { /* tanpa suara pun website tetap jalan */ }
}

/* =====================================================
   BAGIAN 4. HATI, KELOPAK, KILAU, DAN CONFETTI
   ===================================================== */
const latar = $("kanvas-latar");
const depan = $("kanvas-depan");
const kuasLatar = latar.getContext("2d");
const kuasDepan = depan.getContext("2d");
let lebar = 0, tinggi = 0;
let hiasan = [], confetti = [];

function ukurKanvas() {
  const rapat = Math.min(devicePixelRatio || 1, 2);
  lebar = innerWidth;
  tinggi = innerHeight;
  [[latar, kuasLatar], [depan, kuasDepan]].forEach(([k, c]) => {
    k.width = lebar * rapat;
    k.height = tinggi * rapat;
    c.setTransform(rapat, 0, 0, rapat, 0, 0);
  });
  const jumlah = lebar < 600 ? 18 : 32;
  hiasan = Array.from({ length: jumlah }, (_, i) => hiasanBaru(["hati", "kelopak", "kilau"][i % 3], true));
}
const acak = (a, b) => a + Math.random() * (b - a);

function hiasanBaru(jenis, awal) {
  const naik = jenis === "hati";
  return {
    jenis,
    x: acak(0, lebar),
    y: awal ? acak(0, tinggi) : naik ? tinggi + 30 : -30,
    ukuran: jenis === "kilau" ? acak(4, 9) : acak(8, 17),
    laju: naik ? -acak(12, 28) : jenis === "kelopak" ? acak(18, 36) : 0,
    fase: acak(0, 6.28),
    putar: acak(0, 6.28),
    warna: { hati: ["#f58fb0", "#ee6f96", "#c9a9ef"], kelopak: ["#ffffff", "#f7a3bd", "#d1b8f5"], kilau: ["#ffffff", "#ffe08a"] }[jenis][Math.floor(Math.random() * 2)]
  };
}

function bentuk(c, jenis, u) {
  c.beginPath();
  if (jenis === "hati") {
    c.moveTo(0, u * 0.9);
    c.bezierCurveTo(-u * 1.6, -u * 0.2, -u * 0.8, -u * 1.3, 0, -u * 0.45);
    c.bezierCurveTo(u * 0.8, -u * 1.3, u * 1.6, -u * 0.2, 0, u * 0.9);
  } else if (jenis === "kelopak") {
    c.ellipse(0, 0, u * 0.5, u, 0, 0, 6.29);
  } else if (jenis === "kilau") {
    c.moveTo(0, -u); c.quadraticCurveTo(0, 0, u, 0); c.quadraticCurveTo(0, 0, 0, u);
    c.quadraticCurveTo(0, 0, -u, 0); c.quadraticCurveTo(0, 0, 0, -u);
  } else {
    c.rect(-u * 0.5, -u * 0.3, u, u * 0.6);
  }
  c.fill();
}

function sebarConfetti(jumlah = 130) {
  if (animasiMati) return;
  const warna = ["#ffc531", "#ee6f96", "#b79be8", "#ffffff", "#c93765"];
  for (let i = 0; i < jumlah; i++) {
    const kiri = i % 2;
    confetti.push({
      jenis: ["hati", "kelopak", "kertas", "kertas"][i % 4],
      x: kiri ? 0 : lebar, y: tinggi * 0.75,
      vx: (kiri ? 1 : -1) * acak(0.1, 0.95) * Math.max(lebar, 420), vy: -acak(0.6, 1.35) * tinggi,
      ukuran: acak(5, 11), putar: acak(0, 6), pv: acak(-7, 7), warna: warna[i % warna.length], umur: 0
    });
  }
}

let waktuLalu = 0, depanKotor = false;
function gambar(kini) {
  const dt = Math.min((kini - waktuLalu) / 1000, 0.05);
  waktuLalu = kini;
  kuasLatar.clearRect(0, 0, lebar, tinggi);
  hiasan.forEach((h, i) => {
    h.fase += dt;
    h.y += h.laju * dt;
    if (h.y < -40 || h.y > tinggi + 40) h = hiasan[i] = hiasanBaru(h.jenis, false);
    kuasLatar.save();
    kuasLatar.translate(h.x + Math.sin(h.fase) * 16, h.y);
    kuasLatar.rotate(h.jenis === "kelopak" ? h.putar + h.fase * 0.6 : h.jenis === "hati" ? Math.sin(h.fase) * 0.25 : 0);
    kuasLatar.globalAlpha = h.jenis === "kilau" ? Math.abs(Math.sin(h.fase * 1.4)) : 0.75;
    kuasLatar.fillStyle = h.warna;
    bentuk(kuasLatar, h.jenis, h.ukuran);
    kuasLatar.restore();
  });
  if (confetti.length || depanKotor) {
    kuasDepan.clearRect(0, 0, lebar, tinggi);
    depanKotor = confetti.length > 0;
    confetti = confetti.filter((k) => k.y < tinggi + 40 && k.umur < 7);
    confetti.forEach((k) => {
      k.umur += dt;
      k.vy += tinggi * 1.1 * dt;
      k.vx *= 1 - 1.1 * dt;
      k.vy = Math.min(k.vy, 190);
      k.x += k.vx * dt; k.y += k.vy * dt; k.putar += k.pv * dt;
      kuasDepan.save();
      kuasDepan.translate(k.x, k.y);
      kuasDepan.rotate(k.putar);
      kuasDepan.fillStyle = k.warna;
      bentuk(kuasDepan, k.jenis, k.ukuran);
      kuasDepan.restore();
    });
  }
  if (!animasiMati) requestAnimationFrame(gambar);
}
ukurKanvas();
let lebarLalu = innerWidth;
addEventListener("resize", () => {
  // Di HP, bilah alamat yang muncul/hilang juga memicu resize; abaikan yang itu
  if (innerWidth === lebarLalu && Math.abs(innerHeight - tinggi) < 130) return;
  lebarLalu = innerWidth;
  ukurKanvas();
  if (animasiMati) gambar(0);
});
requestAnimationFrame(gambar);

/* =====================================================
   BAGIAN 5. HALAMAN 1 — PEMBUKA
   ===================================================== */
let sentuhanKado = 0, waktuBalon;
$("kado").addEventListener("click", () => {
  bunyi("boing");
  $("kado-balon").textContent = OMELAN_KADO[Math.min(sentuhanKado++, OMELAN_KADO.length - 1)];
  $("kado-balon").classList.add("muncul");
  $("kado").classList.remove("kaget");
  void $("kado").offsetWidth; // mengulang animasi dari awal
  $("kado").classList.add("kaget");
  clearTimeout(waktuBalon);
  waktuBalon = setTimeout(() => $("kado-balon").classList.remove("muncul"), 2600);
});
$("kado").addEventListener("animationend", (e) => {
  if (e.animationName === "kaget") $("kado").classList.remove("kaget");
});

const hariIni = new Date();
if (CANDAAN_TELAT && hariIni.getMonth() === 11 && hariIni.getDate() > 22) {
  $("catatan-telat").textContent = CANDAAN_TELAT;
  $("catatan-telat").hidden = false;
}

$("tombol-mulai").addEventListener("click", () => {
  bunyi("pop");
  nomorSoal = 0;
  pindah("layar-kuis", tampilkanSoal);
});

/* =====================================================
   BAGIAN 6. HALAMAN 2 — KUIS
   ===================================================== */
let nomorSoal = 0;

function tampilkanSoal() {
  const { soal, pilihan } = PERTANYAAN[nomorSoal];
  const nama = ["Caca", "Leman", "Shazfa", "Mama", "Syamsul"];
  $("progres").setAttribute("aria-label", `Pertanyaan ${nomorSoal + 1} dari ${PERTANYAAN.length + 1}`);
  $("progres").innerHTML = Array.from({ length: PERTANYAAN.length + 1 }, (_, i) =>
    bunga(nama[i % nama.length]).replace("<svg", `<svg class="${i <= nomorSoal ? "mekar" : ""}"`)).join("");

  $("soal-teks").textContent = soal;
  $("soal-reaksi").hidden = true;
  $("soal-pilihan").replaceChildren(...pilihan.map(([teks, reaksi]) => {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "opsi";
    tombol.textContent = teks;
    tombol.addEventListener("click", () => jawab(tombol, reaksi));
    return tombol;
  }));
  $("kartu-soal").classList.remove("ganti");
  void $("kartu-soal").offsetWidth;
  $("kartu-soal").classList.add("ganti");
}

function jawab(tombol, reaksi) {
  bunyi("pop");
  document.querySelectorAll(".opsi").forEach((o) => { o.disabled = true; });
  tombol.classList.add("dipilih");
  $("reaksi-teks").textContent = reaksi;
  $("tombol-lanjut").textContent = nomorSoal === PERTANYAAN.length - 1 ? "Ke soal paling penting" : "Lanjut";
  $("soal-reaksi").hidden = false;
  $("tombol-lanjut").focus({ preventScroll: true });
  $("soal-reaksi").scrollIntoView({ block: "nearest", behavior: animasiMati ? "auto" : "smooth" });
}

$("tombol-lanjut").addEventListener("click", () => {
  if (sedangPindah) return;
  bunyi("pop");
  if (nomorSoal < PERTANYAAN.length - 1) {
    nomorSoal++;
    tampilkanSoal();
    window.scrollTo(0, 0);
    $("soal-teks").focus({ preventScroll: true });
  } else {
    percobaan = 0;
    pindah("layar-pemilu", () => tampilkanPemilu(0));
  }
});

/* =====================================================
   BAGIAN 7. HALAMAN 3 & 4 — PEMILU YANG SANGAT ADIL
   ===================================================== */
const LAWAN = ["Caca", "Leman", "Shazfa"];
let percobaan = 0;      // berapa kali Mama bersikeras memilih yang lain
let pilihanMama = "";

// Posisi kartu dalam persen arena: [kiri, atas, lebar, tinggi]
const DENAH = [
  { syamsul: [0, 0, 49, 49],     lawan: [[51, 0, 49, 49], [0, 51, 49, 49], [51, 51, 49, 49]] },
  { syamsul: [0, 0, 100, 57],    lawan: [[0, 59, 32, 41], [34, 59, 32, 41], [68, 59, 32, 41]] },
  { syamsul: [0, 0, 100, 73],    lawan: [[4, 75, 27, 25], [36.5, 75, 27, 25], [69, 75, 27, 25]] },
  { syamsul: [0, 0, 100, 86],    lawan: [[14, 88, 20, 12], [40, 88, 20, 12], [66, 88, 20, 12]] },
  { syamsul: [0, 0, 100, 93.5],  lawan: [[22, 94.5, 16, 5.5], [42, 94.5, 16, 5.5], [62, 94.5, 16, 5.5]] },
  { syamsul: [0, 0, 100, 100],   lawan: [[30, 100, 8, 0], [46, 100, 8, 0], [62, 100, 8, 0]] }
];

["Syamsul", ...LAWAN].forEach((nama) => {
  const kartu = document.createElement("button");
  kartu.type = "button";
  kartu.dataset.nama = nama;
  kartu.className = "calon " + (nama === "Syamsul" ? "calon-syamsul" : "calon-lawan");
  kartu.style.setProperty("--warna", BUNGA[nama].kartu);
  kartu.innerHTML = '<span class="calon-isi"><span class="calon-gambar" style="display:contents"></span><span class="calon-nama"></span><span class="calon-slogan"></span></span>';
  kartu.addEventListener("click", () => pilihAnak(nama));
  $("arena").append(kartu);
});

$("berita-teks").textContent = KILAS_BERITA.join("   ✿   ");

function tampilkanPemilu(tahap) {
  tahap = Math.min(tahap, DENAH.length - 1);
  const isi = TAHAP[tahap];
  $("layar-pemilu").dataset.tahap = tahap;
  $("pemilu-judul").textContent = tahap === 5 ? JUDUL_TERAKHIR : JUDUL_PEMILU;
  $("pemilu-sub").textContent = isi.sub;

  document.querySelectorAll(".calon").forEach((kartu) => {
    const nama = kartu.dataset.nama;
    const urutan = LAWAN.indexOf(nama);
    const syamsul = urutan < 0;
    const [x, y, l, t] = syamsul ? DENAH[tahap].syamsul : DENAH[tahap].lawan[urutan];
    kartu.style.setProperty("--x", x + "%");
    kartu.style.setProperty("--y", y + "%");
    kartu.style.setProperty("--l", l + "%");
    kartu.style.setProperty("--t", t + "%");
    kartu.disabled = !syamsul && tahap === 5;

    kartu.querySelector(".calon-gambar").innerHTML = syamsul
      ? bunga(nama, { ekspresi: tahap >= 2 ? "keren" : "senang", mahkota: tahap >= 3 })
      : bunga(nama, { ekspresi: tahap ? "cemas" : "senang" });
    kartu.querySelector(".calon-nama").textContent = syamsul && tahap >= 4 ? "SYAMSUL" : nama;
    kartu.querySelector(".calon-slogan").textContent = syamsul ? isi.syamsul : isi.lawan[urutan];
  });
}

function pilihAnak(nama) {
  if (sedangPindah) return;
  if (nama === "Syamsul") {
    bunyi("menang");
    pindah("layar-menang", tampilkanKemenangan);
    sebarConfetti(90);
    return;
  }
  bunyi("tetot");
  pilihanMama = nama;
  const [judul, teks] = KONFIRMASI[Math.min(percobaan, KONFIRMASI.length - 1)];
  pindah("layar-yakin", () => {
    $("yakin-judul").textContent = judul;
    $("yakin-teks").textContent = isiNama(teks, nama);
    $("yakin-bunga").innerHTML = bunga("Syamsul", { ekspresi: percobaan >= 3 ? "cemas" : "curiga" }) + bunga(nama, { ekspresi: "cemas" });
  });
}

$("tombol-coba").addEventListener("click", async () => {
  bunyi("pop");
  if (await pindah("layar-pemilu", () => tampilkanPemilu(percobaan))) {
    kabar("Nah, begitu dong. Pelan-pelan saja, Ma.");
  }
});

$("tombol-yakin").addEventListener("click", async () => {
  if (sedangPindah) return;
  bunyi("tetot");
  const pesan = HITUNG_ULANG[Math.min(percobaan, HITUNG_ULANG.length - 1)];
  percobaan++;
  await pindah("layar-hitung", () => {
    $("hitung-judul").textContent = "Menghitung ulang suara…";
    $("hitung-teks").textContent = "\u00a0";
  });
  await tunggu(1100);
  $("hitung-teks").textContent = isiNama(pesan, pilihanMama);
  await tunggu(2700);

  // Tampilkan ukuran lama dulu, baru membesar, supaya Mama melihat prosesnya
  await pindah("layar-pemilu", () => tampilkanPemilu(percobaan - 1));
  await tunggu(650);
  if (sedangPindah || $("layar-pemilu").hidden) return;
  bunyi("boing");
  tampilkanPemilu(percobaan);
  const juara = document.querySelector(".calon-syamsul");
  juara.classList.remove("pamer");
  void juara.offsetWidth;
  juara.classList.add("pamer");
});

function tampilkanKemenangan() {
  $("menang-bunga").innerHTML = bunga("Syamsul", { ekspresi: "keren", mahkota: true });
  const { langsung, berjuang, dipaksa } = UCAPAN_MENANG;
  $("menang-teks").textContent = percobaan === 0 ? langsung : percobaan >= 5 ? dipaksa : berjuang.replace("{n}", percobaan);
  const baris = [["Syamsul", 100, "143%"], ...LAWAN.map((n) => [n, 2, "0%"])];
  $("hasil").innerHTML = baris.map(([n, l, p]) =>
    `<div class="hasil-baris"><span>${n}</span><div class="hasil-jalur"><i style="background:${BUNGA[n].warna === "#ffffff" ? "#ff9d66" : BUNGA[n].warna};${n === "Syamsul" ? "" : `width:${l}%`}"></i></div><span>${p}</span></div>`).join("");
}

/* =====================================================
   BAGIAN 8. HALAMAN 5 — AMPLOP
   ===================================================== */
$("tombol-hadiah").addEventListener("click", async () => {
  if (sedangPindah) return;
  putarMusik(false);
  document.body.dataset.suasana = "romantis";
  await pindah("layar-amplop", () => {
    $("amplop").classList.remove("terbuka", "keluar-surat");
    $("ketik-amplop").textContent = "";
    $("tombol-buka").classList.add("sembunyi");
    $("tombol-buka").disabled = true;
  });
  await tunggu(1300);
  $("amplop").classList.add("terbuka");
  await tunggu(1300);
  $("amplop").classList.add("keluar-surat");
  await tunggu(900);
  await ketik($("ketik-amplop"), TEKS_AMPLOP, 55);
  $("tombol-buka").disabled = false;
  $("tombol-buka").classList.remove("sembunyi");
});

$("tombol-buka").addEventListener("click", async () => {
  if (sedangPindah) return;
  if (await pindah("layar-hadiah", siapkanHadiah)) {
    sebarConfetti();
    pantauSurat.observe($("tempat-surat"));
  }
});

/* =====================================================
   BAGIAN 9. HALAMAN 6 — FOTO, SURAT, TAMAN
   ===================================================== */

// Gambar cadangan kalau foto belum dimasukkan
function potretBunga(jenis) {
  const taruh = (nama, x, y, u, ekspresi) =>
    bunga(nama, { ekspresi, tangkai: true }).replace("<svg", `<svg x="${x}" y="${y}" width="${u}" height="${u * 1.5}"`);
  const isi = jenis === "mama"
    ? taruh("Mama", 25, 62, 150, "terharu")
    : taruh("Mama", 50, 40, 100, "terharu") + taruh("Caca", 0, 112, 66, "senang") + taruh("Shazfa", 134, 112, 66, "senang") +
      taruh("Syamsul", 38, 138, 66, "keren") + taruh("Leman", 96, 138, 66, "senang");
  return `<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Gambar bunga">
    <rect width="200" height="250" fill="${jenis === "mama" ? "#e6d9fa" : "#ffdbe5"}"/>
    <circle cx="164" cy="38" r="20" fill="#fff3c9"/>
    ${isi}
    <path d="M0 214 Q60 196 110 212 T200 206 V250 H0Z" fill="#a9d3a0"/></svg>`;
}

function pasangFoto(jenis) {
  const { file, keterangan, alt } = FOTO[jenis];
  const bingkai = $("bingkai-" + jenis);
  $("keterangan-" + jenis).textContent = keterangan;
  const foto = new Image();
  foto.alt = alt;
  foto.onerror = () => { bingkai.innerHTML = potretBunga(jenis); };
  foto.src = file;
  bingkai.replaceChildren(foto);
}

function siapkanHadiah() {
  $("surat").classList.remove("terbuka");
  $("surat").replaceChildren(...SURAT.map((baris) => {
    const p = document.createElement("p");
    p.textContent = baris;
    return p;
  }));
}

// Surat terbuka saat Mama menggulir sampai ke suratnya.
// Yang dipantau pembungkusnya, karena suratnya sendiri masih "terlipat".
const pantauSurat = new IntersectionObserver(async ([lihat]) => {
  if (!lihat.isIntersecting) return;
  pantauSurat.disconnect();
  await tunggu(animasiMati ? 0 : 900);
  $("surat").classList.add("terbuka");
  await tunggu(animasiMati ? 0 : 900);
  for (const p of $("surat").children) {
    p.classList.add("tampil");
    await tunggu(animasiMati ? 0 : 850);
  }
}, { threshold: 0.12 });

$("tombol-ulang").addEventListener("click", () => {
  if (sedangPindah) return;
  bunyi("pop");
  pantauSurat.disconnect();
  percobaan = 0;
  document.body.dataset.suasana = "ceria";
  pindah("layar-pemilu", () => tampilkanPemilu(0));
  kabar("Boleh. Tapi hasilnya sama ya, Ma.");
});

/* =====================================================
   BAGIAN 10. MULAI
   ===================================================== */
pasangFoto("mama");
pasangFoto("keluarga");
document.querySelector(".polaroid-kiri").insertAdjacentHTML("beforeend", bunga("Mama", { ekspresi: "terharu" }).replace("<svg", '<svg class="hiasan"'));
document.querySelector(".polaroid-kanan").insertAdjacentHTML("beforeend", '<svg class="hiasan" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 88 C-14 44 16 0 50 32 C84 0 114 44 50 88Z" fill="#c93765"/><path d="M26 34 Q30 24 40 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>');

$("taman-bunga").innerHTML = ["Syamsul", "Caca", "Mama", "Leman", "Shazfa"].map((nama) =>
  `<div class="${nama === "Mama" ? "mama" : ""}">${bunga(nama, { tangkai: true, ekspresi: nama === "Mama" ? "terharu" : "senang" })}${nama}</div>`).join("");
$("penutup-teks").textContent = PENUTUP;
$("penutup-kecil").textContent = PENUTUP_KECIL;

ketik($("ketik-pembuka"), PEMBUKA);
