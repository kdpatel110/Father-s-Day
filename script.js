// ============================================================
// Father's Day site — interactions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const popup  = document.getElementById('popup');
  const openBtn = document.getElementById('openBtn');
  const main = document.getElementById('main');

  // 1) Popup -> reveal main content
  openBtn.addEventListener('click', () => {
    popup.classList.add('closing');
    document.body.classList.remove('locked');
    main.classList.add('revealed');

    // remove popup from the accessibility tree / DOM flow after the transition
    popup.addEventListener('transitionend', () => {
      popup.style.display = 'none';
    }, { once: true });

    // safety fallback in case transitionend doesn't fire
    setTimeout(() => { popup.style.display = 'none'; }, 1200);
  });

  // also allow Enter/Space (native button already supports this, kept for clarity)

  // 2) Flip polaroids on tap/click
  document.querySelectorAll('.polaroid-card').forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Flip photo to see note');

    const flip = () => card.classList.toggle('flipped');

    card.addEventListener('click', flip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });
  });

  // 3) Scroll-reveal for polaroids, the letter, footer
  const revealTargets = document.querySelectorAll('.polaroid, .letter, .footer');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => io.observe(el));
  } else {
    // fallback: just show everything
    revealTargets.forEach((el) => el.classList.add('in-view'));
  }
});
