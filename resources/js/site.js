document.querySelectorAll('[data-nav-toggle]').forEach((b) => {
  b.addEventListener('click', () => document.getElementById('mobile-nav').classList.toggle('hidden'));
});
