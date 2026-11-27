// ===== KONFIGURASI (ganti di sini) =====
const ADMIN_WA = "6281234567890";            // nomor WhatsApp admin, format 62xxxxxxxxxx
const BRAND    = "PUTRA DIGITAL PRINTING";  // nama usaha
const DOMAIN   = "undangan.contoh.id";       // domain contoh untuk simulasi link
// =======================================

const $ = (s, r = document) => r.querySelector(s);
const waLink = (text) => `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`;
const esc = (s) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ICON = (d) => `<svg class="w-7 h-7 text-clay" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${d}</svg>`;
const FEATURES = [
  ["Nama Tamu Otomatis", "Tiap tamu mendapat link khusus bertuliskan namanya.", '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'],
  ["Navigasi Google Maps", "Penunjuk arah akurat ke lokasi akad dan resepsi.", '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>'],
  ["RSVP & Buku Tamu", "Konfirmasi kehadiran dan ucapan doa langsung dari tamu.", '<path d="M4 5h16v11H8l-4 4V5Z"/>'],
  ["Amplop Digital & Kado", "Salin nomor rekening dan e-wallet sekali klik.", '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m3 8 9 6 9-6"/>'],
  ["Musik Latar Romantis", "Lagu pilihan diputar otomatis saat undangan dibuka.", '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>'],
  ["Galeri & Kisah Cinta", "Foto prewedding responsif dan linimasa cerita Anda.", '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-9 9"/>'],
  ["Hitung Mundur Acara", "Pengingat waktu otomatis menuju hari bahagia.", '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
  ["Generator Kirim WA", "Pesan undangan dengan format rapi, siap kirim ke WhatsApp.", '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>']
];

const THEMES = [
  { name: "Sage Minimal",   cat: "Minimalis",          cls: "cover-bone",  badge: "Best Seller" },
  { name: "Putih Tulang",   cat: "Minimalis",          cls: "cover-sky",   badge: "" },
  { name: "Joglo Klasik",   cat: "Adat & Tradisional", cls: "cover-adat",  badge: "" },
  { name: "Floral Senja",   cat: "Floral",             cls: "cover-floral",badge: "New" },
  { name: "Taman Melati",   cat: "Floral",             cls: "cover-sky",   badge: "" },
  { name: "Midnight Gold",  cat: "Dark Luxury",        cls: "cover-dark",  badge: "Best Seller" },
  { name: "Obsidian Rose",  cat: "Dark Luxury",        cls: "cover-dark",  badge: "New" }
];
const CATS = ["Semua Tema", "Minimalis", "Adat & Tradisional", "Floral", "Dark Luxury"];

const PLANS = [
  { name: "Paket Hemat", price: "99.000", hot: false, items: ["Fitur dasar lengkap", "Masa aktif 6 bulan", "Maksimal 10 foto", "Gratis revisi 2x"] },
  { name: "Paket Populer", price: "149.000", hot: true, items: ["Semua fitur terbuka", "Masa aktif 1 tahun", "Galeri hingga 25 foto + video", "Custom musik", "Amplop digital & RSVP", "Prioritas pengerjaan"] },
  { name: "Paket Eksklusif", price: "249.000", hot: false, items: ["Masa aktif selamanya", "Request penyesuaian warna/layout", "Galeri unlimited", "Dibantu input daftar tamu"] }
];

const FAQ = [
  ["Berapa lama pengerjaan undangan?", "Sebagian besar undangan selesai kurang dari 24 jam setelah data lengkap kami terima. Paket Populer dan Eksklusif diprioritaskan."],
  ["Berapa lama link undangan aktif?", "Paket Hemat aktif 6 bulan, Paket Populer 1 tahun, dan Paket Eksklusif selamanya."],
  ["Bagaimana cara mengirim ke banyak tamu?", "Kirimkan daftar nama tamu. Kami buatkan satu link per tamu dan pesan WhatsApp berformat rapi yang tinggal Anda kirim."],
  ["Apakah data bisa direvisi setelah jadi?", "Bisa. Revisi teks gratis sesuai jatah paket Anda. Perubahan di luar itu dihitung terpisah dan kami kabari biayanya lebih dulu."],
  ["Apakah jumlah tamu dibatasi?", "Tidak. Semua paket mendukung nama tamu tanpa batas."]
];

// ----- Branding & kontak -----
document.querySelectorAll("[data-brand]").forEach(el => el.textContent = BRAND);
$("#footWa").textContent = "+" + ADMIN_WA;
$("#yr").textContent = new Date().getFullYear();
$("#floatWa").href = waLink(`Halo ${BRAND}, saya ingin konsultasi soal undangan pernikahan digital.`);

// ----- Hamburger -----
const menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
function setMenu(open) {
  menu.style.maxHeight = open ? menu.scrollHeight + "px" : "0";
  menuBtn.setAttribute("aria-expanded", open);
  $("#menuIcon").setAttribute("d", open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16");
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// ----- Fitur -----
$("#featureGrid").innerHTML = FEATURES.map(([t, d, ic]) =>
  `<div>${ICON(ic)}<h3 class="font-semibold mt-4">${t}</h3><p class="text-sm text-sage/75 mt-2 leading-relaxed">${d}</p></div>`).join("");

// ----- Simulasi nama tamu -----
const gi = $("#guestInput");
function updateGuest() {
  const raw = gi.value.trim() || "Nama Tamu";
  $("#simName").textContent = raw;
  const slug = raw.toLowerCase().replace(/&/g, "dan").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "tamu";
  $("#guestLink").textContent = `${DOMAIN}/raka-anindya?to=${slug}`;
}
gi.addEventListener("input", updateGuest); updateGuest();

// ----- Katalog + filter -----
let activeCat = "Semua Tema";
$("#filterBar").innerHTML = CATS.map(c => `<button class="chip" data-cat="${c}" aria-pressed="${c === activeCat}">${c}</button>`).join("");
function renderThemes() {
  const list = THEMES.filter(t => activeCat === "Semua Tema" || t.cat === activeCat);
  $("#themeGrid").innerHTML = list.map(t => `
    <article class="theme-card">
      <div class="theme-thumb ${t.cls}">
        ${t.badge ? `<span class="absolute top-3 left-3 text-xs font-semibold bg-clay text-white rounded-full px-3 py-1">${t.badge}</span>` : ""}
        <div class="text-center"><p class="font-serif text-3xl">${esc(t.name)}</p><p class="text-xs opacity-80 mt-1">Raka &amp; Anindya</p></div>
      </div>
      <div class="p-5">
        <p class="text-xs text-clay font-semibold">${t.cat}</p>
        <h3 class="font-serif text-2xl font-semibold">${esc(t.name)}</h3>
        <div class="mt-4 flex gap-2">
          <button data-demo="${esc(t.name)}" class="flex-1 border border-sage rounded-full py-2.5 text-sm font-semibold hover:bg-sage hover:text-bone transition-colors">Lihat Demo</button>
          <a href="${waLink(`Halo ${BRAND}, saya tertarik dengan tema "${t.name}". Mohon info paket dan cara pemesanannya.`)}" target="_blank" rel="noopener" class="flex-1 text-center bg-sage text-bone rounded-full py-2.5 text-sm font-semibold hover:bg-clay transition-colors">Pilih Tema Ini</a>
        </div>
      </div>
    </article>`).join("");
}
$("#filterBar").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  activeCat = b.dataset.cat;
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.cat === activeCat));
  renderThemes();
});
renderThemes();

// ----- Modal demo -----
const modal = $("#modal");
let lastFocus = null;
function openDemo(name) {
  const t = THEMES.find(x => x.name === name) || THEMES[3];
  lastFocus = document.activeElement;
  $("#modalCover").className = "cover " + t.cls;
  $("#modalCover").innerHTML = `<p class="text-[10px] opacity-80">The Wedding of</p><h3 class="font-serif text-3xl my-2 leading-none">Raka<br><span class="text-clay italic text-2xl">&amp;</span><br>Anindya</h3><p class="text-[11px] opacity-80">14 Maret 2027</p><p class="mt-5 text-[10px] opacity-80">Kepada Yth.</p><p class="font-serif text-lg">${esc($("#guestInput").value.trim() || "Nama Tamu")}</p>`;
  $("#modalCat").textContent = t.cat;
  $("#modalTitle").textContent = t.name;
  $("#modalPick").href = waLink(`Halo ${BRAND}, saya ingin memakai tema "${t.name}". Mohon info paket dan cara pemesanannya.`);
  modal.classList.remove("hidden"); modal.classList.add("flex");
  document.body.style.overflow = "hidden";
  $("#modalClose").focus();
}
function closeDemo() {
  modal.classList.add("hidden"); modal.classList.remove("flex");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
document.addEventListener("click", e => {
  const d = e.target.closest("[data-demo]"); if (d) openDemo(d.dataset.demo);
  if (e.target === modal || e.target.id === "modalClose") closeDemo();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.classList.contains("hidden")) closeDemo(); });

// ----- Harga -----
$("#pricingGrid").innerHTML = PLANS.map(p => `
  <div class="plan ${p.hot ? "plan-hot" : ""}">
    ${p.hot ? `<span class="self-start text-xs font-semibold bg-clay text-white rounded-full px-3 py-1 mb-4">Best Seller</span>` : ""}
    <h3 class="font-serif text-3xl font-semibold">${p.name}</h3>
    <p class="mt-3"><span class="font-serif text-5xl font-semibold">Rp ${p.price}</span></p>
    <ul class="mt-6 space-y-3 text-sm flex-1">${p.items.map(i => `<li class="flex gap-3"><span class="text-clay font-bold">✓</span>${i}</li>`).join("")}</ul>
    <a href="${waLink(`Halo ${BRAND}, saya ingin memesan ${p.name} (Rp ${p.price}).\n\nNama mempelai:\nTema pilihan:\nTanggal acara:`)}" target="_blank" rel="noopener" class="mt-8 text-center font-semibold rounded-full py-3.5 transition-colors ${p.hot ? "bg-clay text-white hover:bg-bone hover:text-sage" : "bg-sage text-bone hover:bg-clay"}">Pesan Paket Ini</a>
  </div>`).join("");

// ----- FAQ accordion -----
$("#faqList").innerHTML = FAQ.map(([q, a], i) => `
  <div>
    <h3><button class="faq-btn w-full flex justify-between items-center gap-4 text-left py-5 font-semibold" aria-expanded="false" aria-controls="faq${i}" id="faqb${i}">${q}
      <svg class="w-5 h-5 shrink-0 text-clay" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button></h3>
    <div class="faq-panel" id="faq${i}" role="region" aria-labelledby="faqb${i}"><div><p class="pb-5 text-sage/80 leading-relaxed">${a}</p></div></div>
  </div>`).join("");
$("#faqList").addEventListener("click", e => {
  const b = e.target.closest(".faq-btn"); if (!b) return;
  const open = b.getAttribute("aria-expanded") === "true";
  b.setAttribute("aria-expanded", !open);
  document.getElementById(b.getAttribute("aria-controls")).classList.toggle("open", !open);
});
