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

  // Fallback light-dismiss for <dialog closedby="any"> on browsers without closedBy support
  function attachDialogLightDismiss(dialog) {
    if (!dialog || ('closedBy' in HTMLDialogElement.prototype)) return;
    var pressedOutside = false;
    var isOutside = function (e) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', function (e) {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', function (e) {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  // Centered Modal Pop-up Window for General Messages
  function showToast(message, type, _duration, customTitle) {
    type = type || 'info';

    var existing = document.getElementById('domiqGeneralPopup');
    if (existing) {
      if (existing.open) existing.close();
      existing.remove();
    }

    var titleText = customTitle || (
      type === 'success' ? 'Success' :
      type === 'error' ? 'Attention required' :
      'DOMIQ Notification'
    );

    var toneClass = type === 'success' ? 'popup-success' : type === 'error' ? 'popup-error' : 'popup-info';

    var iconSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
    if (type === 'success') {
      iconSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
    } else if (type === 'error') {
      iconSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
    }

    var dialog = document.createElement('dialog');
    dialog.id = 'domiqGeneralPopup';
    dialog.className = 'domiq-popup-dialog ' + toneClass;
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'domiqPopupTitle');

    dialog.innerHTML =
      '<div class="domiq-popup-card">' +
        '<div class="domiq-popup-icon">' + iconSvg + '</div>' +
        '<h1 id="domiqPopupTitle" class="domiq-popup-title"></h1>' +
        '<p id="domiqPopupMessage" class="domiq-popup-message"></p>' +
        '<form method="dialog" class="domiq-popup-actions">' +
          '<button type="submit" class="domiq-popup-btn" autofocus>OK</button>' +
        '</form>' +
      '</div>';

    dialog.querySelector('#domiqPopupTitle').textContent = titleText;
    dialog.querySelector('#domiqPopupMessage').textContent = message;

    attachDialogLightDismiss(dialog);
    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
      dialog.remove();
    });

    document.body.appendChild(dialog);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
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

  var ACCOUNTS_KEY = 'domiq-accounts';
  var USER_KEY = 'domiq-user';

  function formatNameFromEmail(email) {
    if (!email || typeof email !== 'string') return 'User';
    var local = email.split('@')[0] || 'User';
    var parts = local.split(/[._-]+/).filter(Boolean);
    if (!parts.length) return 'User';
    return parts.map(function (part) {
      var cleaned = part.replace(/\d+$/, '') || part;
      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
    }).join(' ');
  }

  function getInitials(fullName) {
    var clean = (fullName || 'User').trim();
    if (!clean) return 'U';
    var parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function readAccounts() {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function saveAccount(fullName, email) {
    var normalizedEmail = (email || '').trim().toLowerCase();
    var cleanName = (fullName || '').trim() || formatNameFromEmail(email);
    var accounts = readAccounts();
    var existing = accounts[normalizedEmail] || {};
    var profile = {
      fullName: cleanName,
      email: (email || '').trim(),
      phone: existing.phone || '',
      address: existing.address || '',
      emergencyContact: existing.emergencyContact || '',
      notes: existing.notes || '',
      role: existing.role || 'Home owner',
      avatarDataUrl: existing.avatarDataUrl || '',
      loggedIn: true
    };
    accounts[normalizedEmail] = profile;
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      localStorage.setItem(USER_KEY, JSON.stringify(profile));
    } catch (e) {}
    return profile;
  }

  function resolveUser(email) {
    var normalizedEmail = (email || '').trim().toLowerCase();
    var accounts = readAccounts();
    var matched = accounts[normalizedEmail];
    var profile = matched ? Object.assign({}, matched, { email: (email || '').trim(), loggedIn: true }) : {
      fullName: formatNameFromEmail(email),
      email: (email || '').trim(),
      phone: '',
      address: '',
      emergencyContact: '',
      notes: '',
      role: 'Home owner',
      avatarDataUrl: '',
      loggedIn: true
    };
    accounts[normalizedEmail] = profile;
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      localStorage.setItem(USER_KEY, JSON.stringify(profile));
    } catch (e) {}
    return profile;
  }

  function getCurrentUser() {
    try {
      var user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
      if (user && user.fullName) return user;
      if (user && user.email) {
        user.fullName = formatNameFromEmail(user.email);
        return user;
      }
    } catch (e) {}
    return {
      fullName: 'Guest User',
      email: 'user@domiq.io',
      phone: '',
      address: '',
      emergencyContact: '',
      notes: '',
      role: 'Home owner',
      avatarDataUrl: '',
      loggedIn: false
    };
  }

  function updateCurrentUser(updates) {
    var current = getCurrentUser();
    var next = Object.assign({}, current, updates);
    var normalizedEmail = (next.email || '').trim().toLowerCase();
    var accounts = readAccounts();
    if (normalizedEmail) {
      accounts[normalizedEmail] = next;
    }
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      localStorage.setItem(USER_KEY, JSON.stringify(next));
    } catch (e) {}
    return next;
  }

  // Export to window for access anywhere
  window.DOMIQ = {
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    initTheme: initTheme,
    togglePasswordVisibility: togglePasswordVisibility,
    showToast: showToast,
    showPopup: showToast,
    attachDialogLightDismiss: attachDialogLightDismiss,
    isValidEmail: isValidEmail,
    formatNameFromEmail: formatNameFromEmail,
    getInitials: getInitials,
    saveAccount: saveAccount,
    resolveUser: resolveUser,
    getCurrentUser: getCurrentUser,
    updateCurrentUser: updateCurrentUser
  };
})();
