/* ==========================================================
   Verdeon Gartenbau – kleine Funktionen der Demo-Website
   1. Menü auf dem Smartphone öffnen/schließen
   2. Galerie: Bilder groß anzeigen (Lightbox)
   3. Kontaktformular: Danke-Meldung zeigen (Demo, sendet nichts)
   ========================================================== */
{
  /* ---------- 1. Smartphone-Menü ---------- */
  const menuButton = document.getElementById('menuButton');
  const nav = document.getElementById('nav');

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
  });

  // Nach dem Klick auf einen Menüpunkt das Menü wieder schließen
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Menü öffnen');
    });
  });

  /* ---------- 2. Galerie / Lightbox ---------- */
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbText = document.getElementById('lightboxText');
  let current = 0;

  function showImage(index) {
    // Mit % springt die Galerie vom letzten wieder zum ersten Bild
    current = (index + items.length) % items.length;
    const img = items[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbText.textContent = items[current].querySelector('span').textContent;
  }

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      showImage(index);
      lightbox.showModal();
    });
  });

  document.getElementById('lbClose').addEventListener('click', () => lightbox.close());
  document.getElementById('lbPrev').addEventListener('click', () => showImage(current - 1));
  document.getElementById('lbNext').addEventListener('click', () => showImage(current + 1));

  // Pfeiltasten auf der Tastatur (Esc schließt automatisch)
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showImage(current - 1);
    if (event.key === 'ArrowRight') showImage(current + 1);
  });

  // Klick auf den dunklen Hintergrund schließt die Ansicht
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  /* ---------- 3. Kontaktformular (nur Demo) ---------- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // verhindert das echte Absenden
    success.hidden = false;
    form.reset();
  });
}
