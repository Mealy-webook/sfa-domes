/* One card for everything you can book (2026-12-03, Ahmed: "the bookable things should have the same card with the same IA
   everywhere, follow the court"). Layout = the court card on Sports courts: a square photo with tags, then
     sport · type        (icon + small line)
     Name                (title)
     details             (one line)
     price / unit  note  (row with a divider, note on the right)
   Styles: .bk… in f/ui.css. Needs f/prefs.js and whichever data the builder uses (courts-data, programs-data, games-data).
   SFA_BK.card(o) draws one card from plain fields; SFA_BK.court / ladies / program / game fill those fields the same way on
   every page, so a card never says different things in different places. */
(() => {
  const P = () => window.SFA_PREFS, t = (k, v) => P().t(k, v);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const icon = sp => !sp ? '' : sp.img ? `<span class="mi" style="--m:url(${new URL(sp.img, location.href).href})"></span>` : `<span class="msi">${sp.icon}</span>`;
  const SLOT = () => (window.SFA_SCHEDULE || {}).SLOT || 90;

  // o: { href, img, imgStyle, tags: [html], icon, eyebrow, title, label (aria), meta, price, unit, note, noteOff, cls, i, attrs }
  function card(o){
    return `<article class="bk${o.cls ? ' ' + o.cls : ''}"${o.i != null ? ` style="--i:${o.i}"` : ''}${o.attrs || ''}>
      <div class="bk-ph"><img src="${o.img}" alt="" loading="lazy"${o.imgStyle ? ` style="${o.imgStyle}"` : ''}>${o.tags && o.tags.length ? `<div class="bk-tags">${o.tags.join('')}</div>` : ''}</div>
      <div class="bk-bd"><p class="bk-sp">${o.icon ? `<span aria-hidden="true">${o.icon}</span>` : ''}${o.eyebrow}</p>
        <h3 class="bk-nm"><a class="bk-lnk" href="${o.href}"${o.label ? ` aria-label="${esc(o.label)}"` : ''}${o.linkAttrs || ''}></a>${o.title}</h3>
        ${o.meta ? `<p class="bk-meta">${o.meta}</p>` : ''}
        ${o.price ? `<p class="bk-pr"><b>${o.price}</b>${o.unit ? `<small>${o.unit}</small>` : ''}${o.note ? `<em${o.noteOff ? ' class="off"' : ''}>${o.note}</em>` : ''}</p>` : ''}</div></article>`;
  }
  const tag = (text, cls) => `<span class="bk-tag${cls ? ' ' + cls : ''}">${text}</span>`;

  // a court: Sports courts, search, You might also like
  function court(k, i, o = {}){
    const S = window.SFA_SPORTS, sp = S[k], c = sp.courts[i], L = window.SFA_LADIES;
    const ladies = sp.area === 'mp' && L && L.courts.includes(i);
    const tags = [sp.sample ? tag(t('Sample')) : '', c[3] ? tag(esc(t(c[3]))) : '', ladies ? tag(t('Ladies hours'), 'w') : '',
      window.SFA_OFFER_UI ? window.SFA_OFFER_UI.tag('court', { sport: k, court: i }) : ''].filter(Boolean);
    return card({ href: o.href || `court-details.html?sport=${encodeURIComponent(k)}&court=${i}`, img: window.SFA_COURT_IMG(k, c), imgStyle: o.imgStyle, tags,
      icon: icon(sp), eyebrow: `${esc(t(sp.name))} · ${esc(t(c[1]))}`, title: esc(t(c[0])), label: `${t('View court')}: ${t(c[0])}`,
      meta: [c[2], c[4]].filter(Boolean).map(v => esc(t(v))).join(' · '),
      price: P().money(c[5] * SLOT() / 60), unit: t('/ session'), note: t('90-minute slots'), cls: o.cls, i: o.i, linkAttrs: o.linkAttrs });
  }
  // ladies hours for one sport: the ladies listing, search, the ladies page's You might also like
  function ladies(k, o = {}){
    const S = window.SFA_SPORTS, sp = S[k], L = window.SFA_LADIES, c = sp.courts[L.courts[0]];
    return card({ href: o.href || `court-details.html?sport=${encodeURIComponent(k)}&court=${L.courts[0]}&ladies=1`, img: window.SFA_COURT_IMG(k, c),
      tags: [L.sample ? tag(t('Sample')) : '', tag(t('Ladies hours'), 'w')].filter(Boolean),
      icon: icon(sp), eyebrow: `${esc(t(sp.name))} · ${t('Ladies hours')}`, title: esc(t(sp.name)), label: `${t(sp.name)} · ${t('Ladies hours')}`,
      meta: o.meta || `${t('Courts 1 and 3')} · ${t('Women and girls only')}`,
      price: P().money(L.ticket), unit: t('/ ticket'), note: t('90-minute sessions'), cls: o.cls, i: o.i });
  }
  // a training program: Training programs, home, search, More programs, booking confirmation
  function program(id, o = {}){
    const S = window.SFA_SPORTS, p = window.SFA_PROGRAMS[id], sp = S[p.sport], tx = v => v && typeof v === 'object' ? (v[P().lang] || v.en) : v;
    const img = p.img || window.SFA_COURT_IMG(p.sport, sp.courts[p.court || 0]);
    return card({ href: `program.html?p=${encodeURIComponent(id)}`, img, imgStyle: `object-position:${p.focus || '50% 50%'}`,
      tags: [p.sample ? tag(t('Sample')) : '', p.women ? tag(t('Women only'), 'w') : '', window.SFA_OFFER_UI ? window.SFA_OFFER_UI.tag('program', { program: id }) : ''].filter(Boolean),
      icon: icon(sp), eyebrow: `${esc(t(sp.name))} · ${t('Training program')}`, title: esc(tx(p.name)), label: tx(p.name),
      meta: `${t('Ages {a}', { a: `⁦${p.ages}⁩` })} · ${esc(tx(p.level))}`,
      price: `${P().money(p.month)}`, unit: t('/ month'), note: t('{n} sessions a month', { n: (p.days || []).length * 4 || 12 }), cls: o.cls, i: o.i });
  }
  // an open game: Open games, home, search
  function game(g, o = {}){
    const S = window.SFA_SPORTS, sp = S[g.sport], c = sp.courts[g.court], on = (o.online || {})[g.id] || {};
    const n = g.base + (on.taken || 0), left = g.spots - n, mine = !!on.mine, end = g.start + SLOT();
    const day = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
    const today = window.SFA_TODAY ? window.SFA_TODAY() : '', tm = new Date(day(today || '2000-01-01')); tm.setDate(tm.getDate() + 1);
    const tomorrow = `${tm.getFullYear()}-${String(tm.getMonth() + 1).padStart(2, '0')}-${String(tm.getDate()).padStart(2, '0')}`;
    const when = g.date === today ? t('Today') : g.date === tomorrow ? t('Tomorrow') : P().date(day(g.date), 'short');
    const who = window.SFA_GAME_WHO && window.SFA_GAME_WHO[g.who];
    return card({ href: `game.html?id=${encodeURIComponent(g.id)}`, img: window.SFA_COURT_IMG(g.sport, c),
      tags: [who ? tag(t(who.label), g.who === 'kids' ? 'kids' : '') : '', mine ? tag(t("You're in"), 'in') : left <= 0 ? tag(t('Full'), 'full') : ''].filter(Boolean),
      icon: icon(sp), eyebrow: `${esc(t(sp.name))} · ${t('Open game')}`, title: `<bdi>${P().time(g.start)}</bdi> – <bdi>${P().time(end)}</bdi>`, label: `${t(sp.name)} · ${when} ${P().time(g.start)}`,
      meta: `${when} · ${esc(t(c[0]))} · ${esc(t(g.format))}`,
      price: P().money(g.price), unit: t('/ player'), note: mine ? t("You're in") : left <= 0 ? t('Full') : left === 1 ? t('1 spot left') : t('{n} spots left', { n: left }),
      noteOff: left <= 0 && !mine, cls: (o.cls || '') + (left <= 0 && !mine ? ' bk-full' : ''), i: o.i });
  }
  window.SFA_BK = { card, tag, icon, court, ladies, program, game, grid: html => `<div class="bk-grid">${html}</div>` };
})();
