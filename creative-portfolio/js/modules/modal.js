(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});

  /**
   * Initializes the accessible <dialog> lightbox modal for inspecting project details.
   */
  Portfolio.initProjectModal = function initProjectModal({ getVisibleCards }) {
    const modal = document.getElementById('project-modal');
    if (!modal) return { openProjectModal: () => {} };

    const modalVisualFrame = document.getElementById('modal-visual-frame');
    const modalCategory = document.getElementById('modal-category');
    const modalCounter = document.getElementById('modal-counter');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalPrevBtn = document.getElementById('modal-prev-btn');
    const modalNextBtn = document.getElementById('modal-next-btn');

    const projectsById = new Map((Portfolio.PROJECTS || []).map((project) => [project.id, project]));
    const categoryLabels = Portfolio.CATEGORY_LABELS || {};

    let activeCardIndex = 0;
    let lastTriggerButton = null;

    function renderModalForCard(card) {
      if (!card) return;
      const data = projectsById.get(card.dataset.id);

      const sourceMedia = card.querySelector('.work-frame svg, .work-frame img');
      if (modalVisualFrame && sourceMedia) {
        modalVisualFrame.replaceChildren(sourceMedia.cloneNode(true));
      }

      if (modalCategory) {
        modalCategory.textContent =
          (data && data.categoryLabel) || categoryLabels[card.dataset.category] || 'Work';
      }

      const visibleCards = getVisibleCards();
      activeCardIndex = Math.max(0, visibleCards.indexOf(card));
      if (modalCounter) {
        modalCounter.textContent = `${activeCardIndex + 1} / ${visibleCards.length}`;
      }
    }

    function openProjectModal(card, triggerEl) {
      lastTriggerButton = triggerEl || null;
      renderModalForCard(card);
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', '');
      }
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProjectModal() {
      if (typeof modal.close === 'function') {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
    }

    function stepModal(direction) {
      const visibleCards = getVisibleCards();
      if (visibleCards.length === 0) return;
      activeCardIndex = (activeCardIndex + direction + visibleCards.length) % visibleCards.length;
      renderModalForCard(visibleCards[activeCardIndex]);
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener('click', () => stepModal(-1));
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener('click', () => stepModal(1));
    }

    // Close when clicking the native dialog backdrop outside the modal layout
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    modal.addEventListener('close', () => {
      if (lastTriggerButton && typeof lastTriggerButton.focus === 'function') {
        lastTriggerButton.focus();
      }
    });

    modal.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepModal(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepModal(1);
      }
    });

    return { openProjectModal };
  };
})();
