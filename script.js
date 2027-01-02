document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Sticky Header & Scroll Spy
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 150) {
        current = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Mobile Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Interactive B2B Quote Configurator -> Pre-filled WhatsApp Message
  let selectedSegment = 'Barbearia / Estética';
  let selectedGoal = 'Landing Page Profissional';

  const segBtns = document.querySelectorAll('#bizSegment .q-chip');
  const goalBtns = document.querySelectorAll('#bizGoal .q-chip');
  const previewSeg = document.getElementById('previewSeg');
  const previewGoal = document.getElementById('previewGoal');

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSegment = btn.dataset.val;
      if (previewSeg) previewSeg.textContent = selectedSegment;
    });
  });

  goalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      goalBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGoal = btn.dataset.val;
      if (previewGoal) previewGoal.textContent = selectedGoal;
    });
  });

  document.getElementById('sendQuoteBtn')?.addEventListener('click', () => {
    const msg = [
      'Olá Júlio! Vi seu portfólio e gostaria de solicitar uma proposta para minha empresa.',
      '',
      `*Segmento:* ${selectedSegment}`,
      `*Solução de interesse:* ${selectedGoal}`,
      '',
      'Podemos conversar sobre como funcionaria?'
    ].join('\n');

    const url = `https://wa.me/5584997049356?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // 5. Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
});
