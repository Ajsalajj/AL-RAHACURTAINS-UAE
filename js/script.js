/* =====================================================
   AL RAHA CURTAINS — MAIN SCRIPT
===================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- AOS INIT ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 60 });
  }

  /* ---------- LOADING SCREEN ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (loader) loader.classList.add('hide');
    }, 500);
  });
  // Fallback in case 'load' already fired
  setTimeout(function () {
    if (loader) loader.classList.add('hide');
  }, 3000);

  /* ---------- NAVBAR SCROLL STATE ---------- */
  const nav = document.getElementById('mainNav');
  function handleNavScroll() {
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll);

  /* ---------- MOBILE MENU TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('show');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu after clicking a link (mobile)
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('show');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  function animateCounters() {
    counters.forEach(function (counter) {
      const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
      const duration = 1800;
      const frameRate = 16;
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const timer = setInterval(function () {
        frame++;
        const progress = 1 - Math.pow(1 - frame / totalFrames, 3); // ease-out cubic
        const current = Math.round(target * progress);
        counter.textContent = current.toLocaleString();
        if (frame >= totalFrames) {
          counter.textContent = target.toLocaleString();
          clearInterval(timer);
        }
      }, frameRate);
    });
  }

  const counterSection = document.querySelector('.counters');
  if (counterSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          animateCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(counterSection);
  } else if (counterSection) {
    animateCounters();
  }

  /* ---------- PROJECT FILTER ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectItems.forEach(function (item) {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });

  /* ---------- BEFORE / AFTER SLIDER ---------- */
  const baSlider = document.getElementById('baSlider');
  const baAfter = document.getElementById('baAfter');
  const baHandle = document.getElementById('baHandle');
  let isDraggingBA = false;

  function setBAPosition(clientX) {
    if (!baSlider) return;
    const rect = baSlider.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = (x / rect.width) * 100;
    baAfter.style.clipPath = 'inset(0 0 0 ' + percent + '%)';
    baHandle.style.left = percent + '%';
  }

  if (baSlider && baHandle) {
    baHandle.addEventListener('mousedown', function () { isDraggingBA = true; });
    window.addEventListener('mouseup', function () { isDraggingBA = false; });
    window.addEventListener('mousemove', function (e) {
      if (isDraggingBA) setBAPosition(e.clientX);
    });
    baSlider.addEventListener('click', function (e) { setBAPosition(e.clientX); });

    // Touch support
    baHandle.addEventListener('touchstart', function () { isDraggingBA = true; }, { passive: true });
    window.addEventListener('touchend', function () { isDraggingBA = false; });
    window.addEventListener('touchmove', function (e) {
      if (isDraggingBA && e.touches[0]) setBAPosition(e.touches[0].clientX);
    }, { passive: true });
  }

  /* ---------- GALLERY LIGHTBOX ---------- */
  const galleryImgs = document.querySelectorAll('#galleryGrid img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryImgs.forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- CONTACT FORM (front-end only) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      formSuccess.classList.add('show');
      contactForm.reset();
      setTimeout(function () {
        formSuccess.classList.remove('show');
      }, 5000);
    });
  }

  /* ---------- FLOATING BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }
  handleBackToTop();
  window.addEventListener('scroll', handleBackToTop);
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- IMAGE FALLBACK (broken image safety) ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.background = 'linear-gradient(135deg, #1a1a1a, #000)';
      img.style.minHeight = '200px';
    }, { once: true });
  });

  /* ---------- SET FOOTER YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- MOBILE CAROUSEL INDICATORS (01 / N) ---------- */
  function initCarouselIndicator(containerEl, indicatorId) {
    const indicator = document.getElementById(indicatorId);
    if (!containerEl || !indicator) return;

    const total = containerEl.children.length;
    if (!total) return;

    function update() {
      const children = containerEl.children;
      const first = children[0];
      const style = window.getComputedStyle(containerEl);
      const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
      const childWidth = first.getBoundingClientRect().width + gap;
      if (!childWidth) return;

      let index = Math.round(containerEl.scrollLeft / childWidth);
      index = Math.max(0, Math.min(index, total - 1));
      const label = String(index + 1).padStart(2, '0') + ' / ' + total;
      indicator.textContent = label;
    }

    let ticking = false;
    containerEl.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          update();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  }

  initCarouselIndicator(document.getElementById('servicesGrid'), 'servicesIndicator');
  initCarouselIndicator(document.getElementById('whyGrid'), 'whyIndicator');
  initCarouselIndicator(document.getElementById('projectsGrid'), 'projectsIndicator');
  initCarouselIndicator(document.querySelector('.process-timeline'), 'processIndicator');
  initCarouselIndicator(document.getElementById('testiTrack'), 'testimonialsIndicator');
  initCarouselIndicator(document.getElementById('galleryGrid'), 'galleryIndicator');

});
