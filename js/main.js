(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});

  function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function bootstrap() {
    let modalController = { openProjectModal: () => {} };

    const galleryController = Portfolio.initWorksGallery({
      onSelectCard: (card, trigger) => modalController.openProjectModal(card, trigger)
    });

    modalController = Portfolio.initProjectModal({
      getVisibleCards: galleryController.getVisibleCards
    });

    Portfolio.initNavigation();
    Portfolio.initContact();
    updateFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
