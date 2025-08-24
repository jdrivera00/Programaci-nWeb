document.addEventListener('DOMContentLoaded', () => {

    // 1. Smooth scroll para los enlaces de la navegación
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Evita el comportamiento predeterminado del enlace

            const targetId = this.getAttribute('href'); // Obtiene el ID del destino (ej. #sobre-mi)
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // Desplaza a la sección, restando la altura del header para que no quede oculto
                    behavior: 'smooth' // Habilita el desplazamiento suave
                });
            }
        });
    });

    // 2. Opcional: Función para el botón de copiar correo electrónico
    // Ya está implementada en el HTML, pero este es un ejemplo de cómo podrías mejorarla
    const copyButton = document.querySelector('.contact-form button[type="button"]');

    if (copyButton) {
        copyButton.addEventListener('click', () => {
            const emailInput = document.querySelector('.contact-form input');
            navigator.clipboard.writeText(emailInput.value)
                .then(() => {
                    console.log('Correo copiado al portapapeles');
                    // Opcional: Muestra una confirmación visual al usuario
                    // alert('¡Correo copiado!'); 
                })
                .catch(err => {
                    console.error('Error al copiar el correo:', err);
                });
        });
    }

});