const $ = id => document.getElementById(id), tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Latar berganti dari siang ke sore lalu malam mengikuti guliran.
const hari = $('hari'), gerak = $('gerak'), batas = x => Math.min(1, Math.max(0, x));
let nanti = 0, jeda = tenang;
const sempit = matchMedia('(max-width:52rem)').matches; // di layar sempit: tanpa video, tombol jeda ikut contoh kode
const lukis = () => { for (const i of [$('sore'), $('malam')]) if (!i.src) i.src = i.dataset.src; };
function langit() {
  nanti = 0; const layar = innerHeight, u = -hari.getBoundingClientRect().top / layar;
  $('sore').style.opacity = batas((u - .15) / .5); $('malam').style.opacity = batas((u - 1.45) / .55);
  if (u > 0) lukis();
  if (!tenang && gerak.src) { if (jeda || u > .9) gerak.pause(); else if (gerak.paused) gerak.play().then(() => gerak.classList.add('siap'), () => {}); }
}
const minta = () => { nanti ||= requestAnimationFrame(langit); };
// Lukisan sore dan malam menunggu guliran pertama, video menunggu halaman selesai dimuat.
addEventListener('load', () => { if (!tenang && !sempit && !navigator.connection?.saveData) gerak.src = 'gerak/teras.mp4'; langit(); });
$('jeda').hidden = tenang;
if (sempit) document.querySelector('.bawah').after($('jeda'));
const tinggi = () => hari.style.setProperty('--muka', document.querySelector('.muka').offsetHeight + 'px');
addEventListener('resize', tinggi); tinggi();
$('jeda').onclick = e => { jeda = !jeda; e.target.textContent = jeda ? 'Jalankan gerak' : 'Jeda gerak'; langit(); };
addEventListener('scroll', minta, { passive: true }); addEventListener('resize', minta); langit();

// Deretan tema.
const rel = $('rel'), langkah = () => rel.children[1].offsetLeft - rel.children[0].offsetLeft;
$('kiri').onclick = () => rel.scrollBy({ left: -langkah(), behavior: tenang ? 'auto' : 'smooth' });
$('kanan').onclick = () => rel.scrollBy({ left: langkah(), behavior: tenang ? 'auto' : 'smooth' });
const ujung = () => { $('kiri').disabled = rel.scrollLeft < 8; $('kanan').disabled = rel.scrollLeft > rel.scrollWidth - rel.clientWidth - 8; };
rel.addEventListener('scroll', ujung, { passive: true }); addEventListener('resize', ujung); ujung();

// Peragaan: anak memilih waktu, waktunya habis, lalu minta tambah dengan kode dari HP. Kodenya acak dan tidak membuka apa pun.
{
  const tv = $('tv'), kabar = $('kabar'), umur = 20000, acak = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  let kode = '4186', lalu = '', lahir = performance.now(), ketik = '', mau = 15, jam = 0;
  const tulis = () => [...$('angka').children].forEach((s, n) => { s.textContent = kode[n]; });
  const ganti = pakai => { lalu = pakai ? '' : kode; kode = acak(); lahir = performance.now(); tulis(); };
  const titik = () => [...$('titik').children].forEach((t, n) => t.classList.toggle('isi', n < ketik.length));
  const ke = (layar, pesan) => {
    clearInterval(jam); const fokus = tv.contains(document.activeElement);
    tv.dataset.layar = layar; ketik = ''; titik(); kabar.textContent = pesan;
    if (fokus) tv.querySelector(`[data-l=${layar}] button`)?.focus({ preventScroll: true });
  };
  const habis = () => ke('habis', 'Tontonannya ditutup. Coba minta tambah waktu.');
  const nonton = menit => {
    ke('nonton', menit ? 'Videonya diputar, dan waktunya berjalan.' : 'Tanpa batas, karena orang tua yang mengizinkan.');
    const mulai = performance.now(), lama = 4500; $('cepat').hidden = !menit;
    $('hitung').textContent = menit ? menit + ' menit lagi' : 'Tanpa batas waktu';
    jam = setInterval(() => {
      const u = (performance.now() - mulai) / lama;
      if (u >= 1) return menit ? habis() : ke('pilih', 'Silakan coba pilihan yang lain.');
      if (menit) $('hitung').textContent = Math.max(1, Math.ceil(menit * (1 - u))) + ' menit lagi';
    }, 100);
  };
  const minta = menit => { mau = menit; ke('kode', 'Sekarang lihat kode di HP, lalu ketik di TV.'); };
  tv.onclick = e => {
    const d = e.target.closest('button')?.dataset; if (!d) return;
    if (d.menit) return +d.menit ? nonton(+d.menit) : minta(0);
    if (d.ke === 'kode') return minta(15);
    if (d.ke === 'rehat') return ke('rehat', 'Dibuka lagi pun masih terkunci. Tidak perlu berdebat.');
    if (d.ke === 'pilih') return ke('pilih', 'Silakan pilih waktunya di TV.');
    if (d.angka === 'hapus') ketik = ketik.slice(0, -1); else if (d.angka !== 'ok' && ketik.length < 4) ketik += d.angka;
    titik(); if (ketik.length < 4) return;
    if (ketik === kode || ketik === lalu) { ganti(true); nonton(mau); if (mau) kabar.textContent = 'Kodenya cocok, tambah 15 menit. Kode tadi sudah tidak berlaku.'; }
    else { ketik = ''; titik(); kabar.textContent = 'Kodenya salah. Tanpa HP Anda, anak tidak bisa menebaknya terus: makin sering salah, makin lama menunggu.'; }
  };
  if (!tenang) setInterval(() => { if (jeda) { lahir += 100; return; } const u = (performance.now() - lahir) / umur; if (u >= 1) ganti(); $('detik').style.transform = `scaleX(${Math.max(0, 1 - (performance.now() - lahir) / umur)})`; }, 100);
}

// Mode debugging, satu tindakan per layar. Isinya harus sama dengan `petunjuk` di aplikasi HP.
{
  const isi = [
    ['Buka Setelan di TV', 'Layar depan TV', ['Aplikasi', '*Setelan|OK'], 'Tekan Home, naik sampai paling atas, lalu geser ke gambar gerigi.'],
    ['Pilih Preferensi Perangkat', 'Setelan', ['Jaringan & Internet', 'Akun', 'Aplikasi', '*Preferensi Perangkat|OK'], 'Di sebagian TV namanya Sistem.'],
    ['Pilih Tentang', 'Preferensi Perangkat', ['*Tentang|OK', 'Tanggal & waktu', 'Bahasa', 'Keyboard'], 'Letaknya di baris paling atas atau paling bawah.'],
    ['Tekan OK 7 kali di baris terakhir', 'Tentang', ['Model', 'Versi Android', 'Versi kernel', '*Build|OK 7 kali'], 'Memang aneh, tapi begitulah cara Android memastikan Anda sengaja membukanya. HP Anda bisa menekankannya untuk Anda.'],
    ['Kembali, lalu pilih Opsi developer', 'Preferensi Perangkat', ['Tentang', 'Bahasa', 'Penyimpanan', '*Opsi developer|OK'], 'Menu ini baru muncul setelah langkah tadi.'],
    ['Nyalakan Debugging USB', 'Opsi developer', ['Tetap terjaga', 'Verifikasi aplikasi', '*Debugging USB|Nyala'], 'Namanya USB, tapi tidak perlu kabel. Setelah menyala, HP Anda lanjut sendiri.'],
    ['TV bertanya, pilih Izinkan', 'Izinkan debugging USB?', ['Selalu izinkan|jangan dicentang', 'Batal', '*Izinkan|OK'], 'Selesai. HP Anda memasang Beranda TV, lalu izin ini ditutup lagi.'],
  ];
  let n = 0;
  const gambar = () => {
    const [judul, menu, baris, ket] = isi[n]; $('ke').textContent = `Langkah ${n + 1} dari ${isi.length}`; $('judul').textContent = judul; $('ket').textContent = ket;
    const b = document.createElement('b'); b.textContent = menu;
    $('menu').replaceChildren(b, ...baris.map(x => { const s = document.createElement('span'), [t, tanda] = x.replace('*', '').split('|'); s.textContent = t; if (x[0] === '*') s.className = 'pilih'; if (tanda) { const i = document.createElement('i'); i.textContent = tanda; s.append(' ', i); } return s; }));
    $('mundur').disabled = !n; $('terus').textContent = n === isi.length - 1 ? 'Ulangi' : 'Lanjut';
  };
  $('terus').onclick = () => { n = (n + 1) % isi.length; gambar(); }; $('mundur').onclick = () => { n--; gambar(); if (!n) $('terus').focus(); };
}
