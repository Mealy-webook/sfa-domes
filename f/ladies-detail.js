/* Ladies hours for one sport, on the court-details layout (2026-12-03, Ahmed: "the same listing of book court" → both: a
   listing on ladies-hours.html, and each card opens this). court-details.html?sport=…&court=…&ladies=1 runs the court page
   as usual; this script then swaps in what differs: the title, the facts, the ticket price, the weekly ladies hours, the
   book buttons (they go to ladies booking for this sport) and the "You might also like" cards (the other ladies sports). */
(() => {
  const q = new URLSearchParams(location.search);
  if (q.get('ladies') !== '1') return;
  const S = window.SFA_SPORTS, L = window.SFA_LADIES, P = window.SFA_PREFS, t = P.t;
  const SPORTS = window.SFA_LADIES_SPORTS();
  const key = SPORTS.includes(q.get('sport')) ? q.get('sport') : SPORTS[0], sp = S[key];
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const bookUrl = `ladies-hours.html?sport=${encodeURIComponent(key)}&book=1`;
  const SLOT = window.SFA_SCHEDULE.SLOT;
  const range = ([a, b]) => `${P.time(a)} – ${P.time(b)}`;
  document.documentElement.classList.add('ladies-view');

  // every book button goes to ladies booking (capture phase, so the court page's own "jump to the calendar" never runs)
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book], #goBtn, .kl-buy .cta'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); location.href = bookUrl;
  }, true);

  function paint(){
    document.title = `${t(sp.name)} · ${t('Ladies hours')} · SFA Domes`;
    const ico = $('eyebrow').querySelector('.ico');
    $('eyebrow').innerHTML = (ico ? ico.outerHTML : '') + `${t('Ladies hours')} · ${t('SFA Domes Dammam')}`;
    $('courtName').textContent = t(sp.name);
    $('heroSub').textContent = `${t('Courts 1 and 3')} · ${t('Women and girls only')}`;
    $('klSportLink').textContent = t('Ladies hours'); $('klSportLink').href = 'ladies-hours.html';
    $('klCrumb').textContent = t(sp.name);
    // facts: today's ladies hours (the popup lists the week), then sessions and tickets
    const day = new Date().getDay(), w = L.hours[day] || [];
    const hb = $('klHours'); if (hb){ const spans = hb.querySelectorAll('span'); if (spans[0]) spans[0].textContent = t('Today'); }
    $('klHoursTime').textContent = w.length ? w.map(range).join(', ') : t('No ladies hours');
    const facts = document.querySelectorAll('.kl-facts > li');
    if (facts[1]){ const b = facts[1].querySelector('b'), s = facts[1].querySelector('small'); if (b) b.textContent = t('1.5-hour sessions'); if (s) s.textContent = t('One ticket per person. Bring your friends.'); }
    $('hoursPopTitle').textContent = t('Ladies hours');
    const DAYS = [0, 1, 2, 3, 4, 5, 6].map(i => new Date(2026, 0, 4 + i).toLocaleDateString(P.locale, { weekday: 'long' }));
    $('hoursPopList').innerHTML = DAYS.map((d, i) => { const ws = L.hours[i] || [], cls = i === day ? ' class="today"' : '';
      return `<dt${cls}>${d}</dt><dd${cls} dir="ltr">${ws.length ? ws.map(range).join(', ') : t('No ladies hours')}</dd>`; }).join('');
    // price per ticket, and the button says what it does
    $('heroPrice').innerHTML = `${P.money(L.ticket)} <small>${t('/ ticket')}</small>`;
    document.querySelectorAll('[data-book]').forEach(b => { const s = b.querySelector('span'); if (s) s.textContent = t('Book tickets'); });
    const go = $('goBtn'); if (go){ go.disabled = false; go.innerHTML = `<span>${t('Book tickets')}</span>`; }
    // no offers on ladies tickets
    ['offersSide', 'offers'].forEach(id => { const el = $(id); if (el){ el.innerHTML = ''; el.hidden = true; } });
    $('aboutLead').textContent = t('Courts 1 and 3 are kept for women and girls at set times every week. Pick a session and get a ticket for yourself and your friends.');
    if ($('stHours')) $('stHours').textContent = w.length ? w.map(range).join(', ') : t('No ladies hours');
    // You might also like: the other ladies sports
    const card = k => { const s = S[k], c = s.courts[L.courts[0]];
      return `<li><a class="kl-mc" href="court-details.html?sport=${encodeURIComponent(k)}&court=${L.courts[0]}&ladies=1"><span class="kl-mc-img"><img src="${window.SFA_COURT_IMG(k, c)}" alt="" loading="lazy"></span>` +
        `<span class="kl-mc-body"><small>${t('Ladies hours')}</small><b>${esc(t(s.name))}</b><span>${t('Courts 1 and 3')}</span><em>${P.money(L.ticket)} <span>${t('/ ticket')}</span></em></span></a></li>`; };
    if ($('moreRow')) $('moreRow').innerHTML = SPORTS.filter(k => k !== key).map(k => `<li>${window.SFA_BK.ladies(k)}</li>`).join('');
  }
  // after the court page has painted (its own paints run on DOMContentLoaded and on sfa:prefs with a 0ms timeout)
  const later = () => setTimeout(paint, 30);
  addEventListener('DOMContentLoaded', later);
  addEventListener('load', later);
  addEventListener('sfa:prefs', later);
})();
