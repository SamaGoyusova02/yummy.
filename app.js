    const menubar = document.getElementById('menubar')
    const openmenu = document.getElementById('openmenu');
    const closemenu = document.getElementById('closemenu');
   openmenu.onclick = function(){
    menubar.style.left = '0'
    menubar.classList.remove('hidden')
    menubar.style.transition = '2s ease-in out'
   }
   closemenu.onclick = function(){
    menubar.style.left = '-100%'
    menubar.classList.remove('hidden')
    menubar.style.transition = '2s ease-in out'

   }
   // slider 2 js
   const swiperEl = document.querySelector('swiper-container');
    const swiper = swiperEl.swiper;

    var appendNumber = 4;
    var prependNumber = 1;
    document
      .querySelector(".prepend-2-slides")
      .addEventListener("click", function (e) {
        e.preventDefault();
        swiper.prependSlide([
          '<swiper-slide>Slide ' + --prependNumber + "</swiper-slide>",
          '<swiper-slide>Slide ' + --prependNumber + "</swiper-slide>",
        ]);
      });
    document
      .querySelector(".prepend-slide")
      .addEventListener("click", function (e) {
        e.preventDefault();
        swiper.prependSlide(
          '<swiper-slide>Slide ' + --prependNumber + "</swiper-slide>"
        );
      });
    document
      .querySelector(".append-slide")
      .addEventListener("click", function (e) {
        e.preventDefault();
        swiper.appendSlide(
          '<swiper-slide>Slide ' + ++appendNumber + "</swiper-slide>"
        );
      });
    document
      .querySelector(".append-2-slides")
      .addEventListener("click", function (e) {
        e.preventDefault();
        swiper.appendSlide([
          '<swiper-slide>Slide ' + ++appendNumber + "</swiper-slide>",
          '<swiper-slide>Slide ' + ++appendNumber + "</swiper-slide>",
        ]);
      });
     
//slider js
const swiperParams = {
  slidesPerView: 1, 
  spaceBetween: 10,
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
  on: {
    init() {
    
    },
  },
};
Object.assign(swiperEl, swiperParams);
swiperEl.initialize();

//slider js gallery
const swiperEl2 = document.querySelector('swiper-container');

const swiperParams2 = {
  slidesPerView: 1,
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 6 },
  },
};

Object.assign(swiperEl2, swiperParams2);
swiperEl2.initialize();