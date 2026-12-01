/* ===== DATA (tambah atau ubah konten di sini, tanpa mengubah kode lain) ===== */
const WA = "6285655660206"; // placeholder: 0856-5566-0206, konfirmasi sekolah

const slides = [
  { src: "images/gedung_utama.jpeg", alt: "Gedung utama MI Plus Hilmarrusyda dua lantai" },
  { src: "images/prestasi_4.jpeg", alt: "Poster 10 Besar IKMC 2026" },
  { src: "images/prestasi_1.jpeg", alt: "Poster Juara 1 Lomba Tahfidz Kategori B" },
];

const kurikulum = [
  ["Kurikulum Al-Qur’an", "Tahsin dan tahfidz metode Ummi, bermitra dengan Ummi Madiun Raya dan disupervisi trainer setiap semester."],
  ["Kurikulum Internasional", "Persiapan Cambridge English level Starters, Movers, dan Flyers bersama Mentari Assessment."],
  ["Kurikulum Diniyah", "Fikih, akidah, akhlak, dan tarikh."],
  ["Kurikulum Nasional", "Matematika, IPAS, SBdP, Bahasa Indonesia, PKN, dan lainnya."],
  ["Pembiasaan Adab & Ibadah", "Salat Dhuha dan Dzuhur berjamaah, Asmaul Husna, 3S, mabit."],
  ["Pengembangan Diri", "Ekstrakurikuler (pramuka, pencak silat, tahfidz, kaligrafi, catur, qiroah), olimpiade, life skill, outing."],
];

const jadwal = [
  ["06.45", "Salat Dhuha"], ["07.00", "Kegiatan belajar mengajar"], ["09.00", "ODOS"],
  ["09.15", "Istirahat"], ["09.45", "Kegiatan belajar mengajar"], ["11.45", "Salat Dzuhur"],
  ["12.15", "Literasi"], ["12.30", "Pulang"],
];

const prestasi = [
  { judul: "Juara 1 Lomba Tahfidz Kategori B", info: "Kelas II · 14 Maret 2026", bidang: "Tahfidz", img: "images/prestasi_1.jpeg", alt: "Poster Juara 1 Lomba Tahfidz Kategori B" },
  { judul: "Medali OSIM Se-Jawa & Bali (Bahasa Inggris)", info: "Perunggu dan perak · Malang, 8 Februari 2026", bidang: "Akademik", img: "images/prestasi_2.jpeg", alt: "Poster medali OSIM Jawa dan Bali" },
  { judul: "Juara 2 Pencak Silat Bumi Reog Competition", info: "Kelas 2 · 25-27 Juni 2026", bidang: "Olahraga", img: "images/prestasi_3.jpeg", alt: "Poster Juara 2 Bumi Reog Competition" },
  { judul: "3 Siswa Masuk 10 Besar IKMC 2026", info: "Peringkat 1, 3 (kelas 2) dan 6 (kelas 3)", bidang: "Akademik", img: "images/prestasi_4.jpeg", alt: "Poster 10 Besar IKMC 2026" },
  { judul: "Juara 2 Pencak Silat Ngawi Championship IV", info: "Kelas 1 · 25 April 2026", bidang: "Olahraga", img: "images/prestasi_5.jpeg", alt: "Poster Juara 2 Ngawi Championship IV" },
];

const berita = [
  { judul: "Siswa Mihada Raih Medali Perunggu dan Perak di OSIM Se-Jawa dan Bali", tgl: "Malang, 8 Februari 2026", kat: "Prestasi" },
  { judul: "Siswa Kelas II Mihada Juara 1 Lomba Tahfidz Semarak Ramadhan", tgl: "14 Maret 2026", kat: "Prestasi" },
  { judul: "Pencak Silat Ngawi Championship IV: Mihada Bawa Pulang Juara 2", tgl: "Ngawi, 25 April 2026", kat: "Prestasi" },
  { judul: "Hasil Cambridge English Starters Siswa Mihada Terbit", tgl: "13 Juni 2026", kat: "Pengumuman" },
  { judul: "Kegiatan P5-P2RA: Belajar Kearifan Lokal lewat Pembuatan Tempe", tgl: "[Tanggal diisi sekolah]", kat: "Kegiatan" },
];

/* ===== UTIL ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const waLink = (teks) => `https://wa.me/${WA}?text=${encodeURIComponent(teks)}`;

function chips(el, items, onPick) {
  el.innerHTML = ["Semua", ...items].map((n, i) => `<button class="chip" aria-pressed="${i === 0}">${esc(n)}</button>`).join("");
  el.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", el).forEach((c) => c.setAttribute("aria-pressed", c === b));
    onPick(b.textContent);
  });
}

/* ===== MENU MOBILE & DROPDOWN ===== */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$(".dd-btn").forEach((b) => b.addEventListener("click", () => {
  const dd = b.parentElement, open = dd.classList.toggle("open");
  b.setAttribute("aria-expanded", open);
}));
menu.addEventListener("click", (e) => {
  if (e.target.matches("a")) { menu.classList.remove("open"); $$(".dd").forEach((d) => d.classList.remove("open")); }
});
document.addEventListener("click", (e) => { if (!e.target.closest(".dd")) $$(".dd").forEach((d) => d.classList.remove("open")); });

/* ===== SLIDER ===== */
const track = $("#slides");
track.innerHTML = slides.map((s) => `<img src="${s.src}" alt="${esc(s.alt)}">`).join("");
let idx = 0, timer;
function go(n) { idx = (n + slides.length) % slides.length; track.style.transform = `translateX(-${idx * 100}%)`; }
function auto() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(idx + 1), 5000); }
$(".prev").addEventListener("click", () => { go(idx - 1); auto(); });
$(".next").addEventListener("click", () => { go(idx + 1); auto(); });
auto();

/* ===== KURIKULUM & JADWAL ===== */
$("#kurikulum").innerHTML = kurikulum.map(([n, d]) => `<article class="card"><h3>${esc(n)}</h3><p>${esc(d)}</p></article>`).join("");
$("#jadwal").innerHTML = jadwal.map(([w, k]) => `<li><b>${w}</b><span>${esc(k)}</span></li>`).join("");

/* ===== PRESTASI + LIGHTBOX ===== */
function tampilPrestasi(bidang = "Semua") {
  const data = prestasi.filter((p) => bidang === "Semua" || p.bidang === bidang);
  $("#daftar-prestasi").innerHTML = data.length
    ? data.map((p) => `<button class="card poster" data-img="${p.img}" data-alt="${esc(p.alt)}"><img src="${p.img}" alt="${esc(p.alt)}" loading="lazy"><div><b>${esc(p.judul)}</b><span>${esc(p.info)}</span></div></button>`).join("")
    : "<p>Belum ada prestasi pada kategori ini.</p>";
}
chips($("#filter-prestasi"), [...new Set(prestasi.map((p) => p.bidang))], tampilPrestasi);
tampilPrestasi();

const lb = $("#lightbox"), lbImg = $("img", lb);
$("#daftar-prestasi").addEventListener("click", (e) => {
  const c = e.target.closest(".poster"); if (!c) return;
  lbImg.src = c.dataset.img; lbImg.alt = c.dataset.alt; lb.hidden = false;
});
lb.addEventListener("click", () => (lb.hidden = true));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

/* ===== BERITA ===== */
function tampilBerita(kat = "Semua") {
  const data = berita.filter((b) => kat === "Semua" || b.kat === kat);
  $("#daftar-berita").innerHTML = data.length
    ? data.map((b) => `<article class="card"><span class="tag">${esc(b.kat)}</span><h3>${esc(b.judul)}</h3><p class="note">${esc(b.tgl)}</p></article>`).join("")
    : "<p>Belum ada berita pada kategori ini.</p>";
}
chips($("#filter-berita"), [...new Set(berita.map((b) => b.kat))], tampilBerita);
tampilBerita();

/* ===== WHATSAPP ===== */
$("#wa").href = waLink("Assalamu'alaikum, saya ingin bertanya tentang MI Plus Hilmarrusyda (Mihada).");
$("#form-spmb").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, v = (n) => f.elements[n].value.trim();
  if (!v("ortu") || !v("anak") || !v("usia")) { $("#err").textContent = "Isi nama orang tua, nama calon siswa, dan usia terlebih dahulu."; return; }
  $("#err").textContent = "";
  const pesan = `Assalamu'alaikum, saya ingin bertanya tentang SPMB 2026-2027 MI Plus Hilmarrusyda.\nNama orang tua: ${v("ortu")}\nNama calon siswa: ${v("anak")}\nUsia: ${v("usia")}` + (v("tanya") ? `\nPertanyaan: ${v("tanya")}` : "");
  window.open(waLink(pesan), "_blank", "noopener");
});
