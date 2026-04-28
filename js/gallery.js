// gallery.js — Lightbox propio: apertura, flechas prev/next y cierre con ESC

(function () {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox     = document.getElementById('lightbox');

  if (!galleryItems.length || !lightbox) return;

  const lightboxContent = lightbox.querySelector('.lightbox-content');
  const closeBtn        = lightbox.querySelector('.lightbox-close');
  const prevBtn         = lightbox.querySelector('.lightbox-prev');
  const nextBtn         = lightbox.querySelector('.lightbox-next');
  const counter         = lightbox.querySelector('.lightbox-counter');

  let currentIndex = 0;
  const total = galleryItems.length;

  function buildPlaceholder(item) {
    const title = item.dataset.title || 'Trabajo en el salón';
    const div   = document.createElement('div');
    div.className = 'lightbox-placeholder';
    div.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
        <path d="M12 2C8 2 4.5 5 4 9c-.3 2.5.8 4.8 2.5 6.3L12 22l5.5-6.7C19.2 13.8 20.3 11.5 20 9c-.5-4-4-7-8-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
      <span>${title}</span>
    `;
    return div;
  }

  function showItem(index) {
    currentIndex = (index + total) % total;
    const item = galleryItems[currentIndex];

    lightboxContent.innerHTML = '';

    const src = item.dataset.src;
    if (src) {
      const img  = document.createElement('img');
      img.src    = src;
      img.alt    = item.dataset.title || '';
      lightboxContent.appendChild(img);
    } else {
      lightboxContent.appendChild(buildPlaceholder(item));
    }

    if (counter) counter.textContent = `${currentIndex + 1} / ${total}`;
  }

  function openLightbox(index) {
    showItem(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn && closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    galleryItems[currentIndex] && galleryItems[currentIndex].focus();
  }

  // Abre al hacer click en item
  galleryItems.forEach((item, i) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', item.dataset.title || `Ver trabajo ${i + 1}`);

    item.addEventListener('click', () => openLightbox(i));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });

  // Botones prev / next
  prevBtn && prevBtn.addEventListener('click', () => showItem(currentIndex - 1));
  nextBtn && nextBtn.addEventListener('click', () => showItem(currentIndex + 1));

  // Cierre
  closeBtn && closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Teclado global
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  showItem(currentIndex - 1);
    if (e.key === 'ArrowRight') showItem(currentIndex + 1);
  });
})();
