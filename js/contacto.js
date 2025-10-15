document.getElementById("contactoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const email = document.getElementById("email").value.trim();
  const evento = document.getElementById("evento").value.trim();
  const fecha = document.getElementById("fecha").value;
  const cantidad = document.getElementById("cantidad").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const estado = document.getElementById("estado");

  if (!nombre || !apellido || !telefono || !email || !evento || !fecha || !cantidad || !mensaje) {
    estado.textContent = "⚠️ Por favor completá todos los campos antes de enviar.";
    estado.style.color = "red";
    return;
  }

  const contacto = {
    nombre,
    apellido,
    telefono,
    email,
    evento,
    fecha,
    cantidad,
    mensaje,
    fechaEnvio: new Date().toLocaleString()
  };

  // Guarda en el navegador (LocalStorage)
  const guardados = JSON.parse(localStorage.getItem("contactos")) || [];
  guardados.push(contacto);
  localStorage.setItem("contactos", JSON.stringify(guardados));

  e.target.reset();
  estado.textContent = "✅ ¡Gracias por contactarte! Tu mensaje fue guardado correctamente.";
  estado.style.color = "green";
});
