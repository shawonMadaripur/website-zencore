/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";

publicWidget.registry.HypersonicPartners = publicWidget.Widget.extend({
    selector: ".s_hypersonic_partners",

    start() {
        this._super(...arguments);
        this._sync();
    },

    _sync() {
        const track = this.el.querySelector(".hc-partners-track");
        const row = this.el.querySelector(".hc-partners-row");

        if (!track || !row) return;

        // remove old clone
        const old = track.querySelector(".hc-partners-row-clone");
        if (old) old.remove();

        // clone row
        const clone = row.cloneNode(true);
        clone.classList.remove("hc-partners-row");
        clone.classList.add("hc-partners-row-clone");
        clone.setAttribute("aria-hidden", "true");

        track.appendChild(clone);
    },
});

export default publicWidget.registry.HypersonicPartners;