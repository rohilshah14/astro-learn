	document.addEventListener('DOMContentLoaded', () => {
		if (window.jQuery && window.jQuery.fn.slick) {
			window.jQuery('.industries-slick').slick({
				slidesToShow: 4,
				slidesToScroll: 1,
				autoplay: true,
				autoplaySpeed: 2500,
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
				easing: 'ease-out-cubic',
				offset: 80,
				once: true,
			});