'use strict';

document.addEventListener('DOMContentLoaded', function () {

    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "1.5",
        autoHeight: true,
        speed: 4000,
        autoplay: {
            delay: 3000,
          },    
        coverflowEffect: {
          rotate: 50,
          depth: 10,
          modifier: 1,
          slideShadows: true,
        },
        loop: true,
      });
  
      

});