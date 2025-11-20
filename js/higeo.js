// Funcionalidad para el menú móvil - VERSIÓN CORREGIDA Y PROBADA
document.addEventListener('DOMContentLoaded', function() {
  console.log('Script cargado - Iniciando funcionalidad del menú móvil');
  
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const body = document.body;

  // Verificar que los elementos existen
  if (!mobileMenuToggle || !navMenu) {
    console.error('No se encontraron los elementos del menú móvil');
    return;
  }

  console.log('Elementos del menú encontrados:', { mobileMenuToggle, navMenu });

  // Función para abrir/cerrar el menú
  function toggleMobileMenu() {
    console.log('Botón de menú clickeado');
    
    const isActive = navMenu.classList.contains('active');
    
    if (isActive) {
      // Cerrar menú
      navMenu.classList.remove('active');
      body.classList.remove('no-scroll');
      mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      console.log('Menú cerrado');
    } else {
      // Abrir menú
      navMenu.classList.add('active');
      body.classList.add('no-scroll');
      mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
      console.log('Menú abierto');
    }
  }

  // Función para cerrar el menú
  function closeMobileMenu() {
    navMenu.classList.remove('active');
    body.classList.remove('no-scroll');
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }

  // Event listeners
  mobileMenuToggle.addEventListener('click', function(e) {
    e.stopPropagation(); // Prevenir que el clic se propague
    toggleMobileMenu();
  });

  // Cerrar menú al hacer clic en enlaces
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        closeMobileMenu();
      }
    });
  });

  // Cerrar menú al hacer clic fuera de él
  document.addEventListener('click', function(e) {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !mobileMenuToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Cerrar menú al redimensionar la ventana si pasa el breakpoint
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // Smooth scrolling para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Efecto de scroll en navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      } else {
        navbar.style.background = 'var(--bg-white)';
        navbar.style.backdropFilter = 'none';
      }
    }
  });

  console.log('Funcionalidad del menú móvil inicializada correctamente');
});