document.addEventListener("DOMContentLoaded", () => {
  if (window.jQuery && window.jQuery.fn.slick) {
    window.jQuery(".industries-slick").slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 1200,
      speed: 600,
      infinite: true,
      arrows: false,
      dots: false,
      pauseOnHover: true,
      responsive: [
        {
          breakpoint: 1280,
          settings: {
            slidesToShow: 3,
          },
        },
        {
          breakpoint: 1080,
          settings: {
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 1,
          },
        },
      ],
    });
  }
});

AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  offset: 80,
  once: true,
});

document.addEventListener("DOMContentLoaded", () => {
  const imgs = Array.from(document.querySelectorAll(".awards-img"));
  if (imgs.length < 2) return;

  const pool = imgs.map((img) => ({
    src: img.getAttribute("src") || "",
    alt: img.getAttribute("alt") || "",
  }));

  let offset = 0;

  setInterval(() => {
    offset = (offset + 1) % pool.length;
    imgs.forEach((img, index) => {
      img.classList.add("is-fading");
      setTimeout(() => {
        const next = pool[(index + offset) % pool.length];
        img.setAttribute("src", next.src);
        img.setAttribute("alt", next.alt);
        img.classList.remove("is-fading");
      }, 250);
    });
  }, 3000);
});
