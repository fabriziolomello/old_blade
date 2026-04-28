// tabs.js — Tabs interactivos de servicios sin recarga de página

(function () {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (!tabBtns.length) return;

  function activateTab(targetId) {
    tabBtns.forEach(btn => {
      const isActive = btn.dataset.tab === targetId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    tabPanels.forEach(panel => {
      const isActive = panel.id === targetId;
      panel.classList.toggle('active', isActive);
      panel.setAttribute('hidden', !isActive);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));

    // Navegación por teclado (accesibilidad)
    btn.addEventListener('keydown', (e) => {
      const all   = Array.from(tabBtns);
      const idx   = all.indexOf(btn);
      if (e.key === 'ArrowRight') activateTab(all[(idx + 1) % all.length].dataset.tab);
      if (e.key === 'ArrowLeft')  activateTab(all[(idx - 1 + all.length) % all.length].dataset.tab);
    });
  });

  // Activa el primero por defecto si ninguno tiene .active
  if (!document.querySelector('.tab-btn.active') && tabBtns.length) {
    activateTab(tabBtns[0].dataset.tab);
  }
})();
