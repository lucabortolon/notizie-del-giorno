// Fa comparire gli elementi .anima quando entrano nello schermo, uno dopo l'altro.
function animaTutto() {
  const els = document.querySelectorAll('.anima:not(.visibile)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visibile')); return; }
  const oss = new IntersectionObserver((voci) => {
    let ritardo = 0;
    for (const v of voci) {
      if (!v.isIntersecting) continue;
      v.target.style.animationDelay = (ritardo++ * 70) + 'ms';
      v.target.classList.add('visibile');
      oss.unobserve(v.target);
    }
  }, { threshold: 0.08 });
  els.forEach(e => oss.observe(e));
}
document.addEventListener('DOMContentLoaded', animaTutto);
