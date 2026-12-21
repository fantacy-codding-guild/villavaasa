
// Gallery Swiper

(async () => {

	await new Promise((resolve) => {
		let interval = setInterval(() => {
			let isLoaded = pano.getIsLoaded();
			if (isLoaded) {
				clearInterval(interval);
				resolve();
			}
		}, 50);
	});

	function loadSwiper(callback) {
		// Check if already loaded
		if (window.Swiper) {
			callback && callback();
			return;
		}

		// Load CSS
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "3rdparty/swiper/swiper-bundle.min.css";
		document.head.appendChild(link);

		// Load JS
		const script = document.createElement("script");
		script.src = "3rdparty/swiper/swiper-bundle.min.js";
		script.onload = function () {
			// Now Swiper is globally available as window.Swiper
			callback && callback();
		};
		document.head.appendChild(script);
	}

	let gallery_containers = document.querySelectorAll(".gallery_container");
	gallery_containers.forEach((container) => {
		let total_slides = container.getAttribute("aria-description") || 0;
		let image_path = container.getAttribute("aria-details") || "gallery";
		if (total_slides == 0 || !total_slides) {
			return;
		}

		loadSwiper(function () {
			// states
			let current_window = "";

			// create swiper container
			let swiper_container = document.createElement("div");
			swiper_container.classList.add("swiper");

			// create swiper wrapper
			let swiper_wrapper = document.createElement("div");
			swiper_wrapper.classList.add("swiper-wrapper");

			// swiper slides
			[...Array(Number(total_slides))].forEach((_, index) => {
				index = index < 10 ? `0${index}` : index;
				let slide = document.createElement("div");
				slide.classList.add("swiper-slide");

				// swiper-zoom-container
				var zoom_container = document.createElement("div");
				zoom_container.classList.add("swiper-zoom-container");
				slide.appendChild(zoom_container);

				// slide image
				let slide_image = document.createElement("img");
				slide_image.src = `${image_path}/img_${index}.jpg`;
				slide_image.alt = `Image ${index + 1}`;
				zoom_container.appendChild(slide_image);

				swiper_wrapper.appendChild(slide);
			});
			swiper_container.appendChild(swiper_wrapper);

			// previous next button
			let button_prev = document.createElement("div");
			button_prev.classList.add("button-prev");
			button_prev.innerHTML =
				'<svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 20L0 10L10 0L11.775 1.775L3.55 10L11.775 18.225L10 20Z" fill="#FFFFFF"/></svg>';
			swiper_container.appendChild(button_prev);

			let button_next = document.createElement("div");
			button_next.classList.add("button-next");
			button_next.innerHTML =
				'<svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.025 20L0.25 18.225L8.475 10L0.25 1.775L2.025 0L12.025 10L2.025 20Z" fill="#FFFFFF"/></svg>';
			swiper_container.appendChild(button_next);

			// swiper pagination
			let swiper_pagination = document.createElement("div");
			swiper_pagination.classList.add("swiper-pagination");
			swiper_container.appendChild(swiper_pagination);

			container.appendChild(swiper_container);

			// initialize swiper
			let swiper = new Swiper(swiper_container, {
				slidesPerView: total_slides > 4 ? 2 : 1,
				spaceBetween: 60,
				autoplay: {
					delay: 10 * 1000,
					disableOnInteraction: false,
				},
				loop: total_slides > 4 ? true : false,
				grabCursor: true,
				effect: "coverflow" || total_slides > 4 ? "coverflow" : "slide",
				centeredSlides: true,
				coverflowEffect: {
					rotate: 0,
					stretch: 0,
					depth: 1500,
					scale: 0.5,
					modifier: 0.3,
					slideShadows: false,
				},
				pagination: {
					el: swiper_pagination,
					type: "custom",
					clickable: true,
					renderCustom: function (_, current, total) {
						current = current < 10 ? "0" + current : current;
						total = total < 10 ? "0" + total : total;
						return current + " / " + total;
					},
				},
				zoom: {
					// containerClass: zoom_container,
					maxRatio: 3,
					minRatio: 1,
					zoomedSlideClass: "swiper-slide-zoomed",
					toggle: false,
				},
				navigation: {
					nextEl: button_next,
					prevEl: button_prev,
				},
				breakpoints: {
					768: {
						slidesPerView: 2,
						coverflowEffect: {
							rotate: 0,
							stretch: 0,
							depth: 1500,
							scale: 0.5,
							modifier: 0.3,
							slideShadows: false,
						},
					},
				},
			});

			swiper.on("zoomChange", (_, scale, imageEl, sliderEl) => {
				// pause autoplay when zoomed in
				if (scale && scale !== 1) {
					swiper.autoplay.pause();
				} else {
					swiper.autoplay.resume();
				}
			});

			// double tap to zoom
			swiper.on("doubleTap", (swiper, e) => {
				const zoom = swiper.zoom;
				const scale = zoom.scale || 1;

				let activeIndex = swiper.realIndex;
				let activeElement = swiper.slides[swiper.activeIndex];

				let img = activeElement.querySelector("img");
				// if (!img) return;
				let image_height = img.offsetHeight;
				let image_width = img.offsetWidth;

				// check required scaling to fit screen
				let screen_height = window.innerHeight;
				let screen_width = window.innerWidth;

				let height_ratio = screen_height / image_height;
				let width_ratio = screen_width / image_width;
				let max_ratio = Math.max(height_ratio, width_ratio);

				if (scale === 1) {
					zoom.in(max_ratio);
				} else {
					zoom.out();
				}
			});

			swiper.on("slideChange", () => {
				// Force zoom reset on every slide change
				swiper.zoom.out();
			});

			// handle current window
			pano.on("varchanged_CurrentWindow", () => {
				let new_window = pano.getVariableValue("CurrentWindow");
				if (new_window === current_window) return;

				if (current_window.toLowerCase() == "gallery") {
					// reset zoom
					swiper.zoom.out();
					swiper.autoplay.pause();
				}

				if (new_window.toLowerCase() == "gallery") {
					swiper.autoplay.resume();
				}
				current_window = new_window;
			});
		});
	});
})();
