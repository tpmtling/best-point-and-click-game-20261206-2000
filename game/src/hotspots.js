// hotspots.js — the three usable spots in the lamp room, and their labels.
// Each hotspot is a circle the player can click; the label is what the
// cursor says when it hovers there.
(function () {
  'use strict';

  var HOTSPOTS = [
    { id: 'lamp', label: 'The Great Lamp', x: 640, y: 300, r: 118 },
    { id: 'chest', label: "Maren's Sea-Chest", x: 218, y: 452, r: 92 },
    { id: 'maren', label: 'Old Maren, the Keeper', x: 1052, y: 372, r: 104 }
  ];

  function hotspotAt(x, y) {
    for (var i = 0; i < HOTSPOTS.length; i++) {
      var h = HOTSPOTS[i];
      var dx = x - h.x;
      var dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    }
    return null;
  }

  function hotspotById(id) {
    for (var i = 0; i < HOTSPOTS.length; i++) {
      if (HOTSPOTS[i].id === id) return HOTSPOTS[i];
    }
    return null;
  }

  // A soft pulsing ring, drawn under the scene's own art, so a hotspot
  // always looks usable without covering what it is.
  function drawGlow(ctx, h, timeMs, lit) {
    var pulse = 0.5 + 0.5 * Math.sin(timeMs / 420);
    ctx.save();
    ctx.strokeStyle = lit ? 'rgba(242, 193, 78, 0.9)' : 'rgba(143, 180, 255, ' + (0.35 + 0.4 * pulse) + ')';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -timeMs / 60;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r + 6 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawHoverLabel(ctx, h) {
    ctx.save();
    ctx.font = 'bold 15px system-ui, sans-serif';
    var w = ctx.measureText(h.label).width + 24;
    var x = Math.max(8, Math.min(1280 - w - 8, h.x - w / 2));
    var y = h.y - h.r - 40;
    ctx.fillStyle = 'rgba(8, 12, 26, 0.92)';
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 1.5;
    window.MothlightInventory.roundRect(ctx, x, y, w, 28, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.label, x + w / 2, y + 15);
    ctx.restore();
  }

  window.MothlightHotspots = {
    HOTSPOTS: HOTSPOTS,
    hotspotAt: hotspotAt,
    hotspotById: hotspotById,
    drawGlow: drawGlow,
    drawHoverLabel: drawHoverLabel
  };
})();
