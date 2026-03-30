/** @odoo-module **/
import publicWidget from "@web/legacy/js/public/public_widget";

/**
 * ZenCore Hero v8.0 — Clean Light Premium
 * File: static/src/js/s_hypersonic_hero_v2.js
 *
 * All effects are scroll-triggered. Zero infinite loops.
 *
 *  1. IntersectionObserver → adds .zc-in to animate elements
 *     CSS handles all transitions / keyframe animations
 *
 *  2. After bold-word wipe animation completes:
 *     inject .zc-caret that blinks exactly 4× then self-removes
 *
 *  3. Counter-up on .zc-stat-num when stat card enters view
 *     Single rAF chain, terminates on completion
 *
 *  4. Smooth mouse-parallax tilt on right collage (hover only)
 *     ±4° max, spring easing on leave — no polling loop
 */
publicWidget.registry.ZenCoreHeroV2 = publicWidget.Widget.extend({
    selector:              ".s_hypersonic_hero_v2",
    disabledInEditableMode: true,

    start() {
        this._super(...arguments);

        // ── Animated targets ───────────────────────────
        this._targets = Array.from(this.el.querySelectorAll(
            ".zc-eyebrow, .zc-hl-light, .zc-hl-hero-wrap, .zc-hl-strong, " +
            ".zc-desc, .zc-actions, .zc-proof, " +
            ".zc-img-panel, .zc-w-partner, .zc-w-kpi, " +
            ".zc-w-counter, .zc-w-activity"
        ));

        this._heroWrap  = this.el.querySelector(".zc-hl-hero-wrap");
        this._counterEl = this.el.querySelector(".zc-w-counter .zc-wc-num");
        this._collage   = this.el.querySelector("#zc-collage");
        this._caretDone = false;
        this._countDone = false;

        // ── IntersectionObserver ───────────────────────
        if ("IntersectionObserver" in window) {
            this._io = new IntersectionObserver(
                this._onEnter.bind(this),
                { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
            );
            this._targets.forEach(el => this._io.observe(el));
        } else {
            // Fallback: immediate reveal
            this._targets.forEach(el => el.classList.add("zc-in"));
            this._scheduleCaret(0);
            this._runCounter();
        }

        // ── Mouse parallax on collage ──────────────────
        if (this._collage) {
            const panel = this.el.querySelector(".zc-right") || this.el;
            this._panelEl = panel;
            this._onMove  = this._handleMove.bind(this);
            this._onLeave = this._handleLeave.bind(this);
            panel.addEventListener("mousemove",  this._onMove,  { passive: true });
            panel.addEventListener("mouseleave", this._onLeave, { passive: true });
        }

        return Promise.resolve();
    },

    destroy() {
        if (this._io)        { this._io.disconnect(); }
        if (this._caretTmr)  { clearTimeout(this._caretTmr); }
        if (this._panelEl)   {
            this._panelEl.removeEventListener("mousemove",  this._onMove);
            this._panelEl.removeEventListener("mouseleave", this._onLeave);
        }
        this._super(...arguments);
    },

    // ── IntersectionObserver callback ─────────────────

    _onEnter(entries) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) { return; }

            entry.target.classList.add("zc-in");
            this._io.unobserve(entry.target);

            // Bold-word wipe → schedule caret
            if (entry.target === this._heroWrap && !this._caretDone) {
                this._caretDone = true;
                // Wipe: 0.78s + 0.22s delay = 1.0s. Add small buffer.
                this._scheduleCaret(1080);
            }

            // Counter when counter widget enters view
            if (
                entry.target.classList.contains("zc-w-counter") &&
                !this._countDone
            ) {
                this._countDone = true;
                setTimeout(() => this._runCounter(), 480);
            }
        });
    },

    // ── Caret injection ────────────────────────────────

    _scheduleCaret(delay) {
        this._caretTmr = setTimeout(() => {
            const boldEl = this.el.querySelector(".zc-hl-hero");
            if (!boldEl) { return; }

            const caret = document.createElement("span");
            caret.className = "zc-caret";
            caret.setAttribute("aria-hidden", "true");
            boldEl.appendChild(caret);

            // 4 blinks × 0.75s = 3s. Remove after 3.3s.
            setTimeout(() => {
                if (caret.parentNode) { caret.parentNode.removeChild(caret); }
            }, 3300);
        }, delay);
    },

    // ── Counter-up ─────────────────────────────────────

    _runCounter() {
        const el = this._counterEl;
        if (!el) { return; }

        const suffix   = el.querySelector("span");
        const suffHtml = suffix ? suffix.outerHTML : "";
        const node     = el.childNodes[0];
        if (!node) { return; }

        const target = parseInt(node.textContent.trim(), 10);
        if (isNaN(target) || target < 1) { return; }

        const dur = 1250;
        const t0  = performance.now();

        const tick = (now) => {
            const elapsed = Math.min(now - t0, dur);
            const eased   = 1 - Math.pow(1 - elapsed / dur, 3);
            el.innerHTML  = Math.round(eased * target) + suffHtml;
            if (elapsed < dur) { requestAnimationFrame(tick); }
            else                { el.innerHTML = target + suffHtml; }
        };
        requestAnimationFrame(tick);
    },

    // ── Mouse parallax ─────────────────────────────────

    _handleMove(e) {
        if (!this._collage) { return; }
        const rect = this._panelEl.getBoundingClientRect();
        const nx = ((e.clientX - rect.left)  / rect.width  - 0.5) * 2;
        const ny = ((e.clientY - rect.top)   / rect.height - 0.5) * 2;
        const rY =  nx * 4;
        const rX = -ny * 3;
        this._collage.style.transition = "transform 0.10s linear";
        this._collage.style.transform  =
            `perspective(1000px) rotateY(${rY}deg) rotateX(${rX}deg)`;
    },

    _handleLeave() {
        if (!this._collage) { return; }
        this._collage.style.transition =
            "transform 0.70s cubic-bezier(0.22,1,0.36,1)";
        this._collage.style.transform  =
            "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    },
});

export default publicWidget.registry.ZenCoreHeroV2;