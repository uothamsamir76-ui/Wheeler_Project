/**
 * DOMIQ User Dashboard - 5 Active Sensors Static Telemetry, Smooth SVG Chart,
 * Centered Alert/Warning Pop-up Review Dialog, Dynamic User Profile & Access Control
 */

(function () {
  'use strict';

  var DATA = window.DOMIQ_DATA || {};
  var SENSORS_DATA = DATA.SENSORS || [];
  var ALERTS_DATA = DATA.ALERTS || [];
  var HOUSEHOLD_EXTRA_MEMBERS = DATA.HOUSEHOLD_MEMBERS || [];

  document.addEventListener('DOMContentLoaded', function () {
    var dashShell = document.getElementById('dashShell');
    var leftSidebar = document.getElementById('leftSidebar');
    var mainColumn = document.querySelector('.dash-main-column');
    var sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    var sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    var sidebarBackdrop = document.getElementById('sidebarBackdrop');

    var navHomeBtn = document.getElementById('navHomeBtn');
    var navShopBtn = document.getElementById('navShopBtn');
    var navSettingsBtn = document.getElementById('navSettingsBtn');
    var homeSubnavPanel = document.getElementById('homeSubnavPanel');
    var subnavItems = document.querySelectorAll('.subnav-item');
    var views = document.querySelectorAll('.dash-view');

    var userProfileBtn = document.getElementById('userProfileBtn');
    var sidebarProfileBtn = document.getElementById('sidebarProfileBtn');
    var sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');

    var alertDetailDialog = document.getElementById('alertDetailDialog');
    var alertModalCloseX = document.getElementById('alertModalCloseX');
    var alertModalResolveBtn = document.getElementById('alertModalResolveBtn');
    var currentModalAlertId = null;

    var desktopMedia = window.matchMedia('(min-width: 901px)');
    var activePrimary = 'home';
    var activeHomeSection = 'dashboard';
    var subnavOpen = true;
    var showAllSensors = false;
    var selectedSensorId = SENSORS_DATA[0].id;
    var activeAlertFilter = 'all';
    var cartCount = 1;
    var mainDoorLocked = true;
    var patioDoorLocked = true;
    var pendingInvitesCount = 1;
    var isEditingProfile = false;

    if (alertDetailDialog && window.DOMIQ && window.DOMIQ.attachDialogLightDismiss) {
      window.DOMIQ.attachDialogLightDismiss(alertDetailDialog);
    }

    if (alertDetailDialog) {
      alertDetailDialog.addEventListener('close', function () {
        alertDetailDialog.returnValue = '';
        currentModalAlertId = null;
      });
    }

    if (alertModalCloseX && alertDetailDialog) {
      alertModalCloseX.addEventListener('click', function () {
        alertDetailDialog.close();
      });
    }

    function openAlertDetailModal(opts) {
      if (!alertDetailDialog) return;
      currentModalAlertId = opts.alertId || null;

      var badge = document.getElementById('alertModalBadge');
      var sourceEl = document.getElementById('alertModalSource');
      var titleEl = document.getElementById('alertModalTitle');
      var dayEl = document.getElementById('alertModalDay');
      var dateEl = document.getElementById('alertModalDate');
      var timeEl = document.getElementById('alertModalTime');
      var detailEl = document.getElementById('alertModalDetail');
      var actionEl = document.getElementById('alertModalAction');

      var pillCls = opts.tone === 'amber' ? 'status-pill-amber' : opts.tone === 'blue' ? 'status-pill-blue' : 'status-pill-green';
      if (badge) {
        badge.className = 'status-pill ' + pillCls;
        badge.innerHTML = '<span class="pill-dot"></span>' + (opts.badgeText || 'Info');
      }
      if (sourceEl) sourceEl.textContent = opts.source || 'DOMIQ Sensor';
      if (titleEl) titleEl.textContent = opts.title || 'Alert details';
      if (dayEl) dayEl.textContent = opts.day || 'Today';
      if (dateEl) dateEl.textContent = opts.date || 'Dec 6, 2026';
      if (timeEl) timeEl.textContent = opts.time || '—';
      if (detailEl) detailEl.textContent = opts.detail || '';
      if (actionEl) actionEl.textContent = opts.recommendedAction || 'No immediate action required.';

      if (alertModalResolveBtn) {
        alertModalResolveBtn.hidden = !opts.canResolve;
      }

      if (typeof alertDetailDialog.showModal === 'function') {
        alertDetailDialog.showModal();
      } else {
        alertDetailDialog.setAttribute('open', '');
      }
    }

    if (alertModalResolveBtn && alertDetailDialog) {
      alertModalResolveBtn.addEventListener('click', function () {
        if (!currentModalAlertId) return;
        var item = ALERTS_DATA.find(function (a) { return a.id === currentModalAlertId; });
        if (item) {
          item.unread = false;
          item.severity = 'green';
          item.badgeText = 'Resolved';
          renderAlerts();
        }
        alertDetailDialog.close();
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('Alert has been marked as resolved.', 'success', null, 'Alert Resolved');
        }
      });
    }

    /* ----------------------------------------------------------------------
       1. DYNAMIC USER PROFILE SYNC
       ---------------------------------------------------------------------- */
    function getGreetingPrefix() {
      var hr = new Date().getHours();
      if (hr < 12) return 'GOOD MORNING';
      if (hr < 18) return 'GOOD AFTERNOON';
      return 'GOOD EVENING';
    }

    function applyUserProfileToUI() {
      var user = window.DOMIQ && window.DOMIQ.getCurrentUser
        ? window.DOMIQ.getCurrentUser()
        : { fullName: 'User', email: 'user@domiq.io' };

      var fullName = (user.fullName || 'User').trim();
      var firstName = fullName.split(/\s+/)[0] || fullName;
      var initials = window.DOMIQ && window.DOMIQ.getInitials
        ? window.DOMIQ.getInitials(fullName)
        : fullName.slice(0, 2).toUpperCase();

      var dashGreeting = document.getElementById('dashGreeting');
      if (dashGreeting) {
        dashGreeting.textContent = getGreetingPrefix() + ', ' + firstName.toUpperCase();
      }

      document.querySelectorAll('.js-user-fullname').forEach(function (el) {
        el.textContent = fullName;
      });

      var sidebarUserName = document.getElementById('sidebarUserName');
      var sidebarUserEmail = document.getElementById('sidebarUserEmail');
      var profileHeroName = document.getElementById('profileHeroName');
      if (sidebarUserName) sidebarUserName.textContent = fullName;
      if (sidebarUserEmail) sidebarUserEmail.textContent = user.email || 'user@domiq.io';
      if (profileHeroName) profileHeroName.textContent = fullName;

      var topbarInit = document.getElementById('userInitials');
      var sideInit = document.getElementById('sidebarUserInitials');
      var xlInit = document.getElementById('profileInitialsXl');
      if (topbarInit) topbarInit.textContent = initials;
      if (sideInit) sideInit.textContent = initials;
      if (xlInit) xlInit.textContent = initials;

      var hasPhoto = !!(user.avatarDataUrl);
      var imgs = [
        { img: document.getElementById('topbarAvatarImg'), txt: topbarInit },
        { img: document.getElementById('sidebarAvatarImg'), txt: sideInit },
        { img: document.getElementById('profilePhotoImg'), txt: xlInit }
      ];
      imgs.forEach(function (pair) {
        if (!pair.img || !pair.txt) return;
        if (hasPhoto) {
          pair.img.src = user.avatarDataUrl;
          pair.img.hidden = false;
          pair.txt.hidden = true;
        } else {
          pair.img.removeAttribute('src');
          pair.img.hidden = true;
          pair.txt.hidden = false;
        }
      });

      var removePhotoBtn = document.getElementById('removePhotoBtn');
      if (removePhotoBtn) removePhotoBtn.hidden = !hasPhoto;

      var fieldMap = {
        profFullName: fullName,
        profEmail: user.email || '',
        profPhone: user.phone || '',
        profCity: user.city || '',
        profRole: user.role || 'Home owner',
        profEmergency: user.emergencyContact || '',
        profAddress: user.address || '',
        profNotes: user.notes || ''
      };
      Object.keys(fieldMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.value = fieldMap[id];
      });

      renderHouseholdMembers();
    }

    /* ----------------------------------------------------------------------
       2. COLLAPSIBLE SIDEBAR & TOPBAR NAVIGATION
       ---------------------------------------------------------------------- */
    function isDesktop() {
      return desktopMedia.matches;
    }

    function setSidebarState(open) {
      if (!dashShell || !sidebarToggleBtn) return;
      if (isDesktop()) {
        dashShell.classList.remove('is-mobile-sidebar-open');
        dashShell.classList.toggle('is-sidebar-collapsed', !open);
        if (mainColumn) mainColumn.inert = false;
        if (leftSidebar) leftSidebar.inert = !open;
        sidebarToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      } else {
        dashShell.classList.remove('is-sidebar-collapsed');
        dashShell.classList.toggle('is-mobile-sidebar-open', open);
        if (mainColumn) mainColumn.inert = open;
        if (leftSidebar) leftSidebar.inert = !open;
        sidebarToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) sidebarToggleBtn.focus({ preventScroll: true });
      }
    }

    function syncSidebarForViewport() {
      if (isDesktop()) {
        dashShell.classList.remove('is-mobile-sidebar-open');
        if (mainColumn) mainColumn.inert = false;
        var desktopOpen = !dashShell.classList.contains('is-sidebar-collapsed');
        if (leftSidebar) leftSidebar.inert = !desktopOpen;
        if (sidebarToggleBtn) sidebarToggleBtn.setAttribute('aria-expanded', desktopOpen ? 'true' : 'false');
      } else {
        var mobileOpen = dashShell.classList.contains('is-mobile-sidebar-open');
        if (mainColumn) mainColumn.inert = mobileOpen;
        if (leftSidebar) leftSidebar.inert = !mobileOpen;
        if (sidebarToggleBtn) sidebarToggleBtn.setAttribute('aria-expanded', mobileOpen ? 'true' : 'false');
      }
    }

    syncSidebarForViewport();
    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener('change', syncSidebarForViewport);
    }

    if (sidebarToggleBtn) {
      sidebarToggleBtn.addEventListener('click', function () {
        if (isDesktop()) {
          setSidebarState(dashShell.classList.contains('is-sidebar-collapsed'));
        } else {
          setSidebarState(!dashShell.classList.contains('is-mobile-sidebar-open'));
        }
      });
    }

    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener('click', function () {
        setSidebarState(false);
      });
    }

    if (sidebarBackdrop) {
      sidebarBackdrop.addEventListener('click', function () {
        setSidebarState(false);
      });
    }

    function setSubnavOpen(open) {
      subnavOpen = !!open;
      if (!homeSubnavPanel || !navHomeBtn) return;
      homeSubnavPanel.setAttribute('data-open', subnavOpen ? 'true' : 'false');
      homeSubnavPanel.setAttribute('aria-hidden', subnavOpen ? 'false' : 'true');
      homeSubnavPanel.inert = !subnavOpen;
      navHomeBtn.setAttribute('aria-expanded', subnavOpen ? 'true' : 'false');
    }

    function showView(viewId) {
      views.forEach(function (section) {
        section.hidden = section.getAttribute('data-view') !== viewId;
      });
      if (userProfileBtn) {
        userProfileBtn.classList.toggle('is-active-profile', viewId === 'profile');
      }
    }

    function selectHomeSection(sectionName) {
      activePrimary = 'home';
      activeHomeSection = sectionName;

      if (navHomeBtn) navHomeBtn.classList.add('is-active');
      if (navShopBtn) navShopBtn.classList.remove('is-active');
      if (navSettingsBtn) navSettingsBtn.classList.remove('is-active');

      subnavItems.forEach(function (btn) {
        var isMatch = btn.getAttribute('data-section') === sectionName;
        btn.classList.toggle('is-active', isMatch);
        if (isMatch) {
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.removeAttribute('aria-current');
        }
      });

      setSubnavOpen(true);
      showView(sectionName);
    }

    function openProfilePage(fromSettingsNav) {
      activePrimary = fromSettingsNav ? 'settings' : 'profile';
      if (navHomeBtn) navHomeBtn.classList.remove('is-active');
      if (navShopBtn) navShopBtn.classList.remove('is-active');
      if (navSettingsBtn) navSettingsBtn.classList.toggle('is-active', !!fromSettingsNav);
      subnavItems.forEach(function (btn) {
        btn.classList.remove('is-active');
        btn.removeAttribute('aria-current');
      });
      if (fromSettingsNav) setSubnavOpen(false);
      showView('profile');
      if (!isDesktop()) setSidebarState(false);
    }

    if (navHomeBtn) {
      navHomeBtn.addEventListener('click', function () {
        selectHomeSection(activeHomeSection);
        setSubnavOpen(true);
        if (!isDesktop()) setSidebarState(false);
      });
    }

    if (navShopBtn) {
      navShopBtn.addEventListener('click', function () {
        activePrimary = 'shop';
        navShopBtn.classList.add('is-active');
        if (navHomeBtn) navHomeBtn.classList.remove('is-active');
        if (navSettingsBtn) navSettingsBtn.classList.remove('is-active');
        setSubnavOpen(false);
        showView('shop');
        if (!isDesktop()) setSidebarState(false);
      });
    }

    if (navSettingsBtn) {
      navSettingsBtn.addEventListener('click', function () {
        openProfilePage(true);
      });
    }

    subnavItems.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var section = btn.getAttribute('data-section');
        if (section) selectHomeSection(section);
      });
    });

    if (userProfileBtn) {
      userProfileBtn.addEventListener('click', function () {
        openProfilePage(false);
      });
    }
    if (sidebarProfileBtn) {
      sidebarProfileBtn.addEventListener('click', function () {
        openProfilePage(false);
      });
    }

    document.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-jump');
        if (target) {
          selectHomeSection(target);
          setSubnavOpen(true);
        }
      });
    });

    var manageDevicesBtn = document.getElementById('manageDevicesBtn');
    if (manageDevicesBtn) {
      manageDevicesBtn.addEventListener('click', function () {
        selectHomeSection('sensors');
        setSubnavOpen(true);
      });
    }

    /* ----------------------------------------------------------------------
       3. SENSORS OVERVIEW & SMOOTH REAL SVG CHART (5 SENSORS)
       ---------------------------------------------------------------------- */
    function renderInstalledSensors() {
      var grid = document.getElementById('installedSensorsGrid');
      var toggleLabel = document.getElementById('toggleAllSensorsLabel');
      if (!grid) return;

      var list = showAllSensors ? SENSORS_DATA : SENSORS_DATA.slice(0, 4);
      if (toggleLabel) {
        toggleLabel.textContent = showAllSensors ? 'Show top 4' : 'View all 5';
      }

      grid.innerHTML = list.map(function (sensor) {
        var pillClass = sensor.statusTone === 'amber' ? 'status-pill-amber' : 'status-pill-green';
        var iconClass = sensor.statusTone === 'amber' ? 'icon-badge-amber' : 'icon-badge-blue';
        return (
          '<button type="button" class="sensor-row-card" data-sensor-id="' + sensor.id + '">' +
            '<div class="room-item-left">' +
              '<div class="icon-badge ' + iconClass + '">' +
                '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                  '<circle cx="12" cy="12" r="2"></circle>' +
                  '<path d="M16.24 7.76a6 6 0 0 1 0 8.49"></path>' +
                  '<path d="M7.76 16.24a6 6 0 0 1 0-8.49"></path>' +
                  '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' +
                  '<path d="M4.93 19.07a10 10 0 0 1 0-14.14"></path>' +
                '</svg>' +
              '</div>' +
              '<div>' +
                '<div class="room-name">' + sensor.name + '</div>' +
                '<div class="room-state">' + sensor.updatedAt + ' · ' + sensor.currentReading + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="sensor-row-right">' +
              '<span class="status-pill ' + pillClass + '"><span class="pill-dot"></span>' + sensor.status + '</span>' +
              '<span class="sensor-arrow" aria-hidden="true">→</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      grid.querySelectorAll('.sensor-row-card').forEach(function (card) {
        card.addEventListener('click', function () {
          selectedSensorId = card.getAttribute('data-sensor-id');
          renderSensorDetails();
          selectHomeSection('sensor-details');
          setSubnavOpen(true);
        });
      });
    }

    var toggleAllSensorsBtn = document.getElementById('toggleAllSensorsBtn');
    if (toggleAllSensorsBtn) {
      toggleAllSensorsBtn.addEventListener('click', function () {
        showAllSensors = !showAllSensors;
        renderInstalledSensors();
      });
    }

    var manageSensorsBtn = document.getElementById('manageSensorsBtn');
    if (manageSensorsBtn) {
      manageSensorsBtn.addEventListener('click', function () {
        renderSensorDetails();
        selectHomeSection('sensor-details');
        setSubnavOpen(true);
      });
    }

    function renderSensorSelectorBar() {
      var bar = document.getElementById('sensorSelectorBar');
      if (!bar) return;
      bar.innerHTML = SENSORS_DATA.map(function (sensor) {
        var active = sensor.id === selectedSensorId ? ' is-active' : '';
        return (
          '<button type="button" class="sensor-tab-pill' + active + '" role="tab" aria-selected="' +
          (sensor.id === selectedSensorId ? 'true' : 'false') + '" data-pick-sensor="' + sensor.id + '">' +
          sensor.shortName + '</button>'
        );
      }).join('');

      bar.querySelectorAll('[data-pick-sensor]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedSensorId = btn.getAttribute('data-pick-sensor');
          renderSensorDetails();
        });
      });
    }

    function buildSmoothBezierPath(points) {
      if (!points.length) return '';
      if (points.length === 1) return 'M ' + points[0].x.toFixed(1) + ',' + points[0].y.toFixed(1);
      var d = 'M ' + points[0].x.toFixed(1) + ',' + points[0].y.toFixed(1);
      for (var i = 0; i < points.length - 1; i++) {
        var p0 = points[i === 0 ? i : i - 1];
        var p1 = points[i];
        var p2 = points[i + 1];
        var p3 = points[i + 2 < points.length ? i + 2 : i + 1];

        var cp1x = p1.x + (p2.x - p0.x) / 6;
        var cp1y = p1.y + (p2.y - p0.y) / 6;
        var cp2x = p2.x - (p3.x - p1.x) / 6;
        var cp2y = p2.y - (p3.y - p1.y) / 6;

        d += ' C ' + cp1x.toFixed(1) + ',' + cp1y.toFixed(1) + ' ' +
          cp2x.toFixed(1) + ',' + cp2y.toFixed(1) + ' ' +
          p2.x.toFixed(1) + ',' + p2.y.toFixed(1);
      }
      return d;
    }

    function renderSensorChart(sensor) {
      var svg = document.getElementById('sensorChartSvg');
      var tooltip = document.getElementById('sensorChartTooltip');
      var tooltipTime = document.getElementById('tooltipTime');
      var tooltipValue = document.getElementById('tooltipValue');
      if (!svg) return;
      if (tooltip) tooltip.hidden = true;

      var W = 760;
      var H = 250;
      var padL = 52;
      var padR = 24;
      var padT = 24;
      var padB = 34;
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;

      var yMin = sensor.yMin;
      var yMax = sensor.yMax;
      var ySpan = (yMax - yMin) || 1;
      var count = sensor.values.length;

      function xAt(i) {
        return padL + (i / (count - 1)) * plotW;
      }

      function yAt(val) {
        var clamped = Math.max(yMin, Math.min(yMax, val));
        return padT + plotH - ((clamped - yMin) / ySpan) * plotH;
      }

      var coords = sensor.values.map(function (v, i) {
        return { x: xAt(i), y: yAt(v), val: v, label: sensor.labels[i] };
      });

      var smoothLine = buildSmoothBezierPath(coords);
      var areaPath = smoothLine +
        ' L ' + coords[coords.length - 1].x.toFixed(1) + ',' + (padT + plotH) +
        ' L ' + coords[0].x.toFixed(1) + ',' + (padT + plotH) + ' Z';

      var gridSvg = '';
      for (var g = 0; g <= 4; g++) {
        var gv = yMin + (ySpan * g) / 4;
        var gy = yAt(gv);
        var labelNum = Number.isInteger(gv) ? gv : gv.toFixed(1);
        gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--dash-chart-grid)" stroke-width="1" />';
        gridSvg += '<text x="' + (padL - 10) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" fill="var(--text-muted)" font-size="11" font-family="inherit">' + labelNum + '</text>';
      }

      var threshSvg = '';
      if (sensor.thresholdValue >= yMin && sensor.thresholdValue <= yMax) {
        var ty = yAt(sensor.thresholdValue);
        threshSvg =
          '<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="5 5" />' +
          '<text x="' + (W - padR) + '" y="' + (ty - 6).toFixed(1) + '" text-anchor="end" fill="#D97706" font-size="11" font-weight="600" font-family="inherit">Limit (' + sensor.thresholdLabel + ')</text>';
      }

      var xAxisSvg = coords.map(function (p) {
        return '<text x="' + p.x.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" fill="var(--text-muted)" font-size="11.5" font-family="inherit">' + p.label + '</text>';
      }).join('');

      var accent = sensor.statusTone === 'amber' ? '#D97706' : '#1677FF';
      var gradId = 'domiqChartGrad';
      var pointsSvg = coords.map(function (p, idx) {
        return (
          '<g class="chart-point-group" data-pt-idx="' + idx + '">' +
            '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + accent + '" stroke="var(--dash-surface)" stroke-width="2" />' +
            '<circle class="chart-point-hit" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="16" fill="transparent" tabindex="0" role="button" aria-label="' + p.label + ': ' + p.val + ' ' + sensor.unit + '" />' +
          '</g>'
        );
      }).join('');

      svg.innerHTML =
        '<defs>' +
          '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + accent + '" stop-opacity="0.24" />' +
            '<stop offset="100%" stop-color="' + accent + '" stop-opacity="0.01" />' +
          '</linearGradient>' +
        '</defs>' +
        gridSvg +
        threshSvg +
        '<path d="' + areaPath + '" fill="url(#' + gradId + ')" />' +
        '<path d="' + smoothLine + '" fill="none" stroke="' + accent + '" stroke-width="3" stroke-linecap="round" />' +
        xAxisSvg +
        pointsSvg;

      svg.setAttribute('aria-label', sensor.name + ' 24-hour reading history chart in ' + sensor.unit);

      svg.querySelectorAll('.chart-point-group').forEach(function (group) {
        var idx = Number(group.getAttribute('data-pt-idx'));
        var pt = coords[idx];
        function showTip() {
          if (!tooltip || !tooltipTime || !tooltipValue) return;
          tooltipTime.textContent = pt.label;
          tooltipValue.textContent = pt.val + ' ' + sensor.unit;
          tooltip.style.left = ((pt.x / W) * 100) + '%';
          tooltip.style.top = Math.max(0, ((pt.y / H) * 100) - 18) + '%';
          tooltip.hidden = false;
        }
        function hideTip() {
          if (tooltip) tooltip.hidden = true;
        }
        group.addEventListener('mouseenter', showTip);
        group.addEventListener('focusin', showTip);
        group.addEventListener('mouseleave', hideTip);
        group.addEventListener('focusout', hideTip);
      });
    }

    function renderSensorDetails() {
      var sensor = SENSORS_DATA.find(function (s) { return s.id === selectedSensorId; }) || SENSORS_DATA[0];
      renderSensorSelectorBar();

      document.getElementById('detailEyebrow').textContent = 'SENSOR / ' + sensor.room.toUpperCase();
      document.getElementById('detailTitle').textContent = sensor.name;
      document.getElementById('detailStatusValue').textContent = sensor.status;
      document.getElementById('detailStatusMeta').textContent = sensor.statusDetail;
      document.getElementById('detailBatteryValue').textContent = sensor.battery + '%';
      document.getElementById('detailBatteryMeta').textContent = sensor.batteryNote;
      document.getElementById('detailSignalValue').textContent = sensor.signal;
      document.getElementById('detailSignalMeta').textContent = 'Connected to hub (' + sensor.signalDbm + ')';
      document.getElementById('detailChartSubtitle').textContent = sensor.chartSubtitle;
      document.getElementById('detailCurrentReadingPill').textContent = 'Current: ' + sensor.currentReading;
      document.getElementById('detailThresholdPill').textContent = 'Limit: ' + sensor.thresholdLabel;
      document.getElementById('detailDeviceModelLine').textContent = sensor.model;

      var statusCard = document.getElementById('detailStatusCard');
      if (statusCard) {
        statusCard.className = 'kpi-card ' + (sensor.statusTone === 'amber' ? 'kpi-amber' : 'kpi-green');
      }

      var specsGrid = document.getElementById('detailSpecsGrid');
      if (specsGrid) {
        specsGrid.innerHTML =
          '<div class="spec-box"><dt>Location</dt><dd>' + sensor.room + '</dd></div>' +
          '<div class="spec-box"><dt>Power Draw</dt><dd>' + sensor.powerWatts.toFixed(2) + ' W avg</dd></div>' +
          '<div class="spec-box"><dt>Daily Consumption</dt><dd>' + sensor.dailyKwh.toFixed(3) + ' kWh/day</dd></div>' +
          '<div class="spec-box"><dt>Sampling Interval</dt><dd>' + sensor.samplingRate + '</dd></div>' +
          '<div class="spec-box"><dt>Alert Threshold</dt><dd>' + sensor.thresholdLabel + '</dd></div>' +
          '<div class="spec-box"><dt>Last Calibration</dt><dd>' + sensor.lastCalibration + '</dd></div>';
      }

      var warningsList = document.getElementById('detailWarningsList');
      if (warningsList) {
        warningsList.innerHTML = sensor.warnings.map(function (w, idx) {
          var badgeClass = w.severity === 'warning' ? 'icon-badge-amber' : 'icon-badge-blue';
          return (
            '<li class="activity-item">' +
              '<button type="button" class="activity-item-btn js-sensor-warn-btn" data-warn-idx="' + idx + '">' +
                '<div class="icon-badge ' + badgeClass + '">' +
                  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
                    '<line x1="12" y1="9" x2="12" y2="13"></line>' +
                    '<line x1="12" y1="17" x2="12.01" y2="17"></line>' +
                  '</svg>' +
                '</div>' +
                '<div class="activity-body">' +
                  '<div class="activity-title">' + w.title + '</div>' +
                  '<div class="activity-desc">' + w.day + ', ' + w.date + ' · ' + w.time + '</div>' +
                '</div>' +
                '<span class="activity-time">View →</span>' +
              '</button>' +
            '</li>'
          );
        }).join('');

        warningsList.querySelectorAll('.js-sensor-warn-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var w = sensor.warnings[Number(btn.getAttribute('data-warn-idx'))];
            if (!w) return;
            openAlertDetailModal({
              title: w.title,
              source: sensor.name + ' · ' + sensor.room,
              day: w.day,
              date: w.date,
              time: w.time,
              tone: w.severity === 'warning' ? 'amber' : 'blue',
              badgeText: w.severity === 'warning' ? 'Warning' : 'Notice',
              detail: w.message,
              recommendedAction: w.recommendedAction,
              canResolve: false
            });
          });
        });
      }

      renderSensorChart(sensor);
    }

    /* ----------------------------------------------------------------------
       4. ALERTS PAGE (09) + CENTERED REVIEW POP-UP DIALOG
       ---------------------------------------------------------------------- */
    function renderAlerts() {
      var listEl = document.getElementById('alertsFeedList');
      if (!listEl) return;

      var unreadTotal = ALERTS_DATA.filter(function (a) { return a.unread; }).length;
      var resolvedTotal = 12 - unreadTotal;

      var navBadge = document.getElementById('alertsNavBadge');
      if (navBadge) {
        navBadge.textContent = String(unreadTotal);
        navBadge.hidden = unreadTotal === 0;
      }

      var dashAlertsCount = document.getElementById('dashAlertsCount');
      var dashAlertsMeta = document.getElementById('dashAlertsMeta');
      if (dashAlertsCount) dashAlertsCount.textContent = (unreadTotal < 10 ? '0' : '') + unreadTotal;
      if (dashAlertsMeta) dashAlertsMeta.textContent = unreadTotal > 0 ? unreadTotal + ' need attention' : 'All alerts reviewed';

      document.getElementById('alertsUnreadCount').textContent = (unreadTotal < 10 ? '0' : '') + unreadTotal;
      document.getElementById('alertsUnreadMeta').textContent = unreadTotal > 0 ? 'Require review' : 'All caught up';
      document.getElementById('alertsResolvedCount').textContent = String(resolvedTotal);

      var filtered = ALERTS_DATA.filter(function (a) {
        if (activeAlertFilter === 'unread') return a.unread;
        if (activeAlertFilter === 'sensor') return a.category === 'sensor';
        if (activeAlertFilter === 'access') return a.category === 'access';
        return true;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<li class="alert-row-card"><div class="room-state">No alerts match this filter.</div></li>';
        return;
      }

      listEl.innerHTML = filtered.map(function (alert) {
        var iconCls = alert.unread ? 'icon-badge-amber' : 'icon-badge-blue';
        var pillCls = alert.unread ? 'status-pill-amber' : 'status-pill-green';
        var pillText = alert.unread ? 'Needs review' : 'Resolved';
        var btnText = alert.unread ? 'Review' : 'Details';

        return (
          '<li class="alert-row-card" data-alert-id="' + alert.id + '">' +
            '<div class="alert-row-main">' +
              '<div class="room-item-left">' +
                '<div class="icon-badge ' + iconCls + '">' +
                  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    (alert.category === 'access'
                      ? '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>'
                      : '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>'
                    ) +
                  '</svg>' +
                '</div>' +
                '<div>' +
                  '<div class="room-name">' + alert.title + '</div>' +
                  '<div class="room-state">' + alert.day + ', ' + alert.date + ' at ' + alert.time + ' · ' + alert.source + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="room-item-actions">' +
                '<span class="status-pill ' + pillCls + '"><span class="pill-dot"></span>' + pillText + '</span>' +
                '<button type="button" class="btn-outline-sm js-alert-open-modal">' + btnText + '</button>' +
              '</div>' +
            '</div>' +
          '</li>'
        );
      }).join('');

      listEl.querySelectorAll('.alert-row-card').forEach(function (card) {
        var id = card.getAttribute('data-alert-id');
        var btn = card.querySelector('.js-alert-open-modal');
        if (!btn) return;
        btn.addEventListener('click', function () {
          var item = ALERTS_DATA.find(function (a) { return a.id === id; });
          if (!item) return;
          openAlertDetailModal({
            alertId: item.id,
            title: item.title,
            source: item.source,
            day: item.day,
            date: item.date,
            time: item.time,
            tone: item.unread ? 'amber' : 'green',
            badgeText: item.unread ? 'Needs review' : 'Resolved',
            detail: item.detail,
            recommendedAction: item.recommendedAction,
            canResolve: item.unread
          });
        });
      });
    }

    var markAllReadBtn = document.getElementById('markAllReadBtn');
    if (markAllReadBtn) {
      markAllReadBtn.addEventListener('click', function () {
        ALERTS_DATA.forEach(function (a) {
          a.unread = false;
          a.severity = 'green';
          a.badgeText = 'Resolved';
        });
        renderAlerts();
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('All security alerts have been marked as read.', 'success', null, 'Alerts Updated');
        }
      });
    }

    var alertFilterChips = document.getElementById('alertFilterChips');
    if (alertFilterChips) {
      alertFilterChips.querySelectorAll('.filter-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeAlertFilter = chip.getAttribute('data-filter');
          alertFilterChips.querySelectorAll('.filter-chip').forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
          });
          renderAlerts();
        });
      });
    }

    /* ----------------------------------------------------------------------
       5. ACCESS CONTROL (10)
       ---------------------------------------------------------------------- */
    function renderHouseholdMembers() {
      var listEl = document.getElementById('householdMembersList');
      if (!listEl) return;

      var user = window.DOMIQ && window.DOMIQ.getCurrentUser
        ? window.DOMIQ.getCurrentUser()
        : { fullName: 'User', role: 'Home owner' };
      var fullName = (user.fullName || 'User').trim();
      var initials = window.DOMIQ && window.DOMIQ.getInitials
        ? window.DOMIQ.getInitials(fullName)
        : fullName.slice(0, 2).toUpperCase();

      var totalMembers = 1 + HOUSEHOLD_EXTRA_MEMBERS.length;
      var countStr = (totalMembers < 10 ? '0' : '') + totalMembers;
      var accAuth = document.getElementById('accessAuthorizedCount');
      var dashMem = document.getElementById('dashMembersCount');
      var accPend = document.getElementById('accessPendingCount');
      if (accAuth) accAuth.textContent = countStr;
      if (dashMem) dashMem.textContent = countStr;
      if (accPend) accPend.textContent = (pendingInvitesCount < 10 ? '0' : '') + pendingInvitesCount;

      var ownerRow =
        '<li class="room-item">' +
          '<div class="room-item-left">' +
            '<div class="user-avatar-btn avatar-sm avatar-blue"><span>' + initials + '</span></div>' +
            '<div>' +
              '<div class="room-name">' + fullName + '</div>' +
              '<div class="room-state">' + (user.role || 'Home owner') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="room-item-actions">' +
            '<span class="status-pill status-pill-green"><span class="pill-dot"></span>Active</span>' +
            '<button type="button" class="btn-outline-sm js-manage-owner">Manage</button>' +
          '</div>' +
        '</li>';

      var othersHtml = HOUSEHOLD_EXTRA_MEMBERS.map(function (m) {
        var pillCls = m.tone === 'amber' ? 'status-pill-amber' : 'status-pill-green';
        return (
          '<li class="room-item">' +
            '<div class="room-item-left">' +
              '<div class="user-avatar-btn avatar-sm avatar-blue"><span>' + m.initials + '</span></div>' +
              '<div>' +
                '<div class="room-name">' + m.name + '</div>' +
                '<div class="room-state">' + m.role + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="room-item-actions">' +
              '<span class="status-pill ' + pillCls + '"><span class="pill-dot"></span>' + m.status + '</span>' +
              '<button type="button" class="btn-outline-sm js-remove-member" data-member-id="' + m.id + '">Manage</button>' +
            '</div>' +
          '</li>'
        );
      }).join('');

      listEl.innerHTML = ownerRow + othersHtml;

      var ownerBtn = listEl.querySelector('.js-manage-owner');
      if (ownerBtn) {
        ownerBtn.addEventListener('click', function () {
          openProfilePage(false);
        });
      }

      listEl.querySelectorAll('.js-remove-member').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-member-id');
          var member = HOUSEHOLD_EXTRA_MEMBERS.find(function (m) { return m.id === id; });
          if (!member) return;
          member.status = member.status === 'Active' ? 'Paused' : 'Active';
          member.tone = member.status === 'Active' ? 'green' : 'amber';
          renderHouseholdMembers();
          if (window.DOMIQ && window.DOMIQ.showToast) {
            window.DOMIQ.showToast(member.name + ' access permission changed to ' + member.status + '.', 'info', null, 'Permission Updated');
          }
        });
      });
    }

    var inviteMemberBtn = document.getElementById('inviteMemberBtn');
    var inviteMemberPanel = document.getElementById('inviteMemberPanel');
    var cancelInviteBtn = document.getElementById('cancelInviteBtn');
    var inviteMemberForm = document.getElementById('inviteMemberForm');

    if (inviteMemberBtn && inviteMemberPanel) {
      inviteMemberBtn.addEventListener('click', function () {
        inviteMemberPanel.hidden = !inviteMemberPanel.hidden;
      });
    }
    if (cancelInviteBtn && inviteMemberPanel) {
      cancelInviteBtn.addEventListener('click', function () {
        inviteMemberPanel.hidden = true;
      });
    }
    if (inviteMemberForm) {
      inviteMemberForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = document.getElementById('inviteName');
        var roleSelect = document.getElementById('inviteRole');
        var nameVal = (nameInput.value || '').trim();
        if (!nameVal) return;

        var initials = window.DOMIQ && window.DOMIQ.getInitials
          ? window.DOMIQ.getInitials(nameVal)
          : nameVal.slice(0, 2).toUpperCase();
        var roleVal = roleSelect.value;
        var isGuest = roleVal.indexOf('Guest') !== -1;

        HOUSEHOLD_EXTRA_MEMBERS.push({
          id: 'mem-' + Date.now(),
          name: nameVal,
          initials: initials,
          role: roleVal,
          status: isGuest ? 'Temporary' : 'Active',
          tone: isGuest ? 'amber' : 'green'
        });
        pendingInvitesCount += 1;
        nameInput.value = '';
        inviteMemberPanel.hidden = true;
        renderHouseholdMembers();

        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('Access invitation sent to ' + nameVal + '.', 'success', null, 'Invite Sent');
        }
      });
    }

    /* ----------------------------------------------------------------------
       6. SMART LOCK CONTROLS
       ---------------------------------------------------------------------- */
    function syncLockUI() {
      var pill = document.getElementById('mainLockStatusPill');
      var btn = document.getElementById('toggleMainLockBtn');
      var kpi = document.getElementById('smartLockKpiStatus');
      var dashState = document.getElementById('dashEntranceState');
      var dashPill = document.getElementById('dashEntrancePill');
      var accSummary = document.getElementById('accessLockSummary');
      var accPill = document.getElementById('accessLockPill');

      var label = mainDoorLocked ? 'Locked' : 'Unlocked';
      var toneClass = mainDoorLocked ? 'status-pill-green' : 'status-pill-amber';

      if (pill) {
        pill.className = 'status-pill ' + toneClass;
        pill.innerHTML = '<span class="pill-dot"></span>' + label;
      }
      if (btn) btn.querySelector('span').textContent = mainDoorLocked ? 'Unlock door' : 'Lock door';
      if (kpi) kpi.textContent = label;
      if (dashState) dashState.textContent = label;
      if (dashPill) {
        dashPill.className = 'status-pill ' + toneClass;
        dashPill.innerHTML = '<span class="pill-dot"></span>' + (mainDoorLocked ? 'Secure' : 'Open');
      }
      if (accSummary) accSummary.textContent = 'Front door is ' + label.toLowerCase() + ' and online.';
      if (accPill) {
        accPill.className = 'status-pill ' + toneClass;
        accPill.innerHTML = '<span class="pill-dot"></span>' + (mainDoorLocked ? 'Secure' : 'Unlocked');
      }
    }

    var toggleMainLockBtn = document.getElementById('toggleMainLockBtn');
    if (toggleMainLockBtn) {
      toggleMainLockBtn.addEventListener('click', function () {
        mainDoorLocked = !mainDoorLocked;
        syncLockUI();
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast(
            mainDoorLocked ? 'Main entrance door is now locked.' : 'Main entrance door has been unlocked.',
            mainDoorLocked ? 'success' : 'info',
            null,
            'Smart Lock Status'
          );
        }
      });
    }

    var togglePatioLockBtn = document.getElementById('togglePatioLockBtn');
    var patioLockStatusPill = document.getElementById('patioLockStatusPill');
    if (togglePatioLockBtn && patioLockStatusPill) {
      togglePatioLockBtn.addEventListener('click', function () {
        patioDoorLocked = !patioDoorLocked;
        patioLockStatusPill.className = 'status-pill ' + (patioDoorLocked ? 'status-pill-green' : 'status-pill-amber');
        patioLockStatusPill.innerHTML = '<span class="pill-dot"></span>' + (patioDoorLocked ? 'Locked' : 'Unlocked');
        togglePatioLockBtn.textContent = patioDoorLocked ? 'Unlock door' : 'Lock door';
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast(
            patioDoorLocked ? 'Back patio door is now locked.' : 'Back patio door has been unlocked.',
            patioDoorLocked ? 'success' : 'info',
            null,
            'Smart Lock Status'
          );
        }
      });
    }

    var generateGuestPinBtn = document.getElementById('generateGuestPinBtn');
    var guestPinDisplay = document.getElementById('guestPinDisplay');
    if (generateGuestPinBtn && guestPinDisplay) {
      generateGuestPinBtn.addEventListener('click', function () {
        var pin = String(Math.floor(100000 + Math.random() * 900000));
        guestPinDisplay.innerHTML = 'Active guest PIN: <strong>' + pin + '</strong> (valid for 24 hours)';
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('Temporary 24-hour guest PIN generated: ' + pin, 'success', null, 'Guest PIN Ready');
        }
      });
    }

    /* ----------------------------------------------------------------------
       7. PROFILE PAGE: EDIT INFO, PHOTO UPLOAD, 5-SENSOR CONSUMPTION & WARNINGS
       ---------------------------------------------------------------------- */
    function setProfileEditMode(editing) {
      isEditingProfile = !!editing;
      var inputs = document.querySelectorAll('.profile-input');
      var saveBar = document.getElementById('profileSaveBar');
      var editBtnLabel = document.getElementById('toggleEditProfileLabel');

      inputs.forEach(function (inp) {
        inp.disabled = !isEditingProfile;
      });
      if (saveBar) saveBar.hidden = !isEditingProfile;
      if (editBtnLabel) editBtnLabel.textContent = isEditingProfile ? 'Editing...' : 'Edit profile';
      if (isEditingProfile && inputs[0]) inputs[0].focus();
    }

    var toggleEditProfileBtn = document.getElementById('toggleEditProfileBtn');
    var cancelEditProfileBtn = document.getElementById('cancelEditProfileBtn');
    var profileInfoForm = document.getElementById('profileInfoForm');

    if (toggleEditProfileBtn) {
      toggleEditProfileBtn.addEventListener('click', function () {
        setProfileEditMode(!isEditingProfile);
        if (!isEditingProfile) applyUserProfileToUI();
      });
    }

    if (cancelEditProfileBtn) {
      cancelEditProfileBtn.addEventListener('click', function () {
        setProfileEditMode(false);
        applyUserProfileToUI();
      });
    }

    if (profileInfoForm) {
      profileInfoForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fullName = document.getElementById('profFullName').value.trim();
        var email = document.getElementById('profEmail').value.trim();
        if (!fullName) {
          window.DOMIQ.showToast('Please enter your full name.', 'error', null, 'Validation Error');
          return;
        }
        if (!window.DOMIQ.isValidEmail(email)) {
          window.DOMIQ.showToast('Please enter a valid email address.', 'error', null, 'Validation Error');
          return;
        }

        window.DOMIQ.updateCurrentUser({
          fullName: fullName,
          email: email,
          phone: document.getElementById('profPhone').value.trim(),
          city: document.getElementById('profCity').value.trim(),
          role: document.getElementById('profRole').value.trim() || 'Home owner',
          emergencyContact: document.getElementById('profEmergency').value.trim(),
          address: document.getElementById('profAddress').value.trim(),
          notes: document.getElementById('profNotes').value.trim()
        });

        setProfileEditMode(false);
        applyUserProfileToUI();
        window.DOMIQ.showToast('Your personal profile information has been saved.', 'success', null, 'Profile Updated');
      });
    }

    var uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
    var removePhotoBtn = document.getElementById('removePhotoBtn');
    var profilePhotoInput = document.getElementById('profilePhotoInput');

    if (uploadPhotoBtn && profilePhotoInput) {
      uploadPhotoBtn.addEventListener('click', function () {
        profilePhotoInput.click();
      });

      profilePhotoInput.addEventListener('change', function () {
        var file = profilePhotoInput.files && profilePhotoInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          window.DOMIQ.updateCurrentUser({ avatarDataUrl: ev.target.result });
          applyUserProfileToUI();
          window.DOMIQ.showToast('Your profile photo has been updated.', 'success', null, 'Photo Updated');
        };
        reader.readAsDataURL(file);
        profilePhotoInput.value = '';
      });
    }

    if (removePhotoBtn) {
      removePhotoBtn.addEventListener('click', function () {
        window.DOMIQ.updateCurrentUser({ avatarDataUrl: '' });
        applyUserProfileToUI();
        window.DOMIQ.showToast('Profile photo has been removed.', 'info', null, 'Photo Removed');
      });
    }

    function renderProfileTelemetry() {
      var tbody = document.getElementById('profileConsumptionBody');
      var totalPill = document.getElementById('totalDailyConsumptionPill');
      var filterSelect = document.getElementById('profileWarningSensorFilter');

      var totalKwh = SENSORS_DATA.reduce(function (sum, s) { return sum + s.dailyKwh; }, 0);
      var maxKwh = Math.max.apply(null, SENSORS_DATA.map(function (s) { return s.dailyKwh; }));
      if (totalPill) {
        totalPill.textContent = 'Total: ' + totalKwh.toFixed(3) + ' kWh/day';
      }

      if (tbody) {
        tbody.innerHTML = SENSORS_DATA.map(function (s) {
          var pillCls = s.statusTone === 'amber' ? 'status-pill-amber' : 'status-pill-green';
          var pct = Math.round((s.dailyKwh / maxKwh) * 100);
          return (
            '<tr>' +
              '<td><strong>' + s.name + '</strong></td>' +
              '<td>' + s.room + '</td>' +
              '<td><span class="status-pill ' + pillCls + '"><span class="pill-dot"></span>' + s.status + '</span></td>' +
              '<td>' + s.powerWatts.toFixed(2) + ' W</td>' +
              '<td>' +
                '<div class="consumption-bar-wrap">' +
                  '<div class="consumption-bar-track"><div class="consumption-bar-fill" style="width:' + pct + '%"></div></div>' +
                  '<span>' + s.dailyKwh.toFixed(3) + ' kWh</span>' +
                '</div>' +
              '</td>' +
              '<td>' + s.battery + '%</td>' +
              '<td><button type="button" class="btn-outline-sm js-profile-inspect" data-sensor-id="' + s.id + '">Chart</button></td>' +
            '</tr>'
          );
        }).join('');

        tbody.querySelectorAll('.js-profile-inspect').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedSensorId = btn.getAttribute('data-sensor-id');
            renderSensorDetails();
            selectHomeSection('sensor-details');
            setSubnavOpen(true);
          });
        });
      }

      if (filterSelect) {
        filterSelect.innerHTML = '<option value="all">All sensors (' + SENSORS_DATA.length + ')</option>' +
          SENSORS_DATA.map(function (s) {
            return '<option value="' + s.id + '">' + s.name + '</option>';
          }).join('');
        filterSelect.addEventListener('change', function () {
          renderProfileWarningsFeed(filterSelect.value);
        });
      }

      renderProfileWarningsFeed('all');
    }

    function renderProfileWarningsFeed(sensorFilter) {
      var feed = document.getElementById('profileWarningsFeed');
      if (!feed) return;

      var combined = [];
      SENSORS_DATA.forEach(function (s) {
        if (sensorFilter !== 'all' && s.id !== sensorFilter) return;
        s.warnings.forEach(function (w) {
          combined.push({
            sensorId: s.id,
            sensorName: s.name,
            room: s.room,
            severity: w.severity,
            title: w.title,
            message: w.message,
            day: w.day,
            date: w.date,
            time: w.time,
            recommendedAction: w.recommendedAction
          });
        });
      });

      feed.innerHTML = combined.map(function (item, idx) {
        var iconCls = item.severity === 'warning' ? 'icon-badge-amber' : 'icon-badge-blue';
        var pillCls = item.severity === 'warning' ? 'status-pill-amber' : 'status-pill-blue';
        var pillLabel = item.severity === 'warning' ? 'Warning' : 'Notice';

        return (
          '<li class="alert-row-card">' +
            '<div class="alert-row-main">' +
              '<div class="room-item-left">' +
                '<div class="icon-badge ' + iconCls + '">' +
                  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
                    '<line x1="12" y1="9" x2="12" y2="13"></line>' +
                    '<line x1="12" y1="17" x2="12.01" y2="17"></line>' +
                  '</svg>' +
                '</div>' +
                '<div>' +
                  '<div class="room-name">' + item.sensorName + ' · ' + item.title + '</div>' +
                  '<div class="room-state">' + item.day + ', ' + item.date + ' at ' + item.time + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="room-item-actions">' +
                '<span class="status-pill ' + pillCls + '">' + pillLabel + '</span>' +
                '<button type="button" class="btn-outline-sm js-prof-warn-review" data-idx="' + idx + '">Details</button>' +
              '</div>' +
            '</div>' +
          '</li>'
        );
      }).join('');

      feed.querySelectorAll('.js-prof-warn-review').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = combined[Number(btn.getAttribute('data-idx'))];
          if (!item) return;
          openAlertDetailModal({
            title: item.title,
            source: item.sensorName + ' · ' + item.room,
            day: item.day,
            date: item.date,
            time: item.time,
            tone: item.severity === 'warning' ? 'amber' : 'blue',
            badgeText: item.severity === 'warning' ? 'Warning' : 'Notice',
            detail: item.message,
            recommendedAction: item.recommendedAction,
            canResolve: false
          });
        });
      });
    }

    /* ----------------------------------------------------------------------
       8. LOG OUT, CART & ESCAPE HANDLING
       ---------------------------------------------------------------------- */
    if (sidebarLogoutBtn) {
      sidebarLogoutBtn.addEventListener('click', function () {
        try {
          localStorage.removeItem('domiq-user');
          sessionStorage.clear();
        } catch (e) {}

        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('You have been logged out securely.', 'info', null, 'Logged Out');
        }
        setTimeout(function () {
          var loginUrl = window.location.pathname.indexOf('/pages/') !== -1
            ? 'auth/login.html'
            : '/pages/auth/login.html';
          window.location.replace(loginUrl);
        }, 650);
      });
    }

    document.querySelectorAll('.shop-add-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cartCount += 1;
        var cartBadge = document.getElementById('cartBadge');
        if (cartBadge) cartBadge.textContent = String(cartCount);
        var productName = btn.getAttribute('data-product') || 'Item';
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast(productName + ' has been added to your cart.', 'success', null, 'Added to Cart');
        }
      });
    });

    var cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
      cartBtn.addEventListener('click', function () {
        activePrimary = 'shop';
        if (navShopBtn) navShopBtn.classList.add('is-active');
        if (navHomeBtn) navHomeBtn.classList.remove('is-active');
        if (navSettingsBtn) navSettingsBtn.classList.remove('is-active');
        setSubnavOpen(false);
        showView('shop');
        if (window.DOMIQ && window.DOMIQ.showToast) {
          window.DOMIQ.showToast('You currently have ' + cartCount + ' item(s) in your shopping cart.', 'info', null, 'Shopping Cart');
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !isDesktop() && dashShell && dashShell.classList.contains('is-mobile-sidebar-open')) {
        setSidebarState(false);
      }
    });

    // Initial render
    applyUserProfileToUI();
    renderInstalledSensors();
    renderSensorDetails();
    renderAlerts();
    renderProfileTelemetry();
    syncLockUI();
  });
})();
