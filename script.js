document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      
      // evitar conflictos si haces click en botón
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