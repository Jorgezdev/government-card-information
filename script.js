window.addEventListener('load', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', (e) => {

      // ❌ evitar que el botón dispare la card
      if (e.target.tagName === 'BUTTON') return;

      const isActive = card.classList.contains('active');

      // cerrar todas
      cards.forEach(c => {
        c.classList.remove('active');
        const text = c.querySelector('.leer-mas');
        if (text) text.textContent = "Leer más ↓";
      });

      // abrir solo la clickeada
      if (!isActive) {
        card.classList.add('active');
        const text = card.querySelector('.leer-mas');
        if (text) text.textContent = "Ver menos ↑";
      }
    });
  });
});


// 🔽 FUNCIÓN DE DESCARGA
function descargarArchivo(e, url) {
  e.stopPropagation(); // 🔥 clave para que no active la card

  const link = document.createElement('a');
  link.href = url;
  link.download = '';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}