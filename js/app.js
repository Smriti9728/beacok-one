const navbarToggler = document.querySelector(".navbar-toggler");
navbarToggler.addEventListener("click", () => {
  navbarToggler.classList.toggle("active");
});

// for slick slider
$("document").ready(() => {
  $(".testmonial-slider").slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "10px",
    asNavFor: '.testmonial-cntn'
  });

  $(".testmonial-cntn").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    asNavFor: '.testmonial-slider'
  });

  $(".testmonial-slider .slick-current").next().addClass("sl-next");
  $(".testmonial-slider .slick-current").prev().addClass("sl-prev");

  $(".testmonial-slider").on(
    "beforeChange",
    function (event, slick, currentSlide, nextSlide) {
      $(".testmonial-slider")
        .find(".slick-current")
        .next()
        .removeClass("sl-next");

      $(".testmonial-slider")
        .find(".slick-current")
        .prev()
        .removeClass("sl-prev");
    }
  );

  $(".testmonial-slider").on(
    "afterChange",
    function (event, slick, currentSlide, nextSlide) {
      $(".testmonial-slider").find(".slick-current").next().addClass("sl-next");

      $(".testmonial-slider").find(".slick-current").prev().addClass("sl-prev");
    }
  );
});
