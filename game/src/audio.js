// audio.js — tiny synthesized sound effects, no audio files.
// Every sound is an oscillator started on a user gesture, so the game
// never loads anything over the network.
(function () {
  'use strict';

  var ctx = null;

  function ensureContext() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, gain, when) {
    var ac = ensureContext();
    if (!ac) return;
    var t0 = ac.currentTime + (when || 0);
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function sweep(fromFreq, toFreq, dur, type, gain) {
    var ac = ensureContext();
    if (!ac) return;
    var t0 = ac.currentTime;
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(fromFreq, t0);
    osc.frequency.exponentialRampToValueAtTime(toFreq, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.1, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  window.MothlightAudio = {
    unlock: function () { ensureContext(); tone(180, 0.12, 'square', 0.08); tone(120, 0.18, 'square', 0.08, 0.09); },
    pour: function () { ensureContext(); sweep(900, 320, 0.55, 'sine', 0.07); },
    light: function () {
      ensureContext();
      tone(523, 0.16, 'triangle', 0.12);
      tone(659, 0.16, 'triangle', 0.12, 0.12);
      tone(784, 0.34, 'triangle', 0.14, 0.24);
    },
    click: function () { ensureContext(); tone(660, 0.06, 'sine', 0.06); },
    talk: function () { ensureContext(); tone(440, 0.08, 'sine', 0.05); tone(494, 0.08, 'sine', 0.05, 0.08); },
    chest: function () { ensureContext(); sweep(220, 140, 0.25, 'triangle', 0.09); },
    win: function () {
      ensureContext();
      tone(523, 0.2, 'triangle', 0.12);
      tone(659, 0.2, 'triangle', 0.12, 0.16);
      tone(784, 0.2, 'triangle', 0.12, 0.32);
      tone(1047, 0.45, 'triangle', 0.13, 0.48);
    }
  };
})();
