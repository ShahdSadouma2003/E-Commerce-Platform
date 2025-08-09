document.addEventListener("DOMContentLoaded", function() {
  // Product Swiper
  var swiperProduct = new Swiper(".mySwiperNewProduct", {
    slidesPerView: 1,
    spaceBetween: 10,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      740: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1000: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1224: {
        slidesPerView: 5,
        spaceBetween: 20,
      },
    },
  });

  // Initialize Swiper for Testimonials
  var swiperTestimonials = new Swiper(".mySwiperTestimonials", {
    slidesPerView: 1,
    spaceBetween: 10,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });
});
