// Script para envio do formulário
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Simula envio
    formStatus.textContent = "Enviando...";
    formStatus.style.color = "#2e7d32";

    setTimeout(() => {
        formStatus.textContent = "Mensagem enviada com sucesso!";
        form.reset();
    }, 1500);
});
