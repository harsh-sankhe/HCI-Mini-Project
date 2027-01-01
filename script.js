/* ==========================================================
   Harsh Sankhe — portfolio
   script.js  (vanilla JS, no dependencies)

   To add a project link, fill in the `repo` or `demo` field of that
   project below. A link button only appears when a URL is set.
   ========================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Content ---------- */
  const CONFIG = {
    email: 'harshsankhe06@gmail.com',
    github: 'https://github.com/harsh-sankhe',
    linkedin: 'https://www.linkedin.com/in/harsh-sankhe'
  };

  const PROJECTS = [
    {
      id: 'voice2english',
      title: 'Voice2English',
      date: 'Jul – Oct 2025',
      tags: ['AI/ML'],
      summary: 'End-to-end speech-to-English translation: speech recognition followed by machine translation.',
      description: 'A pipeline that listens to speech and produces English text, built from a speech recogniser and a translation model.',
      highlights: [
        'Built an end-to-end speech recognition and machine translation pipeline.',
        'Implemented a hybrid CNN-BiLSTM-CTC recogniser with a Transformer encoder-decoder for multi-accent speech.',
        'Designed and trained a Transformer translation model on the Hindi subset of the Bhashaanuvaad dataset.',
        'Generated Mel-spectrogram features and evaluated results with BLEU and word error rate.'
      ],
      tech: ['Python', 'PyTorch', 'NumPy', 'Matplotlib'],
      repo: 'https://lnkd.in/dEVaBsWP',
      demo: ''
    },
    {
      id: 'intrusion-detection',
      title: 'AI Intrusion Detection Dashboard',
      date: 'Dec 2025 – Jan 2026',
      tags: ['AI/ML', 'Full-stack'],
      summary: 'Real-time network attack detection with live alerts on a React dashboard.',
      description: 'A real-time intrusion detection system that classifies network traffic and streams threat alerts to a live dashboard.',
      highlights: [
        'Built a real-time intrusion detection system on the CIC-IDS-2017 dataset.',
        'Developed ML pipelines for binary and multi-class attack classification, with feature engineering and model evaluation.',
        'Added WebSocket communication for live threat monitoring and dynamic alerts.',
        'Designed a FastAPI backend and an interactive React dashboard with Recharts for real-time analytics.'
      ],
      tech: ['Python', 'Scikit-learn', 'FastAPI', 'React', 'WebSockets'],
      repo: '',
      demo: ''
    },
    {
      id: 'resumind',
      title: 'Resumind: AI Resume Analyzer',
      date: 'May – Jun 2026',
      tags: ['Full-stack', 'AI/ML'],
      summary: 'Full-stack platform that scores resumes against ATS standards and gives role-specific feedback.',
      description: 'A resume analysis platform that reads an uploaded PDF and returns an ATS score with strengths, weaknesses and suggestions.',
      highlights: [
        'Built a full-stack AI resume analysis platform for ATS evaluation and role-specific feedback.',
        'Implemented a PDF parsing pipeline that uses the Gemini API to generate ATS scores and improvement suggestions.',
        'Built a responsive React and TypeScript frontend with resume preview, analysis history and interactive feedback dashboards.',
        'Designed an Express.js backend for secure file uploads, resume processing and RESTful evaluation endpoints.'
      ],
      tech: ['React', 'TypeScript', 'Express.js', 'Gemini API'],
      repo: '',
      demo: ''
    },
    {
      id: 'ragnify',
      title: 'RAGNIFY: Adaptive RAG Research Intelligence',
      date: '2026 – 2027',
      tags: ['AI/ML', 'Full-stack'],
      summary: 'Adaptive RAG system for exploring multiple research papers with hybrid retrieval and page-level citations.',
      description: 'A research intelligence system that lets users upload multiple academic PDFs, ask questions across documents, inspect retrieved passages and receive grounded AI-generated answers with document and page-level citations.',
      highlights: [
        'Built a multi-PDF research assistant with page-wise PDF extraction, overlapping text chunking and document metadata storage.',
        'Implemented semantic retrieval with Sentence Transformers and FAISS, keyword retrieval with BM25, and hybrid ranking using Reciprocal Rank Fusion (RRF).',
        'Integrated Cross-Encoder reranking to improve the relevance of retrieved passages.',
        'Designed an Adaptive RAG workflow with LangGraph to route queries, select retrieval strategies, assess evidence sufficiency and retry retrieval when needed.',
        'Integrated Google Gemini through LangChain to generate evidence-grounded answers with document and page citations.',
        'Built an evaluation dashboard comparing Vector, Hybrid, Hybrid + Reranking and Adaptive RAG using Precision@K, Recall@K, MRR and latency.'
      ],
      tech: [
        'Python',
        'FastAPI',
        'Streamlit',
        'LangChain',
        'LangGraph',
        'Gemini',
        'FAISS',
        'BM25',
        'Cross-Encoder',
        'Sentence Transformers',
        'PyMuPDF',
        'SQLite'
      ],
      repo: 'https://github.com/harsh-sankhe/Ragnify',
      demo: 'https://github.com/harsh-sankhe/Ragnify/releases/download/v1.0.0/Ragnify-Demo-Video.mov',
      demoLabel: 'Watch project demo'
    }
  ];

  const CATEGORIES = ['AI/ML', 'Full-stack'];

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const reducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));

  const toastEl = $('#toast');
  let toastTimer;

  function toast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = setTimeout(
      () => toastEl.classList.remove('is-visible'),
      3500
    );
  }

  /* ---------- Links ---------- */
  $$('[data-link]').forEach((a) => {
    a.href = CONFIG[a.dataset.link];
  });

  const mailLink = $('[data-email-link]');

  if (mailLink) {
    mailLink.href = 'mailto:' + CONFIG.email;
  }

  const yearEl = $('#year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  const THEME_KEY = 'portfolio-theme';
  const themeMeta = $('meta[name="theme-color"]');

  function readTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;

    themeBtn.setAttribute(
      'aria-pressed',
      String(theme === 'light')
    );

    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        theme === 'light' ? '#f3f2ee' : '#0f1217'
      );
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {
        /* storage unavailable */
      }
    }
  }

  const savedTheme = readTheme();

  applyTheme(
    savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : 'dark',
    false
  );

  themeBtn.addEventListener('click', () => {
    const next =
      root.dataset.theme === 'light' ? 'dark' : 'light';

    applyTheme(next, true);

    toast(
      next === 'light'
        ? 'Light theme on.'
        : 'Dark theme on.'
    );
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-toggle');
  const nav = $('#site-nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);

    menuBtn.setAttribute(
      'aria-expanded',
      String(open)
    );

    menuBtn.setAttribute(
      'aria-label',
      open ? 'Close menu' : 'Open menu'
    );
  }

  menuBtn.addEventListener('click', () => {
    setMenu(
      menuBtn.getAttribute('aria-expanded') !== 'true'
    );
  });

  document.addEventListener('click', (e) => {
    if (
      menuBtn.getAttribute('aria-expanded') === 'true' &&
      !nav.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      menuBtn.getAttribute('aria-expanded') === 'true'
    ) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  window
    .matchMedia('(min-width: 861px)')
    .addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });

  /* ---------- Smooth in-page navigation ---------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');

    if (!link) return;

    const id = link.getAttribute('href').slice(1);

    if (!id) return;

    const target = document.getElementById(id);

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: reducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });

    try {
      history.pushState(null, '', '#' + id);
    } catch (err) {
      /* ignore in sandboxed frames */
    }

    if (
      !target.matches(
        'input, textarea, select, button, a, [tabindex]'
      )
    ) {
      target.setAttribute('tabindex', '-1');
    }

    target.focus({ preventScroll: true });

    setMenu(false);
  });

  /* ---------- Scroll progress and active section ---------- */
  const progressBar = $('#progress-bar');
  const sections = $$('main section[id]');
  const navLinks = $$('.nav-link');

  let ticking = false;

  function updateOnScroll() {
    ticking = false;

    const doc = document.documentElement;

    const max = doc.scrollHeight - window.innerHeight;

    const pct =
      max > 0
        ? Math.min(
            100,
            Math.max(
              0,
              (window.scrollY / max) * 100
            )
          )
        : 0;

    progressBar.style.width = pct + '%';

    let current = sections[0]
      ? sections[0].id
      : '';

    const marker = window.innerHeight * 0.3;

    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= marker) {
        current = s.id;
      }
    });

    if (
      window.innerHeight + window.scrollY >=
        doc.scrollHeight - 4 &&
      sections.length
    ) {
      current = sections[sections.length - 1].id;
    }

    navLinks.forEach((l) => {
      if (l.getAttribute('href') === '#' + current) {
        l.setAttribute('aria-current', 'true');
      } else {
        l.removeAttribute('aria-current');
      }
    });
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener(
    'scroll',
    requestUpdate,
    { passive: true }
  );

  window.addEventListener('resize', requestUpdate);

  updateOnScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('.reveal');

  if (
    'IntersectionObserver' in window &&
    !reducedMotion()
  ) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Projects: render, filter, search ---------- */
  const list = $('#project-grid');
  const filtersEl = $('#filters');
  const searchInput = $('#project-search');
  const statusEl = $('#results-status');
  const emptyEl = $('#empty-state');

  const state = {
    category: 'All',
    query: ''
  };

  function buildFilters() {
    const cats = ['All', ...CATEGORIES];

    filtersEl.innerHTML = cats
      .map((c) => {
        const n =
          c === 'All'
            ? PROJECTS.length
            : PROJECTS.filter((p) =>
                p.tags.includes(c)
              ).length;

        return `
          <button
            class="filter-btn"
            type="button"
            data-filter="${esc(c)}"
            aria-pressed="${c === state.category}"
          >
            ${esc(c)}
            <span class="count">${n}</span>
          </button>
        `;
      })
      .join('');
  }

  function syncFilterButtons() {
    $$('.filter-btn', filtersEl).forEach((b) => {
      b.setAttribute(
        'aria-pressed',
        String(b.dataset.filter === state.category)
      );
    });
  }

  function matches(p) {
    if (
      state.category !== 'All' &&
      !p.tags.includes(state.category)
    ) {
      return false;
    }

    const q = state.query.trim().toLowerCase();

    if (!q) return true;

    return [
      p.title,
      p.summary,
      p.description,
      p.tags.join(' '),
      p.tech.join(' '),
      p.highlights.join(' ')
    ]
      .join(' ')
      .toLowerCase()
      .includes(q);
  }

  function renderProjects() {
    const shown = PROJECTS.filter(matches);

    list.innerHTML = shown
      .map(
        (p) => `
          <li class="prow">
            <p class="prow-date">${esc(p.date)}</p>

            <div>
              <h3>
                <button
                  class="prow-open"
                  type="button"
                  data-project="${esc(p.id)}"
                  aria-haspopup="dialog"
                >
                  ${esc(p.title)}
                </button>
              </h3>

              <p class="prow-sum">
                ${esc(p.summary)}
              </p>

              <p class="prow-meta">
                <span class="prow-tags">
                  ${esc(p.tags.join(' · '))}
                </span>

                <span>
                  ${esc(p.tech.join(', '))}
                </span>
              </p>
            </div>

            <span class="prow-go" aria-hidden="true">
              Details →
            </span>
          </li>
        `
      )
      .join('');

    emptyEl.hidden = shown.length > 0;
    list.hidden = shown.length === 0;

    const parts = [
      `Showing ${shown.length} of ${PROJECTS.length} projects`
    ];

    if (state.category !== 'All') {
      parts.push(state.category);
    }

    if (state.query.trim()) {
      parts.push(`“${state.query.trim()}”`);
    }

    statusEl.textContent = parts.join(' · ');
  }

  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');

    if (!btn) return;

    state.category = btn.dataset.filter;

    syncFilterButtons();
    renderProjects();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderProjects();
  });

  $('#reset-filters').addEventListener('click', () => {
    state.category = 'All';
    state.query = '';

    searchInput.value = '';

    syncFilterButtons();
    renderProjects();

    searchInput.focus();
  });

  buildFilters();
  renderProjects();

  /* ---------- Project modal ---------- */
  const modal = $('#project-modal');

  const supportsDialog =
    typeof modal.showModal === 'function';

  let lastTrigger = null;
  let modalOpen = false;

  function linkButton(label, url) {
    const a = document.createElement('a');

    a.className = 'btn btn-primary btn-sm';
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;

    return a;
  }

  function openModal(project, trigger) {
    lastTrigger = trigger;

    $('#modal-category').textContent =
      `${project.tags.join(' · ')} · ${project.date}`;

    $('#modal-title').textContent = project.title;

    $('#modal-desc').textContent =
      project.description;

    $('#modal-highlights').innerHTML =
      project.highlights
        .map((h) => `<li>${esc(h)}</li>`)
        .join('');

    $('#modal-tech').textContent =
      project.tech.join(', ');

    const links = [];

    if (project.repo) {
      links.push(
        linkButton('View source code', project.repo)
      );
    }

    if (project.demo) {
      links.push(
        linkButton(
          project.demoLabel || 'View live demo',
          project.demo
        )
      );
    }

    $('#modal-links').replaceChildren(...links);

    if (supportsDialog) {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }

    modalOpen = true;

    root.classList.add('modal-open');

    $('#modal-close-x').focus();
  }

  function afterClose() {
    if (!modalOpen) return;

    modalOpen = false;

    root.classList.remove('modal-open');

    if (
      lastTrigger &&
      document.contains(lastTrigger)
    ) {
      lastTrigger.focus();
    }
  }

  function closeModal() {
    if (supportsDialog) {
      if (modal.open) modal.close();
    } else {
      modal.removeAttribute('open');
    }

    afterClose();
  }

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project]');

    if (!btn) return;

    const project = PROJECTS.find(
      (p) => p.id === btn.dataset.project
    );

    if (project) {
      openModal(project, btn);
    }
  });

  $('#modal-close-x').addEventListener(
    'click',
    closeModal
  );

  $('#modal-close').addEventListener(
    'click',
    closeModal
  );

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  modal.addEventListener('close', afterClose);

  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      !supportsDialog &&
      modalOpen
    ) {
      closeModal();
    }
  });
})();