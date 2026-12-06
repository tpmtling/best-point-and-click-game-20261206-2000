// inventory.js — the inventory strip: two objects, one selected at a time.
// Drawing lives here so the strip is one clear job: what the player carries
// and which of it is in hand.
(function () {
  'use strict';

  var STRIP = { x: 880, y: 648, w: 384, h: 60 };
  var SLOT = 56;

  var ITEMS = [
    { id: 'key', name: 'Brass Key', hint: 'Opens the lamp housing and the sea-chest' },
    { id: 'oil', name: 'Oil Can', hint: 'Feeds the lamp before it can burn' }
  ];

  function slotRect(index) {
    return { x: STRIP.x + 8 + index * (SLOT + 10), y: STRIP.y + 2, w: SLOT, h: SLOT };
  }

  function drawKey(ctx, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#d9a441';
    ctx.fillStyle = '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-s * 0.28, 0, s * 0.26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, 0);
    ctx.lineTo(s * 0.45, 0);
    ctx.moveTo(s * 0.3, 0);
    ctx.lineTo(s * 0.3, s * 0.18);
    ctx.moveTo(s * 0.42, 0);
    ctx.lineTo(s * 0.42, s * 0.18);
    ctx.stroke();
    ctx.restore();
  }

  function drawOilCan(ctx, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#7d8aa0';
    ctx.strokeStyle = '#4c5a72';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, -s * 0.1);
    ctx.lineTo(s * 0.25, -s * 0.1);
    ctx.lineTo(s * 0.25, s * 0.3);
    ctx.lineTo(-s * 0.3, s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.25, -s * 0.05);
    ctx.lineTo(s * 0.45, -s * 0.3);
    ctx.lineTo(s * 0.5, -s * 0.18);
    ctx.lineTo(s * 0.3, s * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-s * 0.3, -s * 0.28, s * 0.55, s * 0.18);
    ctx.restore();
  }

  function drawItemIcon(ctx, item, cx, cy, s) {
    if (item.id === 'key') drawKey(ctx, cx, cy, s);
    else drawOilCan(ctx, cx, cy, s);
  }

  // Draws the strip and returns nothing; selection is kept by the game.
  function drawStrip(ctx, selectedId, hoveredSlot) {
    ctx.save();
    ctx.fillStyle = 'rgba(8, 12, 26, 0.85)';
    ctx.strokeStyle = '#2c3a58';
    ctx.lineWidth = 2;
    roundRect(ctx, STRIP.x, STRIP.y, STRIP.w, STRIP.h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8fa3c8';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Satchel', STRIP.x + 14, STRIP.y + 30);
    ITEMS.forEach(function (item, i) {
      var r = slotRect(i);
      var selected = item.id === selectedId;
      var hovered = hoveredSlot === i;
      ctx.fillStyle = selected ? '#3a2f14' : (hovered ? '#1c2740' : '#121a2e');
      ctx.strokeStyle = selected ? '#d9a441' : '#2c3a58';
      ctx.lineWidth = selected ? 3 : 2;
      roundRect(ctx, r.x, r.y, r.w, r.h, 8);
      ctx.fill();
      ctx.stroke();
      drawItemIcon(ctx, item, r.x + r.w / 2, r.y + r.h / 2 - 4, 26);
      ctx.fillStyle = selected ? '#f2c14e' : '#c8d3e8';
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, r.x + r.w / 2, r.y + r.h - 10);
    });
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function hitSlot(x, y) {
    for (var i = 0; i < ITEMS.length; i++) {
      var r = slotRect(i);
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
    }
    return -1;
  }

  window.MothlightInventory = {
    ITEMS: ITEMS,
    STRIP: STRIP,
    drawStrip: drawStrip,
    drawItemIcon: drawItemIcon,
    hitSlot: hitSlot,
    roundRect: roundRect
  };
})();
