
/* COLOUR MAP add-on: the map screen shows the colour version of your "Fabled" map, with a switch back to the ink map.
   The colour version is a redrawn picture, so its coasts sit a little differently from the ink lines the game was built
   from. Pins are moved onto it with a smooth warp fitted to landmarks both maps share: the two banners, the crest, the
   heart lake, the eastern islands, the ships, the serpents and the big south-west mountain. A game proposal. */
(() => {
  'use strict';
  const kit = window.__fcKit;
  const WARP = window.__MAPC_WARP;
  if (!kit || !WARP || !window.__MAPC) return;
  const { $ } = kit;
  const S = kit.store('aerothaea-slice-one-colourmap-v1', { ink: false });

  // ink map fraction (0..1 across, 0..1 down) -> colour map fraction; thin-plate spline in the ink map's 855x1499 frame
  const N = WARP.c.length, C = WARP.c, W = WARP.w;
  const warp = (fx, fy) => {
    const x = fx * 0.855, y = fy * 1.499;
    let X = W[N][0] + W[N + 1][0] * x + W[N + 2][0] * y, Y = W[N][1] + W[N + 1][1] * x + W[N + 2][1] * y;
    for (let i = 0; i < N; i++) {
      const dx = x - C[i][0], dy = y - C[i][1], r2 = dx * dx + dy * dy;
      if (r2 > 0) { const k = 0.5 * r2 * Math.log(r2); X += W[i][0] * k; Y += W[i][1] * k; }
    }
    return [kit.clamp(X / WARP.cw, 0.004, 0.996), kit.clamp(Y / WARP.ch, 0.004, 0.996)];
  };
  window.__colourMap = { warp, st: S.st };

  const style = document.createElement('style');
  style.textContent = `.mapwrap #mapImgC{display:block;width:100%;height:auto}.mapwrap #mapImgC[hidden]{display:none}
#map header #cmSwitch{margin-left:auto;margin-right:8px}#map header #cmSwitch[hidden]{display:none}
#cmCap{margin-top:2px;opacity:.8}#cmCap[hidden]{display:none}`;
  document.head.appendChild(style);

  const ink = $('#mapImg'), pins = $('#mapPins'), head = $('#map header'), cap = $('#mapCap');
  if (!ink || !pins || !head) return;
  const img = document.createElement('img');
  img.id = 'mapImgC'; img.alt = 'The colour version of your map of this region'; img.hidden = true; img.decoding = 'async';
  img.src = window.__MAPC;
  ink.after(img);
  const btn = document.createElement('button');
  btn.id = 'cmSwitch'; btn.type = 'button';
  head.insertBefore(btn, head.querySelector('[data-close]'));
  const note = document.createElement('p');
  note.className = 'cap'; note.id = 'cmCap'; note.hidden = true;
  note.textContent = 'Colour map: a redrawn version of your ink map, so a few coasts sit a little differently. Pins are placed to match it.';
  if (cap) cap.after(note);

  const region = () => kit.A()?.W?.id === 'region';
  const colour = () => !S.st.ink && region();

  function apply() {
    const on = colour();
    ink.style.display = on ? 'none' : '';
    img.hidden = !on;
    note.hidden = !on;
    btn.hidden = !region();
    btn.textContent = S.st.ink ? 'Colour map' : 'Ink map';
    btn.title = S.st.ink ? 'Show the colour version of your map' : 'Show your ink map';
    for (const el of pins.children) {
      if (el.dataset.cmL === undefined) {
        if (!el.style.left || !el.style.top) continue;
        el.dataset.cmL = el.style.left; el.dataset.cmT = el.style.top;
      }
      if (on) {
        const [x, y] = warp(parseFloat(el.dataset.cmL) / 100, parseFloat(el.dataset.cmT) / 100);
        el.style.left = (x * 100).toFixed(2) + '%'; el.style.top = (y * 100).toFixed(2) + '%';
      } else { el.style.left = el.dataset.cmL; el.style.top = el.dataset.cmT; }
    }
  }

  btn.addEventListener('click', () => {
    S.st.ink = !S.st.ink; S.save(); apply();
    const me = pins.querySelector('.me');
    if (me) setTimeout(() => me.scrollIntoView({ block: 'center', inline: 'center' }), 30);
  });
  new MutationObserver(apply).observe(pins, { childList: true });
  new MutationObserver(apply).observe($('#map'), { attributes: true, attributeFilter: ['hidden'] });
  apply();
})();
