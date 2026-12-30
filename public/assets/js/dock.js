/*
 * Mac-dock style magnification.
 * When the mouse moves near a row of icons / buttons, the one under the pointer grows
 * and its neighbours grow a little less; the row spreads out to make room.
 * Only runs with a real mouse (not on touch screens) and respects "reduce motion".
 *
 * To use it on another row: add an entry to GROUPS below.
 *   items : how to find the elements inside the group
 *   max   : biggest scale (1.5 = 150%)
 *   reach : how far the effect spreads, in multiples of one item's width
 *   only  : true = only the item directly under the pointer grows (no neighbour effect)
 *   spread: true = push neighbours apart (dock look); false = just scale (for joined buttons)
 */
(function () {
	if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	var GROUPS = [
		{ group: '#footer .social-links', items: 'a', max: 1.8, reach: 1.3, spread: true },
		{ group: '.contact-icons', items: 'li', max: 1.8, reach: 1.3, spread: true },
		{ group: '#header nav ul', items: 'li a', max: 1.3, only: true, spread: false },
		// skill icons wrap onto several rows and are drawn by React when a tab opens -> found on the fly
		{ group: 'ul.skill-icons', items: 'li', max: 1.7, reach: 1.15, spread: false }
	];

	var px = -9999, py = -9999, queued = false;
	var active = []; // [{ els }] groups currently magnified

	function clear(els) {
		els.forEach(function (el) { el.style.transform = ''; el.style.zIndex = ''; });
	}
	function resetAll() { active.forEach(function (a) { clear(a.els); }); active = []; }

	function update() {
		queued = false;
		var nowActive = [];

		GROUPS.forEach(function (cfg) {
			var roots = document.querySelectorAll(cfg.group);
			Array.prototype.forEach.call(roots, function (root) {
				var box = root.getBoundingClientRect();
				if (!box.width || !box.height) return; // hidden (e.g. a tab that is not open)
				var pad = cfg.only ? 0 : 70;
				if (!(px > box.left - pad && px < box.right + pad && py > box.top - pad && py < box.bottom + pad)) return;

				var els = Array.prototype.slice.call(root.querySelectorAll(cfg.items));
				els.forEach(function (el) { el.classList.add('dock-item'); });

				var rects = els.map(function (el) {
					// measure without our own transform so the maths stays stable while moving
					var t = el.style.transform; el.style.transform = '';
					var r = el.getBoundingClientRect(); el.style.transform = t;
					return r;
				});
				var scales = rects.map(function (r) {
					if (cfg.only) { // just the item under the pointer
						return (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) ? cfg.max : 1;
					}
					var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
					var d = Math.hypot(px - cx, (py - cy) * (cfg.spread ? 0.6 : 1));
					var sigma = r.width * cfg.reach;
					return 1 + (cfg.max - 1) * Math.exp(-Math.pow(d / sigma, 2));
				});

				// "dock" spreading (single rows only): items grow in place, so push them apart by the
				// extra width, keeping the item closest to the pointer where it is.
				var shifts = scales.map(function () { return 0; });
				if (cfg.spread) {
					var extra = scales.map(function (sc, i) { return (sc - 1) * rects[i].width; });
					var k = 0, best = Infinity;
					rects.forEach(function (r, i) {
						var d = Math.abs(px - (r.left + r.width / 2));
						if (d < best) { best = d; k = i; }
					});
					var before = function (i) { var t = 0; for (var j = 0; j < i; j++) t += extra[j]; return t + extra[i] / 2; };
					var ref = before(k);
					shifts = scales.map(function (_, i) { return i === k ? 0 : before(i) - ref; });
				}

				els.forEach(function (el, i) {
					el.style.transform = 'translateX(' + shifts[i].toFixed(1) + 'px) scale(' + scales[i].toFixed(3) + ')';
					el.style.zIndex = String(Math.round(scales[i] * 100));
				});
				nowActive.push({ els: els });
			});
		});

		// groups the pointer has left: ease them back to normal
		active.forEach(function (a) {
			if (!nowActive.some(function (n) { return n.els[0] === a.els[0]; })) clear(a.els);
		});
		active = nowActive;
	}

	document.addEventListener('pointermove', function (e) {
		if (e.pointerType && e.pointerType !== 'mouse') return;
		px = e.clientX; py = e.clientY;
		if (!queued) { queued = true; requestAnimationFrame(update); }
	}, { passive: true });

	document.addEventListener('pointerleave', function () { px = py = -9999; resetAll(); });
	window.addEventListener('blur', function () { px = py = -9999; resetAll(); });
})();
