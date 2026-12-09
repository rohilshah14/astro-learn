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
  const wrap = document.getElementById("blog-search-wrap");
  const toggle = document.getElementById("blog-search-toggle");
  const input = document.getElementById("blog-search-input");
  const emptyState = document.getElementById("blog-empty-state");
  const cards = Array.from(document.querySelectorAll(".blog-card"));

  if (!wrap || !toggle || !input) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = wrap.classList.toggle("is-open");
    if (isOpen) {
      setTimeout(() => input.focus(), 150);
    } else if (!input.value.trim()) {
      wrap.classList.remove("is-open");
    }
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target) && !input.value.trim()) {
      wrap.classList.remove("is-open");
    }
  });

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = input.value.trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const text = (card.textContent || "").toLowerCase();
        const match = !query || text.includes(query);
        card.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? "block" : "none";
      }
    }, 300);
  });

  const dropdowns = document.querySelectorAll(".blog-filter-dropdown");

  const closeAll = () => {
    dropdowns.forEach((d) => {
      d.classList.remove("is-open");
      d.querySelector(".blog-dropdown-toggle")?.setAttribute(
        "aria-expanded",
        "false",
      );
    });
  };

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".blog-dropdown-toggle");
    toggle?.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = dropdown.classList.contains("is-open");
      closeAll();
      if (!wasOpen) {
        dropdown.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (
      !(e.target instanceof Element) ||
      !e.target.closest(".blog-filter-dropdown")
    ) {
      closeAll();
    }
  });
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
