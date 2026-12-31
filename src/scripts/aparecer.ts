// Cada bloque con `data-aparece` entra suavemente la primera vez que se ve. Sin JavaScript o con
// «reducir movimiento», todo se muestra desde el principio. El estado inicial está en `.oculto`.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const vigia = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (!isIntersecting) continue;
      target.classList.remove('oculto');
      vigia.unobserve(target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('[data-aparece]').forEach((bloque) => {
    // Lo que ya está en pantalla no se esconde: parpadearía
    if (bloque.getBoundingClientRect().top < innerHeight) return;
    bloque.classList.add('oculto');
    vigia.observe(bloque);
  });
}

export {};
