const contenedor = document.getElementById("testimonios");
const form = document.getElementById("formTestimonio");

let testimonios = JSON.parse(localStorage.getItem("testimonios")) || [
  { nombre: "María Herrera", imagen: "../img/d755bb8a3ab02306ec5836e97387b267.jpg", texto: "Excelente atención, la comida riquísima y abundante." },
  { nombre: "Pedro Barros", imagen: "../img/photo-1553983712-12df6688a7b6.jpg", texto: "Riquísimo el servicio, la atención impecable. ¡Gracias!" }
];

function mostrarTestimonios() {
  contenedor.innerHTML = "";
  testimonios.forEach(t => {
    const card = document.createElement("div");
    card.className = "col-md-5 col-lg-4";
    card.innerHTML = `
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body text-center">
          <img src="${t.imagen || '../img/usuario-sin-foto.jpg'}" class="rounded-circle mb-3" alt="${t.nombre}" width="80" height="80" style="object-fit: cover;">
          <h5 class="card-title text-primary">${t.nombre}</h5>
          <p class="card-text">${t.texto}</p>
        </div>
      </div>
    `;
    contenedor.appendChild(card);
  });
}

mostrarTestimonios();

form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const imagen = document.getElementById("imagen").value.trim();
  const texto = document.getElementById("texto").value.trim();

  if (nombre && texto) {
    const nuevo = { nombre, imagen, texto };
    testimonios.unshift(nuevo);
    localStorage.setItem("testimonios", JSON.stringify(testimonios));
    mostrarTestimonios();
    form.reset();
    alert("¡Gracias por tu testimonio!");
  }
});
