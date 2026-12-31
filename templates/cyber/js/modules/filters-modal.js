/**
 * Reusable category filtering for Skills and Projects, plus the Project Detail Modal.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  /**
   * Wires a reusable filter button bar to target items by space-separated `data-category`.
   */
  function initFilterGroup({ buttonSelector, itemSelector, dataAttr, hideTransform, duration = 220, sfx }) {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    if (!buttons.length || !items.length) return;

    const pendingTimers = new WeakMap();

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset[dataAttr] || 'all';

        items.forEach((item) => {
          const existing = pendingTimers.get(item);
          if (existing) {
            clearTimeout(existing);
            pendingTimers.delete(item);
          }

          const categories = (item.dataset.category || '').trim().split(/\s+/).filter(Boolean);
          const matches = filter === 'all' || categories.includes(filter);

          if (matches) {
            item.style.display = '';
            item.classList.remove('from-top');
            item.classList.add('visible', 'settled');
            // Force reflow so opacity/transform transitions play cleanly from hidden state
            void item.offsetWidth;
            item.style.opacity = '1';
            item.style.transform = '';
            item.querySelectorAll('.gauge-fill').forEach((fill) => {
              const pct = fill.style.getPropertyValue('--percent') || '0';
              fill.style.strokeDashoffset = `calc(251.2 - (251.2 * ${pct}) / 100)`;
            });
          } else {
            item.style.opacity = '0';
            item.style.transform = hideTransform;
            const timer = setTimeout(() => {
              item.style.display = 'none';
              pendingTimers.delete(item);
            }, duration);
            pendingTimers.set(item, timer);
          }
        });
      });
    });
  }

  function renderProjectSections(sections) {
    return sections
      .map((sec) => {
        let content = '';
        if (sec.text) {
          content += `<p>${sec.text}</p>`;
        }
        if (sec.html) {
          content += `<p>${sec.html}</p>`;
        }
        if (sec.architecture) {
          const nodes = sec.architecture
            .map((node, idx) => {
              const isLast = idx === sec.architecture.length - 1;
              const arrow =
                !isLast && !node.noArrowAfter
                  ? `<div class="arch-arrow"><i class="fas fa-arrow-right"></i></div>`
                  : '';
              return `<div class="arch-node"><i class="${node.icon}"></i> ${node.label}</div>${arrow}`;
            })
            .join('');
          content += `<div class="arch-diagram">${nodes}</div>`;
        }
        if (sec.bullets) {
          const list = sec.bullets
            .map((b) => `<li><strong>${b.label}:</strong> ${b.text}</li>`)
            .join('');
          content += `<ul>${list}</ul>`;
        }
        return `<div class="pm-section"><h4>${sec.heading}</h4>${content}</div>`;
      })
      .join('');
  }

  function initProjectModal(sfx) {
    const pmModal = document.getElementById('projectModal');
    if (!pmModal) return;

    const pmBadge = document.getElementById('pmBadge');
    const pmTitle = document.getElementById('pmTitle');
    const pmBody = document.getElementById('pmBody');
    const pmRepoLink = document.getElementById('pmRepoLink');

    function openModal(key) {
      const data = Portfolio.data?.getProject(key);
      if (!data) return;
      if (pmBadge) pmBadge.textContent = data.badge;
      if (pmTitle) pmTitle.textContent = data.title;
      if (pmBody) pmBody.innerHTML = renderProjectSections(data.sections || []);
      if (pmRepoLink) pmRepoLink.href = data.repo || 'https://github.com/Santo-Sandy';
      pmModal.classList.add('show');
      pmModal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      pmModal.classList.remove('show');
      pmModal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.inspect-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        sfx.playClick();
        openModal(btn.dataset.proj);
      });
    });

    document.getElementById('pmClose')?.addEventListener('click', closeModal);
    pmModal.querySelector('.pm-overlay')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pmModal.classList.contains('show')) {
        closeModal();
      }
    });
  }

  Portfolio.initFiltersAndModals = function initFiltersAndModals() {
    initFilterGroup({
      buttonSelector: '[data-skill-filter]',
      itemSelector: '.gauge-card, .skill-group',
      dataAttr: 'skillFilter',
      hideTransform: 'scale(0.9)',
      duration: 200,
      sfx: Portfolio.sfx,
    });

    initFilterGroup({
      buttonSelector: '[data-proj-filter]',
      itemSelector: '.proj-card',
      dataAttr: 'projFilter',
      hideTransform: 'translateY(20px)',
      duration: 250,
      sfx: Portfolio.sfx,
    });

    initProjectModal(Portfolio.sfx);
  };
})(window);
