/* Navigasi, menu mobile, active link, reveal, dan tombol kembali ke atas. */
window.SIG_NAV = (function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const nav = document.getElementById('nav-links');
  const toggle = document.getElementById('nav-toggle');
  const backdrop = document.getElementById('nav-backdrop');
  const backToTop = document.getElementById('back-to-top');
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openMenu() {
    if (!nav || !toggle) return;
    nav.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function initSubmenus() {
    const items = Array.from(document.querySelectorAll('.nav-item.has-submenu'));
    items.forEach((item) => {
      const trigger = item.querySelector('.nav-parent');
      const submenuLinks = Array.from(item.querySelectorAll('.nav-submenu a'));
      if (!trigger) return;
      const setOpen = (open) => {
        item.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
      };
      trigger.addEventListener('click', (event) => {
        // Di menu mobile: toggle accordion. Di desktop: biarkan anchor scroll,
        // klik ulang saat sudah aktif membuka dropdown.
        if (window.innerWidth <= 1024) {
          event.preventDefault();
          setOpen(!item.classList.contains('is-open'));
        } else if (item.classList.contains('is-open')) {
          setOpen(false);
        } else {
          setOpen(true);
        }
      });
      // Desktop: hover untuk membuka
      item.addEventListener('mouseenter', () => { if (window.innerWidth > 1024) setOpen(true); });
      item.addEventListener('mouseleave', () => { if (window.innerWidth > 1024) setOpen(false); });
      item.addEventListener('focusout', (event) => {
        if (!item.contains(event.relatedTarget)) setOpen(false);
      });
      submenuLinks.forEach((link) => link.addEventListener('click', () => setOpen(false)));
    });
    document.addEventListener('click', (event) => {
      items.forEach((item) => {
        if (!item.contains(event.target)) {
          item.classList.remove('is-open');
          const t = item.querySelector('.nav-parent');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      items.forEach((item) => {
        if (item.classList.contains('is-open')) {
          item.classList.remove('is-open');
          const t = item.querySelector('.nav-parent');
          if (t) { t.setAttribute('aria-expanded', 'false'); t.focus(); }
        }
      });
    });
  }

  function initMenu() {
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      nav.classList.contains('is-open') ? closeMenu() : openMenu();
    });
    if (backdrop) backdrop.addEventListener('click', closeMenu);
    links.forEach((link) => link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) closeMenu();
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMenu();
    });
    initSubmenus();
  }

  function initScrollUI() {
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initActiveLink() {
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        let activeId = '';
        let minDistance = Infinity;
        const offset = 140;
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            activeId = section.id;
            minDistance = 0;
          } else if (visible.get(section.id)) {
            const distance = Math.abs(rect.top - offset);
            if (distance < minDistance) {
              minDistance = distance;
              activeId = section.id;
            }
          }
        });
        links.forEach((link) => {
          const isActive = link.getAttribute('href') === '#' + activeId;
          link.classList.toggle('is-active', isActive);
          if (isActive) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.01, 0.2] }
    );
    sections.forEach((section) => observer.observe(section));
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((item) => observer.observe(item));
  }

  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    counters.forEach((el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      if (reduceMotion) {
        el.textContent = target.toLocaleString('id-ID');
        return;
      }
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString('id-ID');
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function initLogos() {
    const slots = document.querySelectorAll('.logo-slot[data-logo]');
    slots.forEach((slot) => {
      const src = slot.getAttribute('data-logo');
      const alt = slot.getAttribute('data-alt') || '';
      if (!src) return;
      const img = new Image();
      img.alt = alt;
      img.decoding = 'async';
      img.addEventListener('load', () => {
        slot.replaceChildren(img);
        slot.classList.add('has-logo');
      });
      // Jika gambar gagal dimuat, biarkan fallback teks tetap tampil.
      img.addEventListener('error', () => { img.remove(); });
      img.src = src;
    });
  }

  function init() {
    initLogos();
    initMenu();
    initScrollUI();
    initActiveLink();
    initReveal();
    animateCounters();
  }

  return { init, animateCounters, closeMenu };
})();
