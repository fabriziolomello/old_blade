// animations.js — Animaciones de entrada al scroll con IntersectionObserver

(function () {
  if (!('IntersectionObserver' in window)) {
    // Fallback: muestra todos los elementos si el browser no soporta IO
    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const options = {
    root:       null,
    rootMargin: '0px 0px -60px 0px',
    threshold:  0.12,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = el.dataset.delay || 0;

        // Respeta delays escalonados definidos por atributo data-delay
        setTimeout(() => {
          el.classList.add('visible');
        }, Number(delay));

        observer.unobserve(el); // anima una sola vez
      }
    });
  }, options);

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
    observer.observe(el);
  });
})();
