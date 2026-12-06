/**
 * DOMIQ Smart Home - Static Telemetry, Alerts & Household Dataset
 * Used by assets/js/dashboard.js
 */

(function () {
  'use strict';

  var SENSORS = [
    {
      id: 'kitchen-gas',
      name: 'Kitchen gas sensor',
      shortName: 'Kitchen Gas',
      room: 'Kitchen',
      status: 'Normal',
      statusTone: 'green',
      statusDetail: 'No gas detected',
      updatedAt: 'Updated now',
      battery: 92,
      batteryNote: 'Battery healthy',
      signal: 'Strong',
      signalDbm: '-44 dBm',
      model: 'DOMIQ Sense Gas · Model DS-G2 · Firmware 4.2.1',
      powerWatts: 1.4,
      dailyKwh: 0.034,
      samplingRate: 'Every 5 sec',
      lastCalibration: '2 days ago',
      unit: 'ppm',
      currentReading: '14 ppm',
      thresholdValue: 50,
      thresholdLabel: '50 ppm',
      yMin: 0,
      yMax: 60,
      chartSubtitle: 'Gas readings have remained safely below the 50 ppm alert threshold.',
      labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', 'Now'],
      values: [12, 13, 11, 21, 18, 15, 16, 14],
      warnings: [
        {
          id: 'wg-1',
          severity: 'info',
          title: 'Cooking vapor spike normalized',
          message: 'Brief rise to 21 ppm during morning stove use; cleared automatically.',
          day: 'Sunday',
          date: 'Dec 6, 2026',
          time: '09:08 AM',
          recommendedAction: 'No action needed. Range hood ventilation cleared ambient vapor within 4 minutes.'
        },
        {
          id: 'wg-2',
          severity: 'info',
          title: 'Routine calibration passed',
          message: 'Zero-point methane and LPG baseline verified with 0% drift.',
          day: 'Friday',
          date: 'Dec 4, 2026',
          time: '02:15 PM',
          recommendedAction: 'Sensor calibration is valid for the next 90 days.'
        }
      ]
    },
    {
      id: 'living-smoke',
      name: 'Living room smoke sensor',
      shortName: 'Living Smoke',
      room: 'Living room',
      status: 'Normal',
      statusTone: 'green',
      statusDetail: 'Clear air · No particulates',
      updatedAt: 'Updated 2 min ago',
      battery: 95,
      batteryNote: 'Battery healthy',
      signal: 'Strong',
      signalDbm: '-41 dBm',
      model: 'DOMIQ Aero Smoke · Model DS-S4 · Firmware 3.8.0',
      powerWatts: 1.1,
      dailyKwh: 0.026,
      samplingRate: 'Every 10 sec',
      lastCalibration: '5 days ago',
      unit: '%/m',
      currentReading: '0.2 %/m',
      thresholdValue: 2.0,
      thresholdLabel: '2.0 %/m',
      yMin: 0,
      yMax: 2.5,
      chartSubtitle: 'Optical smoke density stayed steady across the last 24 hours.',
      labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', 'Now'],
      values: [0.2, 0.2, 0.3, 0.4, 0.3, 0.5, 0.3, 0.2],
      warnings: [
        {
          id: 'ws-1',
          severity: 'info',
          title: 'Optical chamber clean check',
          message: 'No dust obstruction detected inside photoelectric chamber.',
          day: 'Saturday',
          date: 'Dec 5, 2026',
          time: '02:20 PM',
          recommendedAction: 'Keep quarterly vacuum dusting schedule to preserve optimal sensitivity.'
        }
      ]
    },
    {
      id: 'entrance-motion',
      name: 'Entrance motion sensor',
      shortName: 'Entrance Motion',
      room: 'Main entrance',
      status: 'Active',
      statusTone: 'amber',
      statusDetail: 'Movement detected recently',
      updatedAt: 'Updated 3 min ago',
      battery: 88,
      batteryNote: 'Battery healthy',
      signal: 'Strong',
      signalDbm: '-48 dBm',
      model: 'DOMIQ Pulse PIR · Model DP-M3 · Firmware 2.4.1',
      powerWatts: 0.9,
      dailyKwh: 0.021,
      samplingRate: 'Real-time interrupt',
      lastCalibration: '1 week ago',
      unit: 'events',
      currentReading: '3 events/hr',
      thresholdValue: 6,
      thresholdLabel: '6 events/hr',
      yMin: 0,
      yMax: 8,
      chartSubtitle: 'Infrared motion triggers peaked at 08:42 AM near the front porch.',
      labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', 'Now'],
      values: [0, 0, 1, 5, 2, 1, 4, 3],
      warnings: [
        {
          id: 'wm-1',
          severity: 'warning',
          title: 'Motion detected at entrance',
          message: 'PIR sensor captured sustained approach movement for 14 seconds while security mode was set to Away.',
          day: 'Sunday',
          date: 'Dec 6, 2026',
          time: '08:42 AM',
          recommendedAction: 'Verify expected visitor or delivery at the front door and mark this alert resolved once confirmed.'
        },
        {
          id: 'wm-2',
          severity: 'warning',
          title: 'Repeated porch zone trigger',
          message: 'Five consecutive infrared motion events logged within 30 minutes at the main entrance perimeter.',
          day: 'Sunday',
          date: 'Dec 6, 2026',
          time: '09:05 AM',
          recommendedAction: 'Consider enabling 10-second pet/delivery cooldown if morning foot traffic is expected.'
        }
      ]
    },
    {
      id: 'garage-contact',
      name: 'Garage door contact',
      shortName: 'Garage Contact',
      room: 'Garage',
      status: 'Normal',
      statusTone: 'green',
      statusDetail: 'Closed & magnetic seal locked',
      updatedAt: 'Updated 5 min ago',
      battery: 84,
      batteryNote: 'Battery good',
      signal: 'Good',
      signalDbm: '-58 dBm',
      model: 'DOMIQ Guard Contact · Model DG-C2 · Firmware 2.9.4',
      powerWatts: 0.4,
      dailyKwh: 0.010,
      samplingRate: 'State change + 60s ping',
      lastCalibration: '2 weeks ago',
      unit: 'mG',
      currentReading: '4 mG',
      thresholdValue: 25,
      thresholdLabel: '25 mG',
      yMin: 0,
      yMax: 30,
      chartSubtitle: 'Vibration and reed-switch telemetry confirm the garage bay stayed sealed.',
      labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', 'Now'],
      values: [2, 2, 3, 14, 5, 3, 6, 4],
      warnings: [
        {
          id: 'wgc-1',
          severity: 'info',
          title: 'Morning door cycle recorded',
          message: 'Garage door opened and closed securely within 3 minutes with magnetic contact confirmed.',
          day: 'Sunday',
          date: 'Dec 6, 2026',
          time: '08:58 AM',
          recommendedAction: 'No action needed. Auto-seal confirmation succeeded.'
        }
      ]
    },
    {
      id: 'balcony-window',
      name: 'Balcony window sensor',
      shortName: 'Balcony Window',
      room: 'Balcony',
      status: 'Normal',
      statusTone: 'green',
      statusDetail: 'Glass intact · Window closed',
      updatedAt: 'Updated 6 min ago',
      battery: 79,
      batteryNote: 'Replace within 3 months',
      signal: 'Good',
      signalDbm: '-61 dBm',
      model: 'DOMIQ Glass Guard · Model DW-V2 · Firmware 2.7.5',
      powerWatts: 0.45,
      dailyKwh: 0.011,
      samplingRate: 'Continuous acoustic + tilt',
      lastCalibration: '10 days ago',
      unit: 'dB',
      currentReading: '28 dB',
      thresholdValue: 75,
      thresholdLabel: '75 dB',
      yMin: 15,
      yMax: 85,
      chartSubtitle: 'Acoustic glass-break and tilt vibration levels stayed low.',
      labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', 'Now'],
      values: [22, 20, 25, 34, 38, 33, 30, 28],
      warnings: [
        {
          id: 'wb-1',
          severity: 'warning',
          title: 'Battery below 80% notice',
          message: 'Balcony window sensor battery reached 79%; replacement suggested within ~90 days.',
          day: 'Saturday',
          date: 'Dec 5, 2026',
          time: '08:14 PM',
          recommendedAction: 'Keep a spare CR2032 lithium coin cell ready for replacement.'
        }
      ]
    }
  ];

  var ALERTS = [
    {
      id: 'al-1',
      title: 'Motion detected at entrance',
      source: 'Entrance motion sensor · Main entrance',
      day: 'Sunday',
      date: 'Dec 6, 2026',
      time: '08:42 AM',
      category: 'sensor',
      unread: true,
      severity: 'amber',
      badgeText: 'Needs review',
      detail: 'Front porch PIR sensor detected sustained movement for 14 seconds while security mode was set to Away.',
      recommendedAction: 'Check front entrance camera or confirm expected delivery, then mark this alert as resolved.'
    },
    {
      id: 'al-2',
      title: 'Balcony window sensor battery at 79%',
      source: 'Balcony window sensor · Balcony',
      day: 'Saturday',
      date: 'Dec 5, 2026',
      time: '08:14 PM',
      category: 'sensor',
      unread: true,
      severity: 'amber',
      badgeText: 'Needs review',
      detail: 'CR2032 cell dropped below the 80% early-reminder threshold. Estimated 90 days of battery life remaining.',
      recommendedAction: 'Schedule a CR2032 battery replacement within the next few weeks.'
    },
    {
      id: 'al-3',
      title: 'Door unlocked by access code',
      source: 'Main Entrance Lock · Front door',
      day: 'Saturday',
      date: 'Dec 5, 2026',
      time: '06:16 PM',
      category: 'access',
      unread: false,
      severity: 'green',
      badgeText: 'Resolved',
      detail: 'Main entrance unlocked using Maya Ahmed\'s authorized keypad PIN and auto-relocked after 30 seconds.',
      recommendedAction: 'Verified authorized household entry. No action required.'
    },
    {
      id: 'al-4',
      title: 'Kitchen gas vapor spike normalized',
      source: 'Kitchen gas sensor · Kitchen',
      day: 'Sunday',
      date: 'Dec 6, 2026',
      time: '09:08 AM',
      category: 'sensor',
      unread: false,
      severity: 'green',
      badgeText: 'Resolved',
      detail: 'Brief reading of 21 ppm stayed well under the 50 ppm alarm limit and returned to 14 ppm baseline.',
      recommendedAction: 'Normal cooking ventilation verified. No action required.'
    }
  ];

  var HOUSEHOLD_MEMBERS = [
    { id: 'mem-2', name: 'Maya Ahmed', initials: 'MA', role: 'Administrator', status: 'Active', tone: 'green' },
    { id: 'mem-3', name: 'Jordan Lee', initials: 'JL', role: 'Guest · Expires today', status: 'Temporary', tone: 'amber' },
    { id: 'mem-4', name: 'Omar Tariq', initials: 'OT', role: 'Family member', status: 'Active', tone: 'green' }
  ];

  window.DOMIQ_DATA = {
    SENSORS: SENSORS,
    ALERTS: ALERTS,
    HOUSEHOLD_MEMBERS: HOUSEHOLD_MEMBERS
  };
})();
