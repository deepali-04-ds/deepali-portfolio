import gsap from 'gsap';
import './archive.css';
import { projects } from './project.js';

const categoryNames = { visual: 'VISUAL DESIGN', brochure: 'BROCHURE', digital: 'DIGITAL' };
const counts = projects.reduce((result, project) => {
  result[project.cat] = (result[project.cat] || 0) + 1;
  return result;
}, {});
const filtersMarkup = [
  ['all', 'ALL PROJECTS', projects.length],
  ['visual', 'VISUAL WORK', counts.visual || 0],
  ['brochure', 'BROCHURE', counts.brochure || 0],
  ['digital', 'DIGITAL', counts.digital || 0]
].filter(([key]) => key === 'all' || counts[key]).map(([key, label, count], index) => `
  <button class="filter ${index === 0 ? 'active' : ''}" data-filter="${key}">${label} <span>${String(count).padStart(2, '0')}</span></button>
`).join('');

document.querySelector('#archive-app').innerHTML = `
<main class="archive-shell">
  <nav class="archive-nav"><a class="archive-brand" href="/">DS<span>.</span></a><a class="back-home" href="/">← BACK TO PORTFOLIO</a></nav>
  <header class="archive-hero">
    <div class="archive-hero-3d" aria-hidden="true"><span>VISUAL ARCHIVE</span><i></i><b></b></div>
    <div class="archive-kicker">02 / THE COMPLETE VISUAL ARCHIVE</div>
    <h1>Every idea has<br><em>a visual story.</em></h1>
    <p>A complete collection of 57 original poster designs, campaigns and visual experiments.</p>
    <div class="archive-stats"><span><b>57</b> ORIGINAL PROJECT IMAGES</span><span><b>${String(projects.length).padStart(2, '0')}</b> VISUAL PROJECTS</span><span>POSTERS · CAMPAIGNS · BRAND STORIES</span></div>
  </header>
  <section class="archive-content">
    <div class="archive-toolbar"><div><span class="archive-kicker">EXPLORE THE WORK</span><h2>Visual <em>index</em></h2></div>
      <div class="filters" role="group" aria-label="Filter projects">${filtersMarkup}</div>
    </div>
    <div class="archive-grid" id="archive-grid">
      ${projects.map(p => `
        <article class="archive-card" data-category="${p.cat}">
          <a class="archive-art ${p.cat}" ${p.href ? `href="${p.href}" target="_blank" rel="noopener"` : `href="${p.img}" target="_blank" rel="noopener"`} aria-label="Open ${p.title}">
            ${p.img ? `<img src="${p.img}" alt="${p.title}" loading="lazy">` : `<div class="archive-art-type"><small>${p.n} / ${(categoryNames[p.cat] || p.cat).toUpperCase()}</small><b>${p.art.split('|')[0]}</b><span>${p.art.split('|')[1]}</span><i>OPEN PROJECT ↗</i></div>`}
            <span class="archive-art-index">${p.n} / ${String(projects.length).padStart(2, '0')}</span>
          </a>
          <div class="archive-card-meta"><span>${categoryNames[p.cat] || p.cat.toUpperCase()}</span><span>2026</span></div>
          <h3>${p.title}</h3><p>${p.desc}</p>
        </article>
      `).join('')}
    </div>
  </section>
  <footer class="archive-footer"><span>DEEPALI SINGH © 2026</span><a href="mailto:hello@deepalisingh.com">LET'S CREATE SOMETHING ↗</a></footer>
</main>`;

const cards = [...document.querySelectorAll('.archive-card')];
const filters = [...document.querySelectorAll('.filter')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  const selected = button.dataset.filter;
  cards.forEach(card => {
    const visible = selected === 'all' || card.dataset.category === selected;
    card.hidden = !visible;
    if (visible) { card.classList.remove('is-visible'); requestAnimationFrame(() => card.classList.add('is-visible')); }
  });
}));
const observer = new IntersectionObserver((entries, currentObserver) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); currentObserver.unobserve(entry.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
cards.forEach((card, index) => { card.style.setProperty('--delay', `${(index % 3) * 75}ms`); observer.observe(card); });
gsap.from('.archive-hero h1,.archive-hero p,.archive-stats', { y: 34, opacity: 0, duration: 1.15, stagger: 0.14, ease: 'power3.out', delay: 0.18 });
