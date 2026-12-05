/* ═══════════════════════════════════════════════════════════════
   Fiches projet · Résidence BARNOR
   Script commun : projection locative, galerie, export PDF.
   Les paramètres de chaque fiche sont lus sur <body> :
     data-night   tarif nuit (FCFA)
     data-extra   revenu annuel additionnel, ex. piscine (FCFA)
     data-ticket  ticket d'entrée (FCFA)
     data-pdf     nom du fichier PDF
   ═══════════════════════════════════════════════════════════════ */

const CFG = {
  night: Number(document.body.dataset.night),
  extra: Number(document.body.dataset.extra || 0),
  ticket: Number(document.body.dataset.ticket),
  pdf: document.body.dataset.pdf || 'residence-aitchedji.pdf',
  fees: 0.25,          // 10 % gestion + 15 % charges
  years: 12,
  defaultRate: 0.6,
};

/* ── PROJECTION ── */
function fmtMoney(n) { return Math.round(n).toLocaleString('fr-FR') + ' FCFA'; }
function fmtYears(n) { return n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
function setText(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }

function setScen(rate) {
  document.querySelectorAll('.scen-tab').forEach(t =>
    t.classList.toggle('active', parseFloat(t.dataset.rate) === rate));
  const stay = CFG.night * 365 * rate;
  const gross = stay + CFG.extra;
  const fees = gross * CFG.fees;
  const net = gross - fees;
  const payback = Math.round(CFG.ticket / net * 10) / 10;
  const remaining = Math.round((CFG.years - payback) * 10) / 10;
  setText('occ', Math.round(rate * 100) + ' %');
  setText('stay', fmtMoney(stay));
  setText('gross', fmtMoney(gross));
  setText('fees', '−' + fmtMoney(fees));
  setText('net', fmtMoney(net));
  setText('total', '~' + fmtMoney(net * CFG.years));
  setText('payback', '~' + fmtYears(payback) + ' ans');
  setText('hl-sub', remaining > 0
    ? 'les ' + fmtYears(remaining) + ' années restantes = gain estimé, non garanti'
    : 'mise non récupérée sur ' + CFG.years + ' ans');
}

/* ── GALERIE + LIGHTBOX ── */
let images = [];
let current = 0;

function markMissing(img) {
  const item = img.closest('.gallery-item');
  if (!item) return;
  item.classList.add('is-missing');
  item.innerHTML = '<div class="gallery-placeholder">Plans à venir</div>';
}

function initGallery() {
  document.querySelectorAll('#gallery .gallery-item img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) { markMissing(img); return; }
    img.addEventListener('error', () => markMissing(img));
    img.closest('.gallery-item').addEventListener('click', () => openLightbox(img.src));
  });
}

function openLightbox(src) {
  images = [...document.querySelectorAll('#gallery .gallery-item:not(.is-missing) img')].map(i => i.src);
  current = Math.max(0, images.indexOf(src));
  if (!images.length) return;
  document.getElementById('lightbox-img').src = images[current];
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(e) { if (e.target === document.getElementById('lightbox')) closeLightboxDirect(); }
function closeLightboxDirect() { document.getElementById('lightbox').classList.remove('open'); }
function navLightbox(dir, e) {
  if (e) e.stopPropagation();
  current = (current + dir + images.length) % images.length;
  document.getElementById('lightbox-img').src = images[current];
}
document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightboxDirect();
  if (e.key === 'ArrowLeft') navLightbox(-1, e);
  if (e.key === 'ArrowRight') navLightbox(1, e);
});

/* ── EXPORT PDF ── */
function downloadPDF() {
  const el = document.getElementById('pdf-content');
  const page = el.querySelector('.page');
  const hidden = [document.getElementById('topbar'), document.querySelector('.scen-tabs'), document.querySelector('.gallery')];
  const note = document.querySelector('.gallery-print-note');
  const saved = { width: page.style.width, maxWidth: page.style.maxWidth };

  // mise en page « ordinateur » forcée le temps de la capture, y compris sur mobile
  page.style.width = page.style.maxWidth = '820px';
  hidden.forEach(n => n && (n.style.display = 'none'));
  if (note) note.style.display = 'block';

  const restore = () => {
    page.style.width = saved.width;
    page.style.maxWidth = saved.maxWidth;
    hidden.forEach(n => n && (n.style.display = ''));
    if (note) note.style.display = '';
  };

  html2pdf().set({
    margin: [10, 10, 10, 10],
    filename: CFG.pdf,
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: { scale: 2, useCORS: true, windowWidth: 820,
                   backgroundColor: getComputedStyle(document.body).backgroundColor },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css'] },
  }).from(el).save().then(restore).catch(err => { restore(); console.error('Erreur de génération PDF :', err); });
}

/* L'image agrandie est créée ici plutôt que laissée vide dans le HTML */
function initLightbox() {
  if (document.getElementById('lightbox-img')) return;
  const img = document.createElement('img');
  img.id = 'lightbox-img';
  img.alt = 'Photo agrandie';
  const next = document.querySelector('#lightbox .overlay-next');
  next.parentNode.insertBefore(img, next);
}

/* ── INIT ── */
setScen(CFG.defaultRate);
initLightbox();
initGallery();
