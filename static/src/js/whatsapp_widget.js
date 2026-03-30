/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";

publicWidget.registry.ZencoreWhatsAppWidget = publicWidget.Widget.extend({
    selector: ".zencore-whatsapp-widget",
    
    /**
     * @override
     */
    start: function () {
        const self = this;
        const number = this.$el.data('number');
        
        console.log('=== ZenCore WhatsApp Widget Debug ===');
        console.log('Widget element found:', this.$el.length > 0);
        console.log('WhatsApp Number:', number);
        
        if (!number) {
            console.error('WhatsApp number not configured!');
            return this._super.apply(this, arguments);
        }

        // Build widget HTML
        this.$el.html(`
            <div class="zc-wa-card">
                <div class="zc-avatar"></div>
                <div class="zc-info">
                    <strong>Lauren Bennett</strong>
                    <small>Available Now</small>
                </div>
                <button class="zc-action">Contact</button>
            </div>
        `);

        // Click handler
        this.$el.find('.zc-wa-card').on('click', function(e) {
            e.preventDefault();
            const cleanNumber = number.replace(/[^0-9]/g, '');
            const whatsappUrl = `https://wa.me/${cleanNumber}`;
            console.log('Opening WhatsApp:', whatsappUrl);
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });

        console.log('Widget initialized successfully!');
        return this._super.apply(this, arguments);
    },
});

export default publicWidget.registry.ZencoreWhatsAppWidget;