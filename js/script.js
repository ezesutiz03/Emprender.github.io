// CONFIGURACIÓN
const PHONE_NUMBER = "5493765371870"; // Número corregido

// ELEMENTOS DEL DOM
const modal = document.getElementById('whatsappModal');
const closeModal = document.querySelector('.close-modal');
const selectPlanButtons = document.querySelectorAll('.select-plan');
const whatsappForm = document.getElementById('whatsappForm');
const planName = document.getElementById('planName');
const contactForm = document.getElementById('contactForm');

// MENÚ HAMBURGUESA
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// TOGGLE MENÚ HAMBURGUESA
if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ABRIR MODAL DE WHATSAPP
if (selectPlanButtons) {
    selectPlanButtons.forEach(button => {
        button.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            const price = this.getAttribute('data-price');
            
            if (document.getElementById('selectedPlan')) {
                document.getElementById('selectedPlan').value = plan;
            }
            if (document.getElementById('selectedPrice')) {
                document.getElementById('selectedPrice').value = price;
            }
            if (planName) {
                planName.textContent = plan;
            }
            
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
}

// CERRAR MODAL
if (closeModal) {
    closeModal.addEventListener('click', closeModalHandler);
}

function closeModalHandler() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// CERRAR MODAL AL HACER CLIC FUERA
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeModalHandler();
    }
});

// ENVIAR FORMULARIO DE WHATSAPP
if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
        e.preventDefault();
        sendWhatsAppMessage();
    });
}

// FUNCIÓN PARA ENVIAR MENSAJE DE WHATSAPP
function sendWhatsAppMessage() {
    const plan = document.getElementById('selectedPlan')?.value || 'Consulta General';
    const price = document.getElementById('selectedPrice')?.value || '';
    const name = document.getElementById('name').value;
    const business = document.getElementById('business')?.value || 'No especificado';
    const websiteType = document.getElementById('websiteType')?.value || 'No especificado';
    const description = document.getElementById('description').value;
    const timeline = document.getElementById('timeline')?.value || 'No especificado';
    
    let message = `¡Hola! 👋 Me interesa el plan *${plan}*`;
    if (price) message += ` ($${price})`;
    message += ` para mi emprendimiento.\n\n`;
    
    message += `*📋 Mi información:*\n`;
    message += `• Nombre: ${name}\n`;
    message += `• Tipo de negocio: ${business}\n`;
    if (websiteType !== 'No especificado') message += `• Necesito: ${websiteType}\n`;
    if (timeline !== 'No especificado') message += `• Timeline: ${timeline}\n\n`;
    
    message += `*💡 Sobre mi proyecto:*\n${description}\n\n`;
    message += `Me gustaría coordinar una reunión para discutir los detalles. ¡Gracias! 🚀`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    closeModalHandler();
    if (whatsappForm) whatsappForm.reset();
}

// CONTACTO DIRECTO POR WHATSAPP
function openWhatsAppDirect() {
    const defaultMessage = "¡Hola! 👋 Me interesa saber más sobre sus servicios de desarrollo web underground. ¿Podrían proporcionarme más información? 🚀";
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappURL = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}

// FORMULARIO DE CONTACTO
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        const emailMessage = `Nuevo mensaje de contacto:\n\nNombre: ${name}\nEmail: ${email}\nAsunto: ${subject}\nMensaje: ${message}`;
        const encodedEmailMessage = encodeURIComponent(emailMessage);
        
        // Aquí puedes integrar con un servicio de email o simplemente redirigir a WhatsApp
        const whatsappURL = `https://wa.me/${PHONE_NUMBER}?text=${encodedEmailMessage}`;
        window.open(whatsappURL, '_blank');
        
        contactForm.reset();
        alert('¡Mensaje enviado! Te contactaremos pronto.');
    });
}

// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ANIMACIONES AL SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .pricing-card, .project-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// CERRAR MODAL CON ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
        closeModalHandler();
    }
});

// LOADER FUNCTIONALITY
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    
    // Simular progreso de carga
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Ocultar loader después de completar
            setTimeout(() => {
                loader.classList.add('hidden');
                
                // Remover completamente del DOM después de la animación
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 500);
        }
    }, 200);
});

// Mostrar loader inmediatamente al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.display = 'flex';
    }
});

// INICIALIZACIÓN DE ANIMACIONES AL CARGAR
document.addEventListener('DOMContentLoaded', function() {
    // Asegurar que todos los textos sean visibles
    document.querySelectorAll('p, span, li, .nav-link').forEach(element => {
        if (window.getComputedStyle(element).color === 'rgba(0, 0, 0, 0)' || 
            window.getComputedStyle(element).color === 'transparent') {
            element.style.color = '#e0e0e0';
        }
    });
});