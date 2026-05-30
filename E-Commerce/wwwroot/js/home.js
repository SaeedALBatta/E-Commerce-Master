/**
 * LEGACY ELEVEN — Home Page JavaScript
 * Tech: Vanilla JS (no jQuery, no inline scripts in views)
 * All logic separated from the View layer per project rules.
 */

(function () {
    'use strict';

    /* ============================================================
       1. Sticky Navbar Glass Transition
       ============================================================ */
    function initStickyNav() {
        const navbar = document.getElementById('le-navbar');
        if (!navbar) return;

        const onScroll = function () {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // run once on load
    }

    /* ============================================================
       2. Mouse Spotlight on Product / Team Cards
       ============================================================ */
    function initSpotlights() {
        const spotlightEls = document.querySelectorAll('.spotlight-bg');
        if (!spotlightEls.length) return;

        document.addEventListener('mousemove', function (e) {
            spotlightEls.forEach(function (el) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Only apply when mouse is reasonably close to the element
                if (x >= -100 && x <= rect.width + 100 && y >= -100 && y <= rect.height + 100) {
                    el.style.background =
                        'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(212,175,55,0.18) 0%, transparent 70%)';
                }
            });
        }, { passive: true });
    }

    /* ============================================================
       3. Live Countdown Timer — Next World Cup 2026
       ============================================================ */
    function initCountdown() {
        var daysEl  = document.getElementById('countdown-days');
        var hoursEl = document.getElementById('countdown-hours');
        var minsEl  = document.getElementById('countdown-mins');

        if (!daysEl || !hoursEl) return;

        // FIFA World Cup 2026 opens June 11, 2026 (USA-Mexico-Canada)
        var targetDate = new Date('2026-06-11T00:00:00');

        function tick() {
            var now  = new Date();
            var diff = targetDate - now;

            if (diff <= 0) {
                daysEl.textContent  = '000';
                hoursEl.textContent = '00';
                if (minsEl) minsEl.textContent = '00';
                return;
            }

            var days  = Math.floor(diff / (1000 * 60 * 60 * 24));
            var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

            daysEl.textContent  = days;
            hoursEl.textContent = String(hours).padStart(2, '0');
            if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
        }

        tick();
        setInterval(tick, 60000); // update every minute
    }

    /* ============================================================
       4. Team horizontal-scroll — drag to scroll
       ============================================================ */
    function initDragScroll() {
        var slider = document.getElementById('teams-scroll');
        if (!slider) return;

        var isDown = false;
        var startX;
        var scrollLeft;

        slider.addEventListener('mousedown', function (e) {
            isDown = true;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', function () {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mouseup', function () {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mousemove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            var x    = e.pageX - slider.offsetLeft;
            var walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });

        slider.style.cursor = 'grab';
    }

    /* ============================================================
       5. Add-to-cart micro-animation
       ============================================================ */
    function initCartButtons() {
        var btns = document.querySelectorAll('.add-to-cart-btn');
        btns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                btn.classList.add('btn-added');
                var icon = btn.querySelector('.material-symbols-outlined');
                if (icon) {
                    var original = icon.textContent.trim();
                    icon.textContent = 'check';
                    setTimeout(function () {
                        icon.textContent = original;
                        btn.classList.remove('btn-added');
                    }, 1200);
                }
            });
        });
    }

    /* ============================================================
       6. Newsletter form — basic validation feedback
       ============================================================ */
    function initNewsletterForm() {
        var form = document.getElementById('vault-form');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = form.querySelector('input[type="email"]');
            if (!emailInput || !emailInput.value.trim()) return;

            var btn = form.querySelector('.vault-submit-btn');
            if (btn) {
                var originalText = btn.textContent;
                btn.textContent = 'JOINED ✓';
                btn.disabled = true;
                btn.style.opacity = '0.8';

                setTimeout(function () {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.opacity = '';
                    emailInput.value = '';
                }, 3000);
            }
        });
    }

    /* ============================================================
       INIT — run after DOM ready
       ============================================================ */
    document.addEventListener('DOMContentLoaded', function () {
        initStickyNav();
        initSpotlights();
        initCountdown();
        initDragScroll();
        initCartButtons();
        initNewsletterForm();
    });

}());
