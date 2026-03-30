/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";

publicWidget.registry.ZencoreServicesCarousel = publicWidget.Widget.extend({
    selector: ".s_hypersonic_services",

    start() {
        this._super(...arguments);
        setTimeout(() => this._init(), 100);
        return Promise.resolve();
    },

    _init() {
        this.track = this.el.querySelector(".zc-services-track");
        this.prevBtn = this.el.querySelector(".zc-prev");
        this.nextBtn = this.el.querySelector(".zc-next");
        this.paginationContainer = this.el.querySelector(".zc-services-pagination");

        if (!this.track) return;

        this.cards = Array.from(this.track.children);
        this.totalCards = this.cards.length;

        this.currentIndex = 0;

        this._updateCardsPerView();
        this._generateDots();
        this._bindEvents();
        this._goTo(0, false);
    },

    _updateCardsPerView() {
        const w = window.innerWidth;

        if (w >= 1200) this.cardsPerView = 4;
        else if (w >= 992) this.cardsPerView = 3;
        else if (w >= 768) this.cardsPerView = 2;
        else this.cardsPerView = 1;

        this.maxIndex = Math.max(0, this.totalCards - this.cardsPerView);
    },

    _bindEvents() {
        if (this.prevBtn)
            this.prevBtn.addEventListener("click", () => this._goTo(this.currentIndex - 1));

        if (this.nextBtn)
            this.nextBtn.addEventListener("click", () => this._goTo(this.currentIndex + 1));

        window.addEventListener("resize", () => {
            this._updateCardsPerView();
            this._goTo(this.currentIndex, false);
        });
    },

    _goTo(index, animate = true) {
        index = Math.max(0, Math.min(index, this.maxIndex));
        this.currentIndex = index;

        const cardWidth = this.cards[0].offsetWidth;
        const gap = parseInt(getComputedStyle(this.track).gap) || 30;

        const translateX = -(cardWidth + gap) * index;

        this.track.style.transition = animate
            ? "transform .7s cubic-bezier(.22,1,.36,1)"
            : "none";

        this.track.style.transform = `translateX(${translateX}px)`;

        this._updateDots();
    },

    _generateDots() {
        if (!this.paginationContainer) return;

        this.paginationContainer.innerHTML = "";

        for (let i = 0; i <= this.maxIndex; i++) {
            const dot = document.createElement("button");
            dot.classList.add("zc-pagination-dot");
            dot.addEventListener("click", () => this._goTo(i));
            this.paginationContainer.appendChild(dot);
        }

        this.dots = Array.from(this.paginationContainer.children);
        this._updateDots();
    },

    _updateDots() {
        if (!this.dots) return;
        this.dots.forEach((d, i) =>
            d.classList.toggle("active", i === this.currentIndex)
        );
    },
});

export default publicWidget.registry.ZencoreServicesCarousel;