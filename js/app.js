// Animación de entrada
document.addEventListener('DOMContentLoaded', function() {
  const elements = document.querySelectorAll('.fade-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(element => {
    observer.observe(element);
  });
  
  // Añadir clase fade-in a elementos principales
  document.querySelector('.header').classList.add('fade-in');
  document.querySelector('.cover-card').classList.add('fade-in');
  document.querySelector('.button-container').classList.add('fade-in');
});