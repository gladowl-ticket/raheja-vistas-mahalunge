!(function (c) {
  "use strict";

  function b() {
    i < f[g].length
      ? ((m.textContent += f[g][i]), i++, setTimeout(b, n))
      : setTimeout(d, k);
  }

  function d() {
    0 < i
      ? ((m.textContent = f[g].substring(0, i - 1)), i--, setTimeout(d, j))
      : ((g = (g + 1) % f.length), setTimeout(b, n));
  }
  c(window).scroll(function () {
    300 < c(this).scrollTop()
      ? c(".sticky-top").addClass("shadow").css("top", "0px")
      : c(".sticky-top").removeClass("shadow").css("top", "-100px");
  }),
    c(window).scroll(function () {
      100 < c(this).scrollTop()
        ? c(".back-to-top").fadeIn()
        : c(".back-to-top").fadeOut();
    }),
    c(".back-to-top").click(function (b) {
      b.preventDefault(),
        c("html, body").animate(
          {
            scrollTop: 0,
          },
          "300"
        );
    }),
    c(".amenities_carousel").owlCarousel({
      loop: !0,
      margin: 40,
      nav: !0,
      center: !0,
      dots: !1,
      autoplay: !0,
      autoplayTimeout: 3e3,
      navText: [
        "<img src='./images/raheja/logo/back.webp' alt='Next'>",
        "<img src='./images/raheja/logo/next.webp' alt='Previous'>",
      ],
      responsive: {
        0: {
          items: 1,
        },
        600: {
          items: 1,
        },
        1024: {
          items: 3,
        },
      },
    }),
    c(".gallery_carousel").owlCarousel({
      autoplay: !0,
      autoplayTimeout: 2e3,
      smartSpeed: 500,
      margin: 10,
      loop: !0,
      center: !1,
      dots: !1,
      nav: !0,
      navText: [
        "<img src='./images/raheja/logo/back.webp' alt='Next'>",
        "<img src='./images/raheja/logo/next.webp' alt='Previous'>",
      ],
      responsive: {
        0: {
          items: 1,
        },
        600: {
          items: 1,
        },
        1024: {
          items: 3,
        },
      },
    }),
    $("a.nav-link").on("click", function (b) {
      b.preventDefault(),
        (b = $(this).attr("href")),
        $("a.nav-link").removeClass("active"),
        $(this).addClass("active"),
        $("html, body").animate(
          {
            scrollTop: $(b).offset().top - 80,
          },
          5
        );
    }),
    $(".nav-link a").on("click", function (b) {
      b.preventDefault(),
        (b = $(this).attr("href")),
        $(".nav-link a").removeClass("active"),
        $(this).addClass("active"),
        $("html, body").animate(
          {
            scrollTop: $(b).offset().top - 80,
          },
          5
        );
    }),
    $("a.c_btn").on("click", function (b) {
      b.preventDefault(),
        (b = $(this).attr("href")),
        $(".a.c_btn").removeClass("active"),
        $(this).addClass("active"),
        $("html, body").animate(
          {
            scrollTop: $(b).offset().top - 80,
          },
          5
        );
    });
  var e = window.location.href;
  c('.navbar-nav a[href="' + e + '"]').addClass("active"),
    c("[data-bgimg]").each(function () {
      c(this).css("background-image", "url(" + c(this).data("bgimg") + ")");
    });

  document.addEventListener("DOMContentLoaded", () => setTimeout(b, 500)),
    document.addEventListener("DOMContentLoaded", function () {
      const d = document.querySelectorAll(".nav-item.nav-link"),
        a = document.querySelectorAll("section");
      window.addEventListener("scroll", function () {
        let e = window.scrollY + 300;
        a.forEach((c) => {
          c.offsetTop <= e &&
            c.offsetTop + c.offsetHeight > e &&
            d.forEach((b) => {
              b.classList.remove("active"),
                `#${c.id}` === b.getAttribute("href") &&
                  b.classList.add("active");
            });
        });
      });
    });
})(jQuery);
