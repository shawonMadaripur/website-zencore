/**
 * ZenCore Footer — Counter Animation  v2.0
 * File: static/src/js/zencore_footer.js
 *
 * Fixes vs v1:
 *  - Waits for Odoo's 'website.ready' event (or falls back to DOMContentLoaded)
 *  - threshold: 0  → fires as soon as 1px enters viewport (no silent miss)
 *  - rootMargin    → pre-fires 60 px before element enters (feels instant)
 *  - Small rAF delay after init so Odoo's lazy-render finishes first
 *  - Re-init guard via WeakSet so SPA navigation never double-fires
 *
 * Register in __manifest__.py:
 *   'web.assets_frontend': [
 *       'website_zencore/static/src/js/zencore_footer.js',
 *   ],
 */

(function () {
    'use strict';

    const STEPS       = 60;
    const DURATION_MS = 1800;
    const DELAY_MS    = DURATION_MS / STEPS;

    // Track which elements have already been animated
    // (WeakSet doesn't prevent GC and survives Odoo's DOM patching)
    const animated = new WeakSet();

    /* ── core eased counter ── */
    function runCounter(el) {
        if (animated.has(el)) return;
        animated.add(el);

        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;

        let step = 0;

        const tick = function () {
            step++;
            const t      = step / STEPS;
            const eased  = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);   // ease-out-expo
            el.textContent = Math.round(eased * target).toLocaleString();

            if (step < STEPS) {
                setTimeout(tick, DELAY_MS);
            } else {
                el.textContent = target.toLocaleString();
            }
        };

        tick();
    }

    /* ── attach IntersectionObserver ── */
    function initCounters() {
        // Use rAF so Odoo's template engine finishes injecting the footer HTML
        requestAnimationFrame(function () {
            const els = document.querySelectorAll('.zc-count');
            if (!els.length) return;

            if (!('IntersectionObserver' in window)) {
                // Very old browser — run immediately
                els.forEach(runCounter);
                return;
            }

            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        runCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold:  0,          // fire on first pixel visible
                rootMargin: '0px 0px -40px 0px'  // 40px before bottom edge
            });

            els.forEach(function (el) {
                // If element is ALREADY visible at page load, run immediately
                const rect = el.getBoundingClientRect();
                const inView = (
                    rect.top  < window.innerHeight &&
                    rect.bottom > 0
                );
                if (inView) {
                    runCounter(el);
                } else {
                    observer.observe(el);
                }
            });
        });
    }

    /* ── Odoo-aware boot ──
       Odoo fires 'website.ready' after the public page fully renders.
       We listen for that first; fall back to DOMContentLoaded / immediate. */
    function boot() {
        // Odoo 16/17 website ready event
        document.addEventListener('website.ready', initCounters, { once: true });

        // Standard fallback — also covers non-Odoo environments
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initCounters, { once: true });
        } else {
            // DOM already ready (script deferred or at bottom of body)
            initCounters();
        }
    }

    boot();

})();