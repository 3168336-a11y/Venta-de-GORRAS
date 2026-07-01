document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DEL MENÚ HAMBURGUESA ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Cerrar el menú móvil al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });


    // --- LÓGICA DEL CAROUSEL ---
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Eventos de botones
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Eventos de los puntos indicadores (Dots)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetTimer();
        });
    });

    // Temporizador Automático
    function startTimer() {
        slideInterval = setInterval(nextSlide, 5000); // Cambia cada 5 segundos
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    // Iniciar carousel
    startTimer();


    // --- LÓGICA DE DETALLES DESPLEGABLES (ACORDEÓN DE PRODUCTOS) ---
    const toggleButtons = document.querySelectorAll('.btn-toggle-details');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const collapsible = button.nextElementSibling;
            
            // Alternar estado activo del botón (para girar el icono de flecha)
            button.classList.toggle('active');
            
            if (collapsible.style.maxHeight && collapsible.style.maxHeight !== '0px') {
                // Si ya está abierto, cerrarlo
                collapsible.style.maxHeight = '0px';
                button.querySelector('.text').textContent = 'Ver Detalles y Precio';
            } else {
                // Si está cerrado, abrirlo calculando la altura de su contenido real
                collapsible.style.maxHeight = collapsible.scrollHeight + 'px';
                button.querySelector('.text').textContent = 'Ocultar Detalles';
            }
        });
    });
});