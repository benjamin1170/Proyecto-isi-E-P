document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const mensajeExito = document.getElementById("mensajeExito");

  if (nombre === "" || email === "" || mensaje === "") {
    mensajeExito.style.color = "red";
    mensajeExito.textContent = "Por favor, completa todos los campos.";
  } else {
    mensajeExito.style.color = "#28a745";
    mensajeExito.textContent = "¡Gracias! Tu mensaje ha sido enviado.";
    document.getElementById("contactForm").reset();
  }
});
