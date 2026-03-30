/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";

publicWidget.registry.ZencoreDynamicCarousel = publicWidget.Widget.extend({
    selector: ".s_hypersonic_dynamic_carousel",

    start() {
        this._super(...arguments);

        // Disable animation in editor mode
        if (document.body.classList.contains("editor_enable")) {
            return;
        }

        this.track = this.el.querySelector(".hc-dc-track");
        if (!this.track) return;

        this.cards = Array.from(this.track.children);
        if (this.cards.length === 0) return;

        this._setupInfiniteLoop();
        this._startAutoScroll();
    },

    _setupInfiniteLoop() {
        // clone all cards once
        this.cards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add("hc-dc-clone");
            this.track.appendChild(clone);
        });

        this.totalCards = this.track.children.length;
        this.currentIndex = 0;
        this.cardWidth = this.cards[0].offsetWidth + 40; // 40 = gap
    },

    _startAutoScroll() {
        this.interval = setInterval(() => {
            this._moveNext();
        }, 2500); // speed
    },

    _moveNext() {
        this.currentIndex++;

        this.track.style.transition = "transform 0.7s cubic-bezier(.22,.61,.36,1)";
        this.track.style.transform =
            `translateX(-${this.cardWidth * this.currentIndex}px)`;

        // when reach cloned end → reset instantly (no jump)
        if (this.currentIndex >= this.cards.length) {
            setTimeout(() => {
                this.track.style.transition = "none";
                this.currentIndex = 0;
                this.track.style.transform = "translateX(0px)";
            }, 700);
        }
    },

    destroy() {
        if (this.interval) {
            clearInterval(this.interval);
        }
        this._super(...arguments);
    }
});

export default publicWidget.registry.ZencoreDynamicCarousel;
