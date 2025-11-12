document.addEventListener('DOMContentLoaded', function() {
    // Definir el correo de destino para mailto
    const EMAIL_DESTINO = 'jezerballadares6@gmail.com';
    // Definir el número de WhatsApp
    const WHATSAPP_NUMBER = '50585787911'; 

    // 1. Inicialización de Flatpickr (Calendario y Hora)
    
    // Configuración de la fecha
    flatpickr("#appointmentDate", {
        locale: "es",
        minDate: "today",
        dateFormat: "Y-m-d",
        disable: [
            function(date) {
                // Deshabilitar domingos (0 = Domingo, 6 = Sábado)
                return (date.getDay() === 0);
            }
        ]
    });

    // Configuración de la hora
    flatpickr("#appointmentTime", {
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: true,
        minuteIncrement: 30,
        minTime: "09:00",
        maxTime: "18:00",
        defaultHour: 10,
        defaultMinute: 0,
    });

    // 2. Lógica para "agregar al carrito" (seleccionar servicio en el select y desplazar)
    const addServiceButtons = document.querySelectorAll('.btn-add-to-form');
    const serviceSelectField = document.getElementById('serviceSelected');

    addServiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceData = this.getAttribute('data-service');
            
            // Intenta seleccionar la opción en el SELECT
            serviceSelectField.value = serviceData;

            // Desplazamiento suave al formulario
            document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 3. Gestión del Envío del Formulario
    const form = document.getElementById('appointmentForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener valores del formulario
        const service = serviceSelectField.value;
        const name = document.getElementById('clientName').value;
        const phone = document.getElementById('clientPhone').value;
        const date = document.getElementById('appointmentDate').value;
        const time = document.getElementById('appointmentTime').value;
        const notes = document.getElementById('notes').value;
        const designImage = document.getElementById('designImage').files[0]; // Archivo de imagen

        // Validar que se haya seleccionado un servicio
        if (!service) {
            formMessage.textContent = "Por favor, selecciona un servicio de la lista desplegable.";
            formMessage.className = 'mt-3 text-center alert alert-warning d-block';
            return;
        }

        // --- A) ENLACE DE WHATSAPP (PRIORIDAD) ---
        let whatsappMessage = `¡Hola! Vengo de la web y me gustaría agendar una cita.%0A%0A`;
        whatsappMessage += `*Servicio:* ${service}%0A`;
        whatsappMessage += `*Nombre:* ${name}%0A`;
        whatsappMessage += `*Teléfono:* ${phone}%0A`;
        whatsappMessage += `*Fecha/Hora:* ${date} a las ${time} horas%0A%0A`;
        
        if (notes) {
            whatsappMessage += `*Notas Adicionales:* ${notes}%0A%0A`;
        }
        if (designImage) {
            whatsappMessage += `_(IMPORTANTE: Enviaré la imagen del diseño por separado en este chat)_%0A%0A`;
        }
        whatsappMessage += `He leído y acepto la Política de Citas.`;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
        
        // --- B) ENLACE DE EMAIL (SECUNDARIO/BACKUP) ---
        let emailBody = `Solicitud de Cita Web - ${name}\n\n`;
        emailBody += `Servicio: ${service}\n`;
        emailBody += `Nombre: ${name}\n`;
        emailBody += `Teléfono: ${phone}\n`;
        emailBody += `Fecha/Hora: ${date} a las ${time} horas\n`;
        if (notes) {
            emailBody += `Notas Adicionales: ${notes}\n`;
        }
        if (designImage) {
            emailBody += `(El cliente subió una imagen de diseño, no adjunta automáticamente por el navegador: ${designImage.name})\n`;
        }
        emailBody += `\nEl cliente ha aceptado la Política de Citas.`;

        const emailSubject = `CITA WEB: ${service}`;
        const mailtoURL = `mailto:${EMAIL_DESTINO}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;


        // 4. Ejecución del Envío Dual
        
        // 1. Mostrar mensaje de éxito
        formMessage.textContent = "¡Solicitud enviada! Serás redirigido a WhatsApp para confirmar los detalles.";
        formMessage.className = 'mt-3 text-center alert alert-success d-block';
        
        // 2. Abrir WhatsApp (Prioridad)
        window.open(whatsappURL, '_blank');
        
        // 3. Abrir la ventana de email (Secundario/Backup)
        // Esto solo es útil para capturar el texto como backup si el cliente omite WhatsApp.
        // Lo ponemos en un retraso para no bloquear el WhatsApp
        setTimeout(() => {
            if (!confirm("Se abrirá una ventana/pestaña para enviar un correo de respaldo (deberás presionar 'Enviar' en tu programa de correo). ¿Deseas continuar?")) {
                // Si el usuario cancela el envío del email, no pasa nada
            } else {
                 window.open(mailtoURL, '_blank');
            }
            
            // Limpiar el formulario y mensaje después de la interacción
            form.reset(); 
            formMessage.className = 'mt-3 text-center d-none alert';
        }, 3000); 
    });

    // 4. Lógica de reproducción del video (opcional)
    const promoVideo = document.getElementById('promoVideo');
    if (promoVideo) {
        promoVideo.play().catch(error => {
            console.warn("Autoplay bloqueado.", error);
        });
    }

});