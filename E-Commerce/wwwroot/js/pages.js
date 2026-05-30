/**
 * LEGACY ELEVEN — Pages JavaScript
 * Micro-interactions for Login, Cart, Vault, Admin and other pages.
 * Separated from views per project rules.
 */

(function () {
    'use strict';

    /* ============================================================
       1. Login / Register — Input Focus Micro-Animation
       ============================================================ */
    function initAuthInputFocus() {
        var inputs = document.querySelectorAll('.auth-input');
        if (!inputs.length) return;

        inputs.forEach(function (input) {
            input.addEventListener('focus', function () {
                var parent = input.closest('.auth-input-icon-wrap');
                if (parent) parent.classList.add('focused');
            });

            input.addEventListener('blur', function () {
                var parent = input.closest('.auth-input-icon-wrap');
                if (parent) parent.classList.remove('focused');
            });
        });
    }

    /* ============================================================
       2. Login Form — Premium Submission Animation
       ============================================================ */
    function initLoginForm() {
        var form = document.getElementById('login-form');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            var btn = form.querySelector('button[type="submit"]');
            if (!btn) return;

            // Allow the form to submit naturally to the ASP.NET controller
            // But add a brief visual feedback
            btn.innerHTML = '<span class="material-symbols-outlined align-middle" style="font-size:20px;">progress_activity</span> AUTHENTICATING...';
            btn.disabled = true;
            btn.style.opacity = '0.7';
        });
    }

    /* ============================================================
       3. Shop Page — Filter Buttons Toggle
       ============================================================ */
    function initShopFilters() {
        var btns = document.querySelectorAll('.shop-filter-btn');
        if (!btns.length) return;

        btns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                btns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
            });
        });
    }

    /* ============================================================
       4. Vault Page — Chart Bar Animation
       ============================================================ */
    function initVaultCharts() {
        var bars = document.querySelectorAll('.vault-chart-bar, .vault-chart-bar-active');
        if (!bars.length) return;

        bars.forEach(function (bar, index) {
            var originalHeight = bar.style.height;
            bar.style.height = '0px';
            setTimeout(function () {
                bar.style.transition = 'height 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
                bar.style.height = originalHeight;
            }, 100 * index);
        });
    }

    /* ============================================================
       5. Admin Page — Confirmation Dialogs
       ============================================================ */
    function initAdminActions() {
        var suspendBtns = document.querySelectorAll('[data-action="suspend"]');
        suspendBtns.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                if (!confirm('Are you sure you want to perform this action?')) {
                    e.preventDefault();
                }
            });
        });
    }

    /* ============================================================
       INIT — run after DOM ready
       ============================================================ */
    document.addEventListener('DOMContentLoaded', function () {
        initAuthInputFocus();
        initLoginForm();
        initShopFilters();
        initVaultCharts();
        initAdminActions();
    });

}());
