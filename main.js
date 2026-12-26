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
if (sempit) document.querySelector('.layar').after($('jeda'));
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

// Kode contoh, dipercepat jadi 8 detik. Angkanya acak dan tidak membuka apa pun.
if (!tenang) { let ke = 0; const lama = 8000; setInterval(() => { if (jeda) return; const t = performance.now(), n = Math.floor(t / lama); $('detik').style.transform = `scaleX(${1 - (t % lama) / lama})`; if (n !== ke) { ke = n; for (const s of $('angka').children) s.textContent = Math.floor(Math.random() * 10); } }, 100); }
