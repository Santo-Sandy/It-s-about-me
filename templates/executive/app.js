(function () {
  const D = window.SANTO_DATA || {};
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function projectBucket(p) {
    const d = String(p.domain || '').toLowerCase();
    const r = String(p.role || '').toLowerCase();
    const t = String(p.title || '').toLowerCase();
    const st = (p.stack || []).join(' ').toLowerCase();
    if (d.includes('web') || (st.includes('angular') && !st.includes('spring') && !st.includes('flutter'))) return 'Web';
    if (r.includes('backend engineer') && !r.includes('mobile')) return 'Backend';
    if (r.includes('full-stack') || (r.includes('mobile') && r.includes('backend'))) return 'Full-Stack';
    if (st.includes('flutter') || r.includes('android') || t.includes('mobile')) return 'Mobile';
    return 'Full-Stack';
  }

  function initTheme() {
    const btn = document.getElementById('themeToggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function apply(dark) {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      meta?.setAttribute('content', dark ? '#0b0f17' : '#f8fafc');
      try { localStorage.setItem('executive_theme', dark ? 'dark' : 'light'); } catch (_) {}
      document.querySelectorAll('[data-theme-label]').forEach((el) => {
        el.textContent = dark ? 'Dark' : 'Light';
      });
      btn?.setAttribute('aria-pressed', String(dark));
      btn?.setAttribute('aria-label', `Switch to ${dark ? 'Light' : 'Dark'} theme`);
    }
    const cur = document.documentElement.getAttribute('data-theme') === 'dark';
    apply(cur);
    btn?.addEventListener('click', () => apply(document.documentElement.getAttribute('data-theme') !== 'dark'));
  }

  function renderSkills() {
    const mount = document.getElementById('execSkills');
    const skills = D.skills || [];
    if (!mount) return;
    mount.innerHTML = skills
      .map(
        (sk) =>
          `<article class="skill-card">` +
          `  <div class="skill-card-head"><h3>${esc(sk.domain)}</h3><span class="skill-count">${sk.items.length} tools</span></div>` +
          `  <p>${esc(sk.note)}</p>` +
          `  <div class="tag-row">${sk.items.map((it) => `<span class="tag">${esc(it)}</span>`).join('')}</div>` +
          `</article>`
      )
      .join('');
    document.getElementById('cntSkills').textContent = String(skills.length);
    document.getElementById('skillsMeta').textContent = `${skills.length} Domains`;
  }

  function renderProjects() {
    const projects = (D.projects || []).map((p) => ({ ...p, bucket: projectBucket(p) }));
    const mount = document.getElementById('execProjects');
    const filterBar = document.getElementById('projFilters');
    if (!mount || !filterBar) return;

    const cats = ['All', 'Mobile', 'Backend', 'Full-Stack', 'Web'].filter(
      (c) => c === 'All' || projects.some((p) => p.bucket === c)
    );
    let active = 'All';

    function draw() {
      const shown = active === 'All' ? projects : projects.filter((p) => p.bucket === active);
      mount.innerHTML = shown
        .map(
          (pr) =>
            `<article class="proj-card">` +
            `  <div class="proj-meta"><span>#${esc(pr.num)} · ${esc(pr.domain)}</span><span>${esc(pr.year)}</span></div>` +
            `  <h3>${esc(pr.title)}</h3>` +
            `  <div class="proj-role">${esc(pr.role)}</div>` +
            `  <p>${esc(pr.summary)}</p>` +
            `  <div class="tag-row">${pr.stack.map((st) => `<span class="tag">${esc(st)}</span>`).join('')}</div>` +
            `  <div class="proj-foot">` +
            `    <span class="proj-outcome">${esc(pr.outcome)}</span>` +
            `    <a class="proj-link" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Source Repo ↗' : 'GitHub ↗'}</a>` +
            `  </div>` +
            `</article>`
        )
        .join('');
    }

    filterBar.innerHTML = cats
      .map((c) => {
        const n = c === 'All' ? projects.length : projects.filter((p) => p.bucket === c).length;
        return `<button type="button" role="tab" class="filter-btn" data-cat="${esc(c)}" aria-selected="${c === 'All'}">${esc(c)} (${n})</button>`;
      })
      .join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat;
        filterBar.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-selected', String(b.dataset.cat === active));
        });
        draw();
      });
    });

    document.getElementById('cntProjects').textContent = String(projects.length);
    draw();
  }

  function renderKnowledge() {
    const repos = D.githubRepos || [];
    const arch = D.architectureDeepDives || [];
    const qa = D.interviewQA || [];

    const repoMount = document.getElementById('execRepos');
    const emptyMsg = document.getElementById('repoEmpty');
    const search = document.getElementById('repoSearch');

    function drawRepos(q) {
      if (!repoMount) return;
      const needle = String(q || '').trim().toLowerCase();
      const list = needle
        ? repos.filter((r) => `${r.name} ${r.lang} ${r.category} ${r.detail}`.toLowerCase().includes(needle))
        : repos;
      repoMount.innerHTML = list
        .map(
          (r) =>
            `<article class="repo-card">` +
            `  <div class="repo-top">` +
            `    <a class="repo-name" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} ↗</a>` +
            `    <span class="repo-lang">${esc(r.lang)}</span>` +
            `  </div>` +
            `  <p>${esc(r.detail)}</p>` +
            `  <span class="repo-cat">${esc(r.category)}</span>` +
            `</article>`
        )
        .join('');
      if (emptyMsg) emptyMsg.hidden = list.length > 0;
    }

    drawRepos('');
    search?.addEventListener('input', () => drawRepos(search.value));

    const archMount = document.getElementById('execArch');
    if (archMount) {
      archMount.innerHTML = arch
        .map(
          (a) =>
            `<article class="arch-card">` +
            `  <h4>${esc(a.title)}</h4>` +
            `  <div class="arch-src">${esc(a.repo)} — ${esc(a.summary)}</div>` +
            `  <ul>${a.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` +
            `</article>`
        )
        .join('');
    }

    const qaMount = document.getElementById('execQa');
    if (qaMount) {
      qaMount.innerHTML = qa
        .map(
          (item, idx) =>
            `<details class="qa-item"${idx === 0 ? ' open' : ''}>` +
            `  <summary>${esc(item.q)}</summary>` +
            `  <p>${esc(item.a)}</p>` +
            `</details>`
        )
        .join('');
    }

    document.getElementById('cntRepos').textContent = String(repos.length);
    document.getElementById('cntArch').textContent = String(arch.length);
    document.getElementById('cntQa').textContent = String(qa.length);
    document.getElementById('cntKnowledge').textContent = String(repos.length + arch.length + qa.length);
  }

  function initScrollUi() {
    const readBar = document.getElementById('readBar');
    const toTop = document.getElementById('toTopBtn');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    const sections = ['skills', 'projects', 'knowledge']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (readBar) readBar.style.width = `${Math.min(100, (y / max) * 100)}%`;
      if (toTop) toTop.hidden = y < 380;

      let activeId = 'skills';
      for (const sec of sections) {
        if (y + 140 >= sec.offsetTop) activeId = sec.id;
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === activeId));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    onScroll();

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in-view');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('in-view'));
    }
  }

  function boot() {
    initTheme();
    renderSkills();
    renderProjects();
    renderKnowledge();
    initScrollUi();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
