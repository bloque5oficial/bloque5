/* Bloque 5 - carrusel de fotos de producto (antes estaba inline en productos.html) */
document.querySelectorAll('.carousel').forEach(carousel => {
  const imgs = carousel.querySelectorAll('.producto-img');
  let showing = 0;
  const toggleImages = () => imgs.forEach((img, i) => img.classList.toggle('active', i === showing));
  carousel.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      showing = (showing + (btn.classList.contains('prev') ? imgs.length - 1 : 1)) % imgs.length;
      toggleImages();
    });
  });
  toggleImages();
});
