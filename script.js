// Inicializa EmailJS con tu Public Key (obtenida en tu cuenta de EmailJS)
emailjs.init("aPJLYY7YBgfR5Wwvy");

const btn = document.getElementById('button');

document.getElementById('contact-form')
  .addEventListener('submit', function(event) {
    event.preventDefault();

    btn.innerText = 'Enviando...';

    const serviceID = 'default_service'; // service id
    const templateID = 'template_4nywtrb'; // Template ID

    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
        btn.innerText = 'Enviar Cotización';
        alert('¡Mensaje enviado con éxito! Nos contactaremos pronto.');
        this.reset(); // Limpia el formulario
      }, (err) => {
        btn.innerText = 'Enviar Cotización';
        alert(JSON.stringify(err));
      });
  });