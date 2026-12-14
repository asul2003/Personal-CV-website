(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /**
   * Builds the media node (inline SVG artwork or lazy-loaded <img>) for a project card.
   */
  function createMediaNode(media) {
    if (media.type === 'svg') {
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', media.viewBox);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', media.ariaLabel);
      svg.innerHTML = media.markup;
      return svg;
    }

    const img = document.createElement('img');
    img.src = media.src;
    img.alt = media.alt;
    img.loading = 'lazy';
    img.width = media.width;
    img.height = media.height;
    return img;
  }

  /**
   * Creates a single interactive picture-only project card from a project record.
   */
  function createWorkCard(project, onSelect) {
    const article = document.createElement('article');
    article.className = 'work-card';
    article.dataset.category = project.category;
    article.dataset.id = project.id;

    const trigger = document.createElement('button');
    trigger.className = 'work-card__trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', `Inspect ${project.title}`);

    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'work-card__media-wrap';

    const frame = document.createElement('div');
    frame.className = `work-frame ${project.frameClass}`;
    frame.appendChild(createMediaNode(project.media));

    mediaWrap.appendChild(frame);
    trigger.appendChild(mediaWrap);
    trigger.addEventListener('click', () => onSelect(article, trigger));

    article.appendChild(trigger);
    return article;
  }

  /**
   * Renders the project gallery grid, synchronizes category counts, and wires filters.
   */
  Portfolio.initWorksGallery = function initWorksGallery({ onSelectCard }) {
    const grid = document.getElementById('works-grid');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const liveStatus = document.getElementById('works-live-status');
    const projects = Portfolio.PROJECTS || [];
    const categoryLabels = Portfolio.CATEGORY_LABELS || {};

    if (!grid) {
      return { getVisibleCards: () => [] };
    }

    const workCards = projects.map((project) => createWorkCard(project, onSelectCard));
    grid.replaceChildren(...workCards);

    // Sync filter count badges with actual project data
    const counts = projects.reduce(
      (acc, project) => {
        acc.all += 1;
        acc[project.category] = (acc[project.category] || 0) + 1;
        return acc;
      },
      { all: 0 }
    );

    document.querySelectorAll('.filter-count[data-count]').forEach((badge) => {
      const key = badge.dataset.count;
      if (key && Object.prototype.hasOwnProperty.call(counts, key)) {
        badge.textContent = String(counts[key]);
      }
    });

    function getVisibleCards() {
      return workCards.filter((card) => !card.classList.contains('is-hidden'));
    }

    function applyFilter(filterKey) {
      let visibleCount = 0;

      workCards.forEach((card) => {
        const matches = filterKey === 'all' || card.dataset.category === filterKey;
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const isSelected = btn.dataset.filter === filterKey;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
      });

      if (liveStatus) {
        const label = categoryLabels[filterKey] || 'Works';
        const noun = visibleCount === 1 ? 'project' : 'projects';
        liveStatus.textContent =
          filterKey === 'all'
            ? `Showing all ${visibleCount} ${noun}`
            : `Showing ${visibleCount} ${label} ${noun}`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    applyFilter('all');

    return { getVisibleCards };
  };
})();
