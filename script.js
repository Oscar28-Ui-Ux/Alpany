/* clientes */

new Swiper(".card-wrapper", {
  loop: true,
  spaceBetween: 30,

  // Pagination bullets
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    },
  }
});


/* Nosotros */
const sliderTabs = document.querySelectorAll(".slider-tab");
const sliderIndicator = document.querySelector(".slider-indicator");
const sliderControls = document.querySelector(".slider-controls");


const updateIndicator = (tab, index) => {
  sliderIndicator.style.transform = `translateX(${tab.offsetLeft - 20}px)`;
  sliderIndicator.style.width = `${tab.getBoundingClientRect().width}px`;

/*Scroll texto*/

const scrollLeft = sliderTabs[index].offsetLeft - sliderControls.offsetWidth / 2 + sliderTabs[index].offsetWidth / 2;
sliderControls.scrollTo({ left: scrollLeft, behavior: "smooth" });
}

const swiper = new Swiper(".slider-container", {
  effect: "fade",
  speed: 1300,
  autoplay: { delay: 4000} ,
  navigation: {
    prevEl: "#slide-prev",
    nextEl: "#slide-next"
  },
  on: {

    /*raya siga el slider*/
    slideChange: () => {
      const currentTabIndex = [...sliderTabs].indexOf(sliderTabs[swiper.activeIndex]);
      updateIndicator(sliderTabs[swiper.activeIndex],currentTabIndex);
    },
    reachEnd: () => swiper.autoplay.stop()
  }
});

/*click de los texto de pag*/
sliderTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    swiper.slideTo(index);
    updateIndicator(tab, index);
  });
});

updateIndicator(sliderTabs[0], 0);
window.addEventListener("resize",() => updateIndicator(sliderTabs[swiper.activeIndex], 0));



/*ENVIE A CADA BOTON DE CLIENTE*/

document.addEventListener('DOMContentLoaded', () => {
    const tarjetas = document.querySelectorAll('.card-item');

    tarjetas.forEach((tarjeta, i) => {
    const link = tarjeta.querySelector('.card-link');
    if (!link) return;

    link.addEventListener('click', (e) => {
      e.preventDefault(); // evita que el href="#" te mande arriba
      const clienteNum = i + 1;
      window.location.href = `servicio.html?cliente=${clienteNum}`;
    });
  });
});


