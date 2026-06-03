document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const negocio = document.getElementById('negocio').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('formMessage');
    if(name && negocio && email) {
        msg.innerHTML = "✅ ¡Gracias! En 24h te contactamos.";
        msg.style.color = "green";
        document.getElementById('leadForm').reset();
    } else {
        msg.innerHTML = "❌ Completa todos los campos.";
        msg.style.color = "red";
    }
});
document.getElementById('ctaButton').addEventListener('click', () => {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
});
