const $ = id => document.getElementById(id), tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RAK = {
  gratis: [['matahari', 'Matahari', 'Cerah dan mudah dibaca anak'], ['minimalis', 'Minimalis', 'Jam besar, bersih, tanpa suara'], ['garis', 'Garis Malam', 'Kota malam dari lampu neon']],
  bayar: [['pohon', 'Rumah Pohon', 'Dari nonton ke tidur, dipandu langkah bergambar'], ['kubus', 'Pulau Kubus', 'Keluarga Anda berkemah di pulau melayang'], ['teras', 'Teras Kucing', 'Musik lo‑fi dan kucing pilihan Anda'], ['gang', 'Gang Jemuran', 'Sore di atap kampung, ditemani lo‑fi'], ['kedai', 'Kedai Sore', 'Kopi hangat dan hujan di luar kedai'], ['badai', 'Mercusuar Badai', 'Suara hujan dan guntur jauh untuk rehat'], ['lantai', 'Lantai 12', 'Pulang kerja, kota menyala di jendela Anda'], ['bukit', 'Bukit', 'Adzan, panduan wudu, dan remote konsol gim'], ['ramadhan', 'Spesial Ramadhan', 'Imsak, buka puasa, dan tarawih di layar TV'], ['nabawi', 'Masjid Nabawi', 'Pelataran Madinah dan murottal di rumah'], ['tawaf', 'Tawaf', "Suasana Ka'bah dan murottal di rumah"], ['jendela', 'Jendela', 'Tirai menutup saat waktu nonton habis'], ['perahu', 'Perahu', 'Berlayar melewati lima waktu sholat'], ['kota', 'Kota Kecil', 'Aplikasi jadi toko di kota yang ramai'], ['akuarium', 'Akuarium', 'Aplikasi berenang sebagai ikan'], ['kertas', 'Bukit Kertas', 'Guntingan kertas yang bergerak pelan']]
};
for (const rak in RAK) for (const [id, nama, kalimat] of RAK[rak]) {
  const li = document.createElement('li'), im = new Image(960, 540), b = document.createElement('b'), s = document.createElement('span');
  im.loading = 'lazy'; im.src = `gambar/${id}-home.webp`; im.alt = `Layar depan tema ${nama}`; b.textContent = nama; s.textContent = kalimat; li.append(im, b, s); $(rak).append(li);
}

// Contoh TV: buka aplikasi, pilih waktu, nonton (dipercepat), lalu waktu habis.
const TEMA = { pohon: 'Rumah Pohon', teras: 'Teras Kucing', badai: 'Mercusuar Badai', akuarium: 'Akuarium', matahari: 'Matahari' }, BERGERAK = ['pohon', 'teras', 'badai'];
const ARTI = { home: 'Layar depan TV tema', pilih: 'Layar pilih lama nonton tema', habis: 'Layar waktu habis tema' };
let tema = 'pohon', layar = 'home', jam = 0; const ruang = $('ruang'), gerak = $('gerak');
function tombol(isi) { const fokus = $('tombol').contains(document.activeElement); $('tombol').replaceChildren(...isi.map(([t, f, u]) => { const b = document.createElement('button'); b.textContent = t; b.onclick = f; if (u) b.className = 'utama'; return b; })); if (fokus) $('tombol').firstChild?.focus({ preventScroll: true }); }
function tampil(l, menit) {
  cancelAnimationFrame(jam); layar = l; ruang.dataset.layar = l; ruang.dataset.tema = tema; $('nonton').hidden = l !== 'nonton';
  gerak.classList.remove('siap'); gerak.pause();
  if (l !== 'nonton') { $('gambar').src = `gambar/${tema}-${l}.webp`; $('gambar').alt = `${ARTI[l]} ${TEMA[tema]}`; }
  if (l === 'home') { $('petunjuk').textContent = 'Coba di sini: buka aplikasinya.'; tombol([['Buka Video', () => tampil('pilih'), 1]]); putar(); }
  if (l === 'pilih') { $('petunjuk').textContent = 'Sekarang anak memilih mau berapa lama.'; tombol([['10 menit', 10], ['15 menit', 15], ['30 menit', 30], ['1 jam', 60]].map(([t, m]) => [t, () => tampil('nonton', m), m === 30])); }
  if (l === 'nonton') { $('petunjuk').textContent = 'TV yang menghitung, Anda tidak perlu mengingatkan.'; tombol([['Lewati', () => tampil('habis')]]); hitung(menit); }
  if (l === 'habis') { $('petunjuk').textContent = 'Waktu habis. Tambah waktu hanya dengan kode dari HP Anda.'; tombol([['Ulangi', () => tampil('home'), 1]]); }
}
function hitung(menit) { const mulai = performance.now(), lama = 3200; (function maju(t) { const u = Math.min(1, Math.max(0, (t - mulai) / lama)); $('sisa').textContent = `${Math.ceil(menit * (1 - u))} menit lagi`; $('isi').style.transform = `scaleX(${1 - u})`; if (u < 1) jam = requestAnimationFrame(maju); else tampil('habis'); })(mulai); }
function putar() { if (tenang || !BERGERAK.includes(tema)) return; const src = `gerak/${tema}.mp4`; if (!gerak.src.endsWith(src)) gerak.src = src; gerak.play().then(() => { if (layar === 'home' && gerak.src.endsWith(`${tema}.mp4`)) gerak.classList.add('siap'); }, () => {}); }
for (const id in TEMA) { const b = document.createElement('button'); b.textContent = TEMA[id]; b.setAttribute('aria-pressed', id === tema); b.onclick = () => { tema = id; for (const x of $('pilihtema').children) x.setAttribute('aria-pressed', x === b); tampil(layar === 'nonton' ? 'home' : layar); }; $('pilihtema').append(b); }
tampil('home');

// Kode contoh, dipercepat jadi 8 detik. Angkanya acak dan tidak membuka apa pun.
if (!tenang) { let ke = 0; const lama = 8000; setInterval(() => { const u = (performance.now() % lama) / lama, n = Math.floor(performance.now() / lama); $('detik').style.transform = `scaleX(${1 - u})`; if (n !== ke) { ke = n; for (const s of $('angka').children) s.textContent = Math.floor(Math.random() * 10); } }, 100); }
