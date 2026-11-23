/**
 * DOMIQ Authentication System - Universal Scripts
 * Works in all environments: file:/// (direct double-click) and http:// (web server).
 */

(function () {
  'use strict';

  var THEME_KEY = 'domiq-theme-pref';

  var MOON_ICON = 
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    '</svg>' +
    '<span>Dark</span>';

  var SUN_ICON = 
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="5"></circle>' +
      '<line x1="12" y1="1" x2="12" y2="3"></line>' +
      '<line x1="12" y1="21" x2="12" y2="23"></line>' +
      '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
      '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
      '<line x1="1" y1="12" x2="3" y2="12"></line>' +
      '<line x1="21" y1="12" x2="23" y2="12"></line>' +
      '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
      '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>' +
    '</svg>' +
    '<span>Light</span>';

  var EYE_ICON = 
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>' +
      '<circle cx="12" cy="12" r="3"></circle>' +
    '</svg>';

  var EYE_OFF_ICON = 
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>' +
      '<line x1="1" y1="1" x2="23" y2="23"></line>' +
    '</svg>';

  // Apply Theme function
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body && document.body.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.body && document.body.removeAttribute('data-theme');
    }
    
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // Handle private browsing or restricted environments
    }

    var toggleBtn = document.getElementById('themeToggleBtn');
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  function initTheme() {
    var savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_KEY);
    } catch (e) {}

    var theme = savedTheme;
    if (!theme) {
      theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }
    applyTheme(theme);
  }

  // Toggle single password input
  function togglePasswordVisibility(button) {
    var targetId = button.getAttribute('data-target');
    if (!targetId) return;
    var input = document.getElementById(targetId);
    if (!input) return;

    if (input.type === 'password') {
      input.type = 'text';
      button.innerHTML = EYE_OFF_ICON;
      button.setAttribute('aria-label', 'Hide password');
    } else {
      input.type = 'password';
      button.innerHTML = EYE_ICON;
      button.setAttribute('aria-label', 'Show password');
    }
  }

  // Global Toast function
  function showToast(message, type, duration) {
    type = type || 'info';
    duration = duration || 3500;

    var existing = document.querySelector('.domiq-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'domiq-toast' + (type === 'success' ? ' toast-success' : type === 'error' ? ' toast-error' : '');

    var iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
    if (type === 'success') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
    } else if (type === 'error') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
    }

    toast.innerHTML = iconSvg + ' <span>' + message + '</span>';
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(function () { toast.remove(); }, 300);
    }, duration);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Fast event delegation for clicks (works even before DOMContentLoaded finishes!)
  document.addEventListener('click', function (e) {
    // Check if clicked element or parent is themeToggleBtn
    var themeBtn = e.target.closest('#themeToggleBtn');
    if (themeBtn) {
      e.preventDefault();
      toggleTheme();
      return;
    }

    // Check if clicked element or parent is password-toggle-btn
    var pwdBtn = e.target.closest('.password-toggle-btn');
    if (pwdBtn) {
      e.preventDefault();
      togglePasswordVisibility(pwdBtn);
      return;
    }
  });

  // Init early
  initTheme();

  // Also init on DOMContentLoaded to guarantee button contents are updated
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTheme();
    });
  } else {
    initTheme();
  }

  // Export to window for access anywhere
  window.DOMIQ = {
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    initTheme: initTheme,
    togglePasswordVisibility: togglePasswordVisibility,
    showToast: showToast,
    isValidEmail: isValidEmail
  };
})();
