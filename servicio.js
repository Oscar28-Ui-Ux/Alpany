// --- 1️⃣ Detectar cliente desde la URL ---
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const clienteInicial = params.get('cliente');

  const botones = document.querySelectorAll('.cliente-btn');
  const galerias = document.querySelectorAll('.galeria');

  if (clienteInicial) {
    // Mostrar solo la galería correspondiente
    galerias.forEach(galeria => {
      if (galeria.getAttribute('data-cliente') === clienteInicial) {
        galeria.style.display = 'block';
      } else {
        galeria.style.display = 'none';
      }
    });

    // Activar el botón correcto
    botones.forEach(boton => {
      if (boton.getAttribute('data-cliente') === clienteInicial) {
        boton.classList.add('active');
      } else {
        boton.classList.remove('active');
      }
    });
  }
});

// --- 2️⃣ Inicializar todos los carruseles Swiper ---
const swipers = document.querySelectorAll('.cards-wrapper');
swipers.forEach(wrapper => {
  new Swiper(wrapper, {
    loop: true,
    spaceBetween: 10,
    pagination: {
      el: wrapper.querySelector('.swiper-pagination'),
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: wrapper.querySelector('.swiper-button-next'),
      prevEl: wrapper.querySelector('.swiper-button-prev'),
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
});

// --- 3️⃣ Cambio entre clientes manual ---
const botones = document.querySelectorAll('.cliente-btn');
const galerias = document.querySelectorAll('.galeria');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const clienteActivo = boton.getAttribute('data-cliente');

    // Quitar la clase 'active' de todos los botones
    botones.forEach(b => b.classList.remove('active'));
    // Agregarla al botón seleccionado
    boton.classList.add('active');

    // Mostrar solo la galería correspondiente
    galerias.forEach(galeria => {
      if (galeria.getAttribute('data-cliente') === clienteActivo) {
        galeria.style.display = 'block';
      } else {
        galeria.style.display = 'none';
      }
    });
  });
});

// --- 4️⃣ Modal para ver imágenes en grande (solo PC / tablets grandes) ---
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal-imagen");
  const modalImg = document.getElementById("modal-img");
  const cerrarBtn = document.getElementById("modal-cerrar");

  // detectar todas las imágenes de las galerías
  const imagenes = document.querySelectorAll(".galeria img");

  imagenes.forEach(img => {
    img.addEventListener("click", () => {

      // 🔒 En móviles NO se abre el modal
      if (window.innerWidth < 768) return;

      modal.style.display = "flex";
      modalImg.src = img.src;
    });
  });

  // botón cerrar
  cerrarBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // cerrar al hacer click afuera de la imagen
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});