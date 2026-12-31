/**
 * Renders the complete HR & Interview portfolio dossier inside any container
 * marked [data-santo-details] (compact & morphism templates) and renders the
 * focused HR Snapshot / Deep Engineering Knowledge panel inside
 * [data-santo-knowledge] (cyber, dossier, atelier, toon, scraper).
 */
(function () {
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildDeepKnowledgeHtml(D) {
    const repoHtml = (D.githubRepos || [])
      .map(
        (r) =>
          `<article class="sd-repo-card">` +
          `  <div class="sd-repo-head">` +
          `    <a class="sd-repo-name" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} ↗</a>` +
          `    <span class="sd-repo-lang">${esc(r.lang)}</span>` +
          `  </div>` +
          `  <p>${esc(r.detail)}</p>` +
          `  <div class="sd-tags"><span class="sd-tag">${esc(r.category)}</span></div>` +
          `</article>`
      )
      .join('');

    const archHtml = (D.architectureDeepDives || [])
      .map(
        (a) =>
          `<article class="sd-arch-card">` +
          `  <h3>${esc(a.title)}</h3>` +
          `  <div class="sd-arch-sum">Source: ${esc(a.repo)} — ${esc(a.summary)}</div>` +
          `  <ul class="sd-bullets">${a.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` +
          `</article>`
      )
      .join('');

    const qaHtml = (D.interviewQA || [])
      .map(
        (item, idx) =>
          `<details class="sd-qa-item"${idx === 0 ? ' open' : ''}>` +
          `  <summary>${esc(item.q)}</summary>` +
          `  <p>${esc(item.a)}</p>` +
          `</details>`
      )
      .join('');

    return (
      `<section class="sd-panel" id="details-repos" data-interview-only>` +
      `  <div class="sd-head"><div><span class="sd-kicker">Interview Deep Dive · Verified GitHub</span><h2>Repository Architecture Index (${(D.githubRepos || []).length} Public Repos)</h2></div><span class="sd-period">github.com/Santo-Sandy</span></div>` +
      `  <div class="sd-repo-grid">${repoHtml}</div>` +
      `</section>` +
      `<section class="sd-panel" id="details-architecture" data-interview-only>` +
      `  <div class="sd-head"><div><span class="sd-kicker">Interview Deep Dive · System Design</span><h2>Architecture Patterns &amp; Trade-Offs</h2></div><span class="sd-period">6 Deep Dives</span></div>` +
      `  <div class="sd-arch-grid">${archHtml}</div>` +
      `</section>` +
      `<section class="sd-panel" id="details-qa" data-interview-only>` +
      `  <div class="sd-head"><div><span class="sd-kicker">Interview Deep Dive · Technical Q&amp;A</span><h2>Engineering Decisions &amp; Discussion Prompts</h2></div><span class="sd-period">${(D.interviewQA || []).length} Topics</span></div>` +
      `  <div class="sd-qa-list">${qaHtml}</div>` +
      `</section>`
    );
  }

  function buildHrBannerAndStrengths(D) {
    const p = D.profile;
    const hr = D.hrSnapshot || { notice: p.availability, focus: [], strengths: [] };
    const cards = (hr.strengths || [])
      .map((s) => `<div class="sd-hr-card"><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`)
      .join('');

    return (
      `<div class="sd-mode-banner" data-hr-only>` +
      `  <div><span class="sd-kicker">HR &amp; Recruiter View</span><h3>${esc(hr.notice)}</h3><p>${esc(p.hrPitch)}</p></div>` +
      `  <button type="button" class="sd-mode-cta" data-switch-audience="interview">Open Interview Mode →</button>` +
      `</div>` +
      `<div class="sd-mode-banner" data-interview-only>` +
      `  <div><span class="sd-kicker">Technical Interview View</span><h3>Architecture deep dives, verified GitHub repos &amp; interactive labs active</h3><p>Includes 14 inspected public repositories (Go 1.24, Spring Boot 3.3 / Java 21, Flutter, Angular 21), system design trade-offs, live labs, and technical Q&amp;A.</p></div>` +
      `  <button type="button" class="sd-mode-cta" data-switch-audience="hr">Switch to HR View →</button>` +
      `</div>` +
      `<section class="sd-panel" data-hr-only>` +
      `  <div class="sd-head"><div><span class="sd-kicker">Hiring Snapshot</span><h2>Why Teams Hire ${esc(p.shortName)}</h2></div><span class="sd-period">${esc(p.role)}</span></div>` +
      `  <div class="sd-tags">${(hr.focus || []).map((f) => `<span class="sd-tag">${esc(f)}</span>`).join('')}</div>` +
      `  <div class="sd-hr-grid">${cards}</div>` +
      `</section>`
    );
  }

  function wireSwitchButtons(rootEl) {
    rootEl.querySelectorAll('[data-switch-audience]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-switch-audience');
        window.PortfolioThemeBridge?.setAudience(mode);
      });
    });
  }

  function renderDetails(mount) {
    const D = window.SANTO_DATA;
    if (!D || !mount) return;
    const p = D.profile;

    const metricsHtml = D.highlights
      .map((m) => `<div class="sd-metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span><small>${esc(m.note)}</small></div>`)
      .join('');

    const expHtml = D.experience
      .map(
        (e) =>
          `<article class="sd-entry">` +
          `<div class="sd-entry-top"><h3>${esc(e.role)}</h3><span class="sd-period">${esc(e.period)}</span></div>` +
          `<div class="sd-org">${esc(e.org)}</div>` +
          `<ul class="sd-bullets">${e.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` +
          `<div class="sd-tags">${e.tags.map((t) => `<span class="sd-tag">${esc(t)}</span>`).join('')}</div>` +
          `</article>`
      )
      .join('');

    const eduHtml = D.education
      .map(
        (ed) =>
          `<article class="sd-entry">` +
          `<div class="sd-entry-top"><h3>${esc(ed.degree)}</h3><span class="sd-period">${esc(ed.period)}</span></div>` +
          `<div class="sd-org">${esc(ed.org)}</div>` +
          `<p class="sd-entry-detail">${esc(ed.detail)}</p>` +
          `</article>`
      )
      .join('');

    const awardsHtml = D.awards
      .map(
        (aw) =>
          `<article class="sd-entry">` +
          `<div class="sd-entry-top"><h3>${esc(aw.title)}</h3><span class="sd-period">${esc(aw.rank)}</span></div>` +
          `<p class="sd-entry-detail">${esc(aw.detail)}</p>` +
          `</article>`
      )
      .join('');

    const skillsHtml = D.skills
      .map(
        (sk) =>
          `<article class="sd-skill-card">` +
          `<h3>${esc(sk.domain)}</h3>` +
          `<p>${esc(sk.note)}</p>` +
          `<div class="sd-tags">${sk.items.map((it) => `<span class="sd-tag">${esc(it)}</span>`).join('')}</div>` +
          `</article>`
      )
      .join('');

    const projectsHtml = D.projects
      .map(
        (pr) =>
          `<article class="sd-proj-card">` +
          `<div class="sd-proj-top"><span>#${esc(pr.num)} · ${esc(pr.domain)}</span><span>${esc(pr.year)}</span></div>` +
          `<h3>${esc(pr.title)}</h3>` +
          `<div class="sd-proj-role">${esc(pr.role)}</div>` +
          `<p>${esc(pr.summary)}</p>` +
          `<div class="sd-tags">${pr.stack.map((st) => `<span class="sd-tag">${esc(st)}</span>`).join('')}</div>` +
          `<div class="sd-proj-foot"><span class="sd-outcome">${esc(pr.outcome)}</span>` +
          `<a class="sd-repo" href="${esc(pr.repo)}" target="_blank" rel="noopener noreferrer">${pr.repo.includes('github.com/Santo-Sandy/') ? 'Source Repo ↗' : 'GitHub ↗'}</a></div>` +
          `</article>`
      )
      .join('');

    mount.classList.add('sd-suite');
    mount.innerHTML =
      buildHrBannerAndStrengths(D) +
      `<section class="sd-panel" id="details-about">` +
      `  <div class="sd-head"><div><span class="sd-kicker">01 · Profile &amp; Impact</span><h2>${esc(p.fullName)} (${esc(p.shortName)}) — ${esc(p.role)}</h2></div><span class="sd-period">${esc(p.availability)}</span></div>` +
      `  <p class="sd-summary">${esc(p.summary)}</p>` +
      `  <div class="sd-metrics">${metricsHtml}</div>` +
      `</section>` +
      `<div class="sd-two">` +
      `  <section class="sd-panel" id="details-experience">` +
      `    <div class="sd-head"><div><span class="sd-kicker">02 · Work History</span><h2>Experience Timeline</h2></div><span class="sd-period">Kriyatec</span></div>` +
      `    <div class="sd-timeline">${expHtml}</div>` +
      `  </section>` +
      `  <section class="sd-panel" id="details-education">` +
      `    <div class="sd-head"><div><span class="sd-kicker">03 · Academics &amp; Recognition</span><h2>Education &amp; Awards</h2></div><span class="sd-period">2021–2026</span></div>` +
      `    <div class="sd-timeline">${eduHtml}${awardsHtml}</div>` +
      `  </section>` +
      `</div>` +
      `<section class="sd-panel" id="details-skills">` +
      `  <div class="sd-head"><div><span class="sd-kicker">04 · Full Stack Index</span><h2>Categorized Technical Skills</h2></div><span class="sd-period">5 Domains</span></div>` +
      `  <div class="sd-skills-grid">${skillsHtml}</div>` +
      `</section>` +
      `<section class="sd-panel" id="details-projects">` +
      `  <div class="sd-head"><div><span class="sd-kicker">05 · Complete Case Index</span><h2>All 8 Shipped Projects &amp; Outcomes</h2></div><span class="sd-period">2024–2026</span></div>` +
      `  <div class="sd-proj-grid">${projectsHtml}</div>` +
      `</section>` +
      buildDeepKnowledgeHtml(D) +
      `<section class="sd-panel" id="details-contact">` +
      `  <div class="sd-head"><div><span class="sd-kicker">Direct Contact</span><h2>Get in Touch</h2></div><span class="sd-period">IST (UTC+5:30)</span></div>` +
      `  <div class="sd-contact-grid">` +
      `    <div class="sd-contact-item"><span>Email</span><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></div>` +
      `    <div class="sd-contact-item"><span>Phone</span><a href="${esc(p.phoneHref)}">${esc(p.phone)}</a></div>` +
      `    <div class="sd-contact-item"><span>GitHub</span><a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${esc(p.githubHandle)} ↗</a></div>` +
      `    <div class="sd-contact-item"><span>LinkedIn</span><a href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(p.linkedinLabel)} ↗</a></div>` +
      `    <div class="sd-contact-item"><span>Location</span><strong>${esc(p.location)}</strong></div>` +
      `  </div>` +
      `</section>`;
    wireSwitchButtons(mount);
  }

  function renderKnowledgeOnly(mount) {
    const D = window.SANTO_DATA;
    if (!D || !mount) return;
    mount.classList.add('sd-suite', 'sd-knowledge-wrap');
    mount.innerHTML = buildHrBannerAndStrengths(D) + buildDeepKnowledgeHtml(D);
    wireSwitchButtons(mount);
  }

  function boot() {
    document.querySelectorAll('[data-santo-details]').forEach(renderDetails);
    document.querySelectorAll('[data-santo-knowledge]').forEach(renderKnowledgeOnly);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
