/* ==========================================================================
   Paramdeep Singh — Portfolio Interactivity
   Certificates Gallery, Lightbox Modal, Theme Toggle, Nav & WhatsApp Redirect
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919417428901';

  /* ------------------------------------------------------------------------
     Verified Certificates Dataset (strictly mapped to param/assets/)
     ------------------------------------------------------------------------ */
  const certificates = [
    // Awards & Leadership Highlights first for high impact in "All"
    {
      file: 'assets/cert-icmr-scientific-writing.png',
      title: 'NIeCer 103: Scientific Writing in Health Research',
      issuer: 'ICMR-National Institute of Epidemiology · SWAYAM',
      date: 'Aug 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Score: 99% · Roll No: NIeCer103_42010'
    },
    {
      file: 'assets/cert-achievement-ferment-cafe-3rd.png',
      title: '3rd Position — Campus Ferment Cafe: Where Science Meets Taste',
      issuer: 'Dept. of Biotechnology, CGC University, Mohali',
      date: '11 Sept 2026',
      category: 'awards',
      label: 'Achievement',
      highlight: 'Winner · Fermented Beetroot Barfi'
    },
    {
      file: 'assets/cert-icpah-2026-organizing-appreciation.jpg',
      title: 'Certificate of Appreciation — ICPAH-2026 Organizing Team',
      issuer: 'CGC University, Mohali (SPS & SAH)',
      date: '22–23 Oct 2026',
      category: 'awards',
      label: 'Leadership',
      highlight: '1st International Conference · Organizing Team'
    },
    {
      file: 'assets/cert-icpah-2026-participation.png',
      title: '1st International Conference (ICPAH-2026) — Participation',
      issuer: 'CGC University, Mohali (SPS & SAH)',
      date: '22–23 Oct 2026',
      category: 'conferences',
      label: 'Conference',
      highlight: 'Pharmacy & Allied Health · International'
    },
    {
      file: 'assets/cert-ai-vaccine-design.jpg',
      title: 'Vaccine Designing & Development using AI',
      issuer: 'Amplikon Biosystems',
      date: '5–6 Oct 2026',
      category: 'workshops',
      label: 'Workshop',
      highlight: 'Two-day hands-on workshop'
    },
    {
      file: 'assets/cert-pcr-internship.png',
      title: 'One Week Certified Internship: Polymerase Chain Reaction (PCR)',
      issuer: 'Mathi LifeSciences, Coimbatore',
      date: 'July 2026',
      category: 'workshops',
      label: 'Internship',
      highlight: 'Cert ID: MLS/2026/JULY/042'
    },
    {
      file: 'assets/cert-bioinformatics-tools-workshop.png',
      title: 'Learning Bioinformatics Tools for Industrial Applications',
      issuer: 'VitaCore Club · CGC University, Mohali',
      date: '26 Sept 2026',
      category: 'workshops',
      label: 'Workshop',
      highlight: 'Department of Biotechnology'
    },
    {
      file: 'assets/cert-national-conference-fss-2026.png',
      title: 'National Conference: Fungi for Society & Sustainability (FSS-2026)',
      issuer: 'Dr. C. V. Raman University, Vaishali',
      date: '10 Oct 2026',
      category: 'conferences',
      label: 'Conference',
      highlight: 'World Fungus Day · No. CVRU/LS/26/10/440'
    },
    {
      file: 'assets/cert-coursera-python-specialization.png',
      title: 'Python for Everybody Specialization',
      issuer: 'University of Michigan · Coursera',
      date: 'June 2026',
      category: 'courses',
      label: 'Specialization',
      highlight: '5-course specialization'
    },
    {
      file: 'assets/cert-coursera-academic-research-specialization.png',
      title: 'Introduction to Academic Research Specialization',
      issuer: 'University of California, Davis · Coursera',
      date: 'June 2026',
      category: 'courses',
      label: 'Specialization',
      highlight: '4-course specialization'
    },
    {
      file: 'assets/cert-coursera-industrial-biotech.png',
      title: 'Industrial Biotechnology',
      issuer: 'University of Manchester · Coursera',
      date: 'June 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verified course certificate'
    },
    {
      file: 'assets/cert-rathbiotaclan-science-writing.png',
      title: 'Student Contributor — December 2026 Science Magazine',
      issuer: 'RathBiotaClan · MSME Recognized',
      date: 'Dec 2026',
      category: 'conferences',
      label: 'Publication',
      highlight: 'Cert No: RBC-SCI-2026-A56'
    },
    {
      file: 'assets/cert-open-ideas-lab-charles-rice.png',
      title: 'Curiosity, Discovery & a Life in Science (Prof. Charles M. Rice)',
      issuer: 'Open Ideas Lab',
      date: '27 Aug 2026',
      category: 'conferences',
      label: 'Science Talk',
      highlight: '2020 Nobel Laureate Session · OIL-270826056'
    },
    {
      file: 'assets/cert-appreciation-microbe-to-market.png',
      title: 'Certificate of Appreciation — Microbe-to-Market Coordination',
      issuer: 'VitaCore Club · CGC University, Mohali',
      date: '24 Sept 2026',
      category: 'awards',
      label: 'Appreciation',
      highlight: 'Event Coordination · Joint Secretary'
    },
    {
      file: 'assets/cert-participation-microbe-to-market.png',
      title: 'Microbe-to-Market: Microbial Product Development Challenge',
      issuer: 'VitaCore Club · CGC University, Mohali',
      date: '24 Sept 2026',
      category: 'conferences',
      label: 'Challenge',
      highlight: 'Project Presented: MicroMend'
    },
    {
      file: 'assets/cert-appreciation-ferment-cafe.png',
      title: 'Certificate of Appreciation — Campus Ferment Cafe',
      issuer: 'VitaCore Club · CGC University, Mohali',
      date: '11 Sept 2026',
      category: 'awards',
      label: 'Appreciation',
      highlight: 'Public Relations Officer'
    },
    {
      file: 'assets/cert-rapture-biotech-webinar.png',
      title: 'Career Counselling Webinar: How to Choose the Right Career?',
      issuer: 'Rapture Biotech, Mohali',
      date: '6 Dec 2026',
      category: 'conferences',
      label: 'Webinar',
      highlight: 'Life Science guidance session'
    },
    {
      file: 'assets/cert-wscube-ethical-hacker.png',
      title: 'How to Become a Certified Ethical Hacker in 2026',
      issuer: 'WsCube Tech',
      date: '9 Aug 2026',
      category: 'workshops',
      label: 'Workshop',
      highlight: 'Reg No: WS/2026/M/59143'
    },
    {
      file: 'assets/cert-nasha-mukt-pledge.png',
      title: 'Nasha Mukt Yuva for Viksit Bharat Pledge',
      issuer: 'Ministry of Youth Affairs & Sports · MY Bharat',
      date: '2026',
      category: 'awards',
      label: 'Recognition',
      highlight: 'National Civic Initiative'
    },
    // Individual Coursera Courses
    {
      file: 'assets/cert-coursera-python-getting-started.png',
      title: 'Programming for Everybody (Getting Started with Python)',
      issuer: 'University of Michigan · Coursera',
      date: '14 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: V29A0YCOMV3O'
    },
    {
      file: 'assets/cert-coursera-python-data-structures.png',
      title: 'Python Data Structures',
      issuer: 'University of Michigan · Coursera',
      date: '19 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: XZM8ZQD4XHFF'
    },
    {
      file: 'assets/cert-coursera-python-databases.png',
      title: 'Using Databases with Python',
      issuer: 'University of Michigan · Coursera',
      date: '26 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: OU62SULB0GTF'
    },
    {
      file: 'assets/cert-coursera-python-capstone.png',
      title: 'Capstone: Retrieving, Processing & Visualizing Data with Python',
      issuer: 'University of Michigan · Coursera',
      date: '24 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: 4II78BTJBIJU'
    },
    {
      file: 'assets/cert-coursera-research-methods.png',
      title: 'Academic Research Types and Methods',
      issuer: 'University of California, Davis · Coursera',
      date: '10 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: VNE88CX3745A'
    },
    {
      file: 'assets/cert-coursera-self-assessment.png',
      title: 'Self-Assessment',
      issuer: 'University of California, Davis · Coursera',
      date: '11 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: 6PWX1Y3TNIOI'
    },
    {
      file: 'assets/cert-coursera-initiating-research.png',
      title: 'Initiating a Research Project',
      issuer: 'University of California, Davis · Coursera',
      date: '12 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: VBC33COG0WAH'
    },
    {
      file: 'assets/cert-coursera-engage-professors.png',
      title: 'How to Write Emails and Engage Professors',
      issuer: 'University of California, Davis · Coursera',
      date: '13 Jun 2026',
      category: 'courses',
      label: 'Course',
      highlight: 'Verify: 0YNGUJY87EQ4'
    }
  ];

  /* ------------------------------------------------------------------------
     Year & Theme Toggle
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('ps-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  function updateThemeMeta() {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', htmlEl.getAttribute('data-theme') === 'light' ? '#f4f3ec' : '#06100e');
    }
  }
  updateThemeMeta();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('ps-theme', next);
      updateThemeMeta();
    });
  }

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ------------------------------------------------------------------------
     Navbar Scroll State, Mobile Hamburger Menu & Active Section Highlight
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = [...document.querySelectorAll('#navLinks a[href^="#"]')];

  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navAnchors.forEach((a) => a.addEventListener('click', closeMenu));

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
        closeMenu();
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 18);
  }, { passive: true });

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach((sec) => activeObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    : null;

  function observeReveals(root = document) {
    root.querySelectorAll('.reveal').forEach((el) => {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('visible');
      }
    });
  }
  observeReveals();

  /* ------------------------------------------------------------------------
     Certificates Grid Rendering & Category Filters
     ------------------------------------------------------------------------ */
  const certGrid = document.getElementById('certGrid');
  const countAll = document.getElementById('countAll');
  const filterButtons = [...document.querySelectorAll('.filter-btn')];

  if (countAll) countAll.textContent = String(certificates.length);

  // Append counts to category buttons for clarity
  filterButtons.forEach((btn) => {
    const cat = btn.dataset.filter;
    if (cat === 'all') return;
    const total = certificates.filter((c) => c.category === cat).length;
    const span = document.createElement('span');
    span.className = 'count';
    span.textContent = String(total);
    btn.appendChild(span);
  });

  let activeList = [...certificates];

  function createCertCard(cert, index) {
    const article = document.createElement('article');
    article.className = 'cert-card glass-card';
    article.setAttribute('tabindex', '0');
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', `Preview certificate: ${cert.title}`);

    const badgeClass = cert.category === 'awards' ? 'badge-soft gold' : 'badge-soft';

    article.innerHTML = `
      <div class="cert-thumb">
        <img src="${cert.file}" alt="${cert.title}" loading="lazy" decoding="async">
        <div class="cert-zoom-hint" aria-hidden="true">
          <span>View Full-Screen</span>
        </div>
      </div>
      <div class="cert-body">
        <div class="cert-top">
          <span class="${badgeClass}">${cert.label}</span>
          <span class="cert-date">${cert.date}</span>
        </div>
        <h3>${cert.title}</h3>
        <p class="cert-issuer">${cert.issuer}</p>
        <div class="cert-highlight">${cert.highlight}</div>
      </div>
    `;

    const open = () => openLightbox(activeList.map((c) => ({
      src: c.file,
      title: c.title,
      details: `${c.issuer} · ${c.date} — ${c.highlight}`,
      category: c.label
    })), index, article);

    article.addEventListener('click', open);
    article.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    return article;
  }

  function renderCertificates(filter = 'all') {
    if (!certGrid) return;
    activeList = filter === 'all'
      ? [...certificates]
      : certificates.filter((c) => c.category === filter);

    certGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    activeList.forEach((cert, idx) => {
      fragment.appendChild(createCertCard(cert, idx));
    });
    certGrid.appendChild(fragment);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderCertificates(btn.dataset.filter || 'all');
    });
  });

  renderCertificates('all');

  /* ------------------------------------------------------------------------
     Lightbox Modal (Certificates + Field Visit Photos)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDetails = document.getElementById('lightboxDetails');
  const lightboxDownload = document.getElementById('lightboxDownload');

  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastTriggerEl = null;

  function renderLightboxItem() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.category || 'Preview';
    lightboxTitle.textContent = item.title;
    lightboxDetails.textContent = item.details || '';
    lightboxDownload.href = item.src;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;

    const showNav = lightboxItems.length > 1;
    lightboxPrev.hidden = !showNav;
    lightboxNext.hidden = !showNav;
  }

  function openLightbox(items, index, triggerEl = null) {
    lightboxItems = items;
    lightboxIndex = index;
    lastTriggerEl = triggerEl;
    renderLightboxItem();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImg.src = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else {
        closeMenu();
      }
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  // Wire field visit photo cards into the same lightbox
  const photoCards = [...document.querySelectorAll('.photo-card[data-lightbox-src]')];
  if (photoCards.length) {
    const photoItems = photoCards.map((card) => ({
      src: card.dataset.lightboxSrc,
      title: card.dataset.lightboxTitle,
      details: `${card.dataset.lightboxIssuer} · ${card.dataset.lightboxDate}`,
      category: card.dataset.lightboxCategory || 'Field Visit'
    }));

    photoCards.forEach((card, idx) => {
      const openPhoto = () => openLightbox(photoItems, idx, card);
      card.addEventListener('click', openPhoto);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPhoto();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Buttons (Phone & Email)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        // Fallback for restricted/file:// contexts
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Interactive WhatsApp Query Form
     ------------------------------------------------------------------------ */
  const waForm = document.getElementById('whatsappForm');
  const visitorName = document.getElementById('visitorName');
  const querySubject = document.getElementById('querySubject');
  const queryMessage = document.getElementById('queryMessage');
  const nameError = document.getElementById('nameError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');
  const formStatus = document.getElementById('formStatus');

  // Quick-fill topic chips
  document.querySelectorAll('.topic-chip[data-topic]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (querySubject) {
        querySubject.value = chip.dataset.topic;
        querySubject.classList.remove('invalid');
        if (subjectError) subjectError.textContent = '';
        querySubject.focus();
      }
    });
  });

  // Clear inline errors on input
  [[visitorName, nameError], [querySubject, subjectError], [queryMessage, messageError]].forEach(([field, err]) => {
    if (!field) return;
    field.addEventListener('input', () => {
      field.classList.remove('invalid');
      if (err) err.textContent = '';
    });
  });

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = visitorName.value.trim();
      const subject = querySubject.value.trim();
      const message = queryMessage.value.trim();

      let valid = true;
      if (!name) {
        visitorName.classList.add('invalid');
        nameError.textContent = 'Please enter your name.';
        valid = false;
      }
      if (!subject) {
        querySubject.classList.add('invalid');
        subjectError.textContent = 'Please enter a subject or topic.';
        valid = false;
      }
      if (!message) {
        queryMessage.classList.add('invalid');
        messageError.textContent = 'Please write your message.';
        valid = false;
      }

      if (!valid) return;

      const formattedText = [
        `Hello Paramdeep,`,
        ``,
        `I'm reaching out from your portfolio website.`,
        `*Name:* ${name}`,
        `*Subject:* ${subject}`,
        ``,
        `*Message:*`,
        message
      ].join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedText)}`;

      // Attempt to open official WhatsApp API link in a new tab
      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');

      // Always show helpful confirmation + fallback link
      formStatus.hidden = false;
      formStatus.innerHTML = popup
        ? `Opening WhatsApp with your query pre-filled! If it didn’t open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here to send on WhatsApp ↗</a>.`
        : `Your WhatsApp message is ready! <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Tap here to open WhatsApp and send ↗</a>.`;

      showToast('Redirecting to WhatsApp…');
      waForm.reset();
    });
  }
})();
