/* SAMPLE community content for SFA Domes (2026-12-01): news stories, the events calendar and the community sports
   groups. None of this is real yet: the pages show a "Sample content" tag. English here; Arabic lives in
   f/i18n-ar-community.js (keyed by the English text, read through SFA_PREFS.t). Used by news.html, calendar.html and
   groups.html. Images are local venue shots only (f/a_0NN.webp, f/courts, f/sports-photos). */
(() => {
  // ---- news: newest first. body = [['h', subhead] | ['p', paragraph]]
  window.SFA_NEWS_CATS = [
    { key: 'events', label: 'Events' },
    { key: 'programs', label: 'Programs' },
    { key: 'community', label: 'Community' },
    { key: 'announcements', label: 'Announcements' },
  ];
  window.SFA_NEWS = [
    { id: 'riyadh-jeddah-domes', cat: 'announcements', date: '2026-11-30', img: 'f/a_068.webp', focus: '50% 60%',
      title: 'SFA Domes are coming to Riyadh and Jeddah',
      excerpt: 'Two new domes will bring indoor courts for every team sport to Riyadh and Jeddah. Here is what we can share so far.',
      body: [
        ['p', 'Since September 2022, SFA Domes Dammam has given the Eastern Province a year-round indoor home for sport. Now the Saudi Sports for All Federation is taking the same idea to two more cities: Riyadh and Jeddah.'],
        ['h', 'What to expect'],
        ['p', 'Both new domes follow the Dammam layout: air-conditioned courts for football, padel, basketball, volleyball and more, a clubhouse, and separate washrooms and showers for men and women. Ladies hours, training programs and open games will run from the first day.'],
        ['p', 'Opening dates and court numbers will be confirmed closer to launch. Until then, both cities show as coming soon on this site.'],
        ['h', 'Be first to know'],
        ['p', 'Choose Riyadh or Jeddah in the city menu at the top of the page to see its coming-soon page. We will let you know when bookings open.'],
      ] },
    { id: 'kids-winter-term', cat: 'programs', date: '2026-11-26', img: 'f/sports-photos/football.jpg', focus: '50% 30%',
      title: "Kids' programs: winter term registration is open",
      excerpt: 'Football, basketball, futsal and more for ages 6 to 17, with a free first session before you subscribe.',
      body: [
        ['p', "Registration is open for the winter term of our kids' training programs. Coach-led sessions run after school and at weekends for children aged 6 to 17."],
        ['h', "What's on this term"],
        ['p', 'This term covers football, futsal, basketball, volleyball and badminton, with groups by age and level. Girls-only groups run in several sports.'],
        ['p', 'Every child can try one session free before you subscribe, and you can start on any training day.'],
        ['h', 'How to sign up'],
        ['p', 'Choose a program, pick a start day and add your child to your account. Term start dates are on the events calendar.'],
      ] },
    { id: 'ladies-hours-growth', cat: 'community', date: '2026-11-24', img: 'f/sports-photos/volleyball.jpg', focus: '50% 25%',
      title: 'Female participation up 38% at SFA Domes',
      excerpt: "Ladies hours, coach-led programs and women's groups have changed who plays at the dome.",
      body: [
        ['p', 'Female participation at SFA Domes Dammam has grown by 38%. More women and girls are booking courts, joining training programs and coming back every week.'],
        ['h', 'What made the difference'],
        ['p', 'Ladies hours give women the whole court area with female staff on duty, and one ticket covers every sport running in that session. Volleyball, padel and badminton are the most popular.'],
        ['p', "Women-only programs and community groups such as women's volleyball and ladies padel mornings give players a regular slot and a team to play with."],
        ['h', 'Try a session'],
        ['p', 'New to ladies hours? Pick any session, bring your sports shoes and a water bottle, and our team will show you around.'],
      ] },
    { id: 'autumn-padel-open', cat: 'events', date: '2026-11-18', img: 'f/courts/padel.jpg', focus: '50% 60%',
      title: 'Autumn Padel Open: 32 pairs, one champion',
      excerpt: 'Three days of padel on Courts 2A and 2B ended with a final that went to a deciding set.',
      body: [
        ['p', "Thirty-two pairs from across the Eastern Province played the Autumn Padel Open at SFA Domes Dammam, the dome's biggest padel event so far."],
        ['h', 'The final'],
        ['p', 'The final went the full distance. After splitting the first two sets, the winners took the deciding set 7–5 in front of a full clubhouse terrace.'],
        ['p', "Alongside the main draw, a beginners' bracket gave 24 first-time players their first taste of match play."],
        ['h', "What's next"],
        ['p', 'The next padel tournament is on the events calendar. Registration opens two weeks before each event.'],
      ] },
    { id: 'corporate-league', cat: 'events', date: '2026-11-10', img: 'f/courts/football.jpg', focus: '50% 50%',
      title: 'The SFA Domes corporate league kicks off',
      excerpt: 'Twelve company teams will play a season of 5-a-side football, with matchdays every other week.',
      body: [
        ['p', 'Twelve teams from companies across Dammam, Khobar and Dhahran have signed up for the first SFA Domes corporate league.'],
        ['h', 'How it works'],
        ['p', 'Teams play 5-a-side football on Thursday evenings, every other week, through to a finals night in the spring. Every team gets a kit, a referee for each match and a place in the league table.'],
        ['p', 'The league is part of our corporate offer, alongside team days, private events and company memberships.'],
        ['h', 'Enter your company'],
        ['p', 'A few places are left for the second half of the season. Contact our events team to enter a team.'],
      ] },
    { id: 'school-visits', cat: 'programs', date: '2026-10-28', img: 'f/courts/basketball.jpg', focus: '50% 50%',
      title: 'School visits: 40 schools and counting',
      excerpt: 'Our school visits programme brings pupils to the dome for a morning of coached sport.',
      body: [
        ['p', 'Since the start of the school year, 40 schools have brought their pupils to SFA Domes Dammam for a morning of coached sport.'],
        ['h', 'A morning at the dome'],
        ['p', "Each visit includes a welcome in the clubhouse, three coached activities on the courts and time for free play. Sessions are planned with the school, and girls' and boys' schools are both welcome."],
        ['p', 'Visits take groups of 20 to 200 pupils, with changing rooms and supervision included.'],
        ['h', 'Book a visit for your school'],
        ['p', 'Teachers can call us on {phone} to plan a date.'],
      ] },
    { id: 'national-day-games', cat: 'events', date: '2026-09-25', img: 'f/a_040.webp', focus: '50% 55%',
      title: 'Saudi National Day games at the dome',
      excerpt: 'Free games, family challenges and a green-and-white futsal cup marked National Day at SFA Domes.',
      body: [
        ['p', 'SFA Domes Dammam marked Saudi National Day with a day of free games for the whole community.'],
        ['h', 'On the courts'],
        ['p', 'Families tried futsal, basketball and padel on open courts, and children took on a sports challenge trail across the dome.'],
        ['p', 'The evening ended with a green-and-white futsal cup, played in front of families on the clubhouse terrace.'],
        ['h', 'See you next year'],
        ['p', 'Follow the events calendar for open days and community events through the year.'],
      ] },
    { id: 'dammam-four-years', cat: 'community', date: '2026-09-18', img: 'f/a_001.webp', focus: '50% 55%',
      title: 'Four years of SFA Domes Dammam',
      excerpt: 'The dome opened its doors in September 2022. Four years on, it has hosted more than 120,000 sports activities.',
      body: [
        ['p', 'SFA Domes Dammam opened in September 2022 with one goal: to give everyone in the Eastern Province a year-round indoor place to play.'],
        ['h', 'Four years in numbers'],
        ['p', 'Since then, the dome has hosted more than 120,000 sports activities on its 28 courts, more than 10 corporate activities and events of up to 1,000 people.'],
        ['p', "Female participation has grown by 38%, thanks to ladies hours, women's programs and community groups."],
        ['h', 'Thank you'],
        ['p', 'To every player, parent, coach and partner who has played with us: thank you. The next chapter starts in Riyadh and Jeddah.'],
      ] },
  ];

  // ---- events calendar. Dates are relative to today (off = days from today) so the calendar never looks stale;
  // ann = a fixed yearly date ('MM-DD'), placed on its next occurrence. start/end in minutes from midnight; allDay skips times.
  window.SFA_EVENT_TYPES = [
    { key: 'tournament', label: 'Tournaments', one: 'Tournament', color: 'var(--color-brand)' },
    { key: 'openday', label: 'Open days', one: 'Open day', color: 'var(--color-programme-cyan)' },
    { key: 'term', label: 'Program terms', one: 'Program term', color: 'var(--color-programme-youth)' },
    { key: 'ladies', label: 'Ladies only', one: 'Ladies only', color: 'var(--color-programme-women)' },
    { key: 'closure', label: 'Holidays and closures', one: 'Holiday or closure', color: 'var(--color-content-secondary)' },
  ];
  const E = [
    { id: 'padel-winter-cup', off: 4, type: 'tournament', start: 960, end: 1320, title: 'Winter Padel Cup',
      text: 'Doubles tournament on Courts 2A and 2B, with a main draw and a beginners’ bracket.', cta: ['Register', 'matches.html?sport=padel'] },
    { id: 'open-day-dec', off: 6, type: 'openday', start: 600, end: 1080, title: 'Community open day',
      text: 'Try any sport for free: open courts, coaches on hand and games for the whole family.', cta: ['Plan your visit', 'about.html'] },
    { id: 'ladies-padel-social', off: 8, type: 'ladies', start: 1140, end: 1260, title: 'Ladies padel social',
      text: 'A relaxed women-only padel evening with rotating partners. Rackets available to borrow.', cta: ['Register', 'ladies-hours.html'] },
    { id: 'winter-term', off: 11, type: 'term', allDay: true, title: "Kids' programs: winter term starts",
      text: 'Coach-led football, futsal, basketball, volleyball and badminton for ages 6 to 17.', cta: ['Register', 'programs.html'] },
    { id: 'corp-md1', off: 13, type: 'tournament', start: 1170, end: 1350, title: 'Corporate league: matchday 1',
      text: 'Twelve company teams, 5-a-side football, every other Thursday evening.', cta: ['Enter a team', 'corporate-events.html'] },
    { id: 'ladies-volley-night', off: 15, type: 'ladies', start: 1170, end: 1290, title: "Women's volleyball night",
      text: 'Mixed-level games on the multipurpose courts, with a coach for newcomers.', cta: ['Register', 'ladies-hours.html'] },
    { id: 'padel-maint', off: 18, type: 'closure', start: 360, end: 600, title: 'Padel courts closed for maintenance',
      text: 'Courts 2A and 2B reopen at 10:00 AM. All other courts are open as usual.' },
    { id: 'family-futsal', off: 20, type: 'openday', start: 960, end: 1140, title: 'Family futsal festival',
      text: 'Short games for parents and children together. Sign up as a family team on the day.', cta: ['Find a game', 'matches.html?sport=futsal'] },
    { id: 'hoops-3x3', off: 25, type: 'tournament', start: 1080, end: 1320, title: 'Year-end 3x3 basketball',
      text: 'Teams of three, games to 21, open to adults of every level.', cta: ['Register', 'matches.html?sport=basketball'] },
    { id: 'corp-md2', off: 27, type: 'tournament', start: 1170, end: 1350, title: 'Corporate league: matchday 2',
      text: 'Twelve company teams, 5-a-side football, every other Thursday evening.', cta: ['Enter a team', 'corporate-events.html'] },
    { id: 'ladies-badminton', off: 32, type: 'ladies', start: 540, end: 660, title: 'Ladies badminton morning',
      text: 'Women-only badminton on three courts. One ladies hours ticket gets you in.', cta: ['Register', 'ladies-hours.html'] },
    { id: 'schools-open', off: 36, type: 'openday', start: 480, end: 720, title: 'Open morning for schools',
      text: 'Teachers can see the courts and clubhouse and plan a school visit with our team.', cta: ['Plan a visit', 'corporate-events.html'] },
    { id: 'camp', off: 41, type: 'term', allDay: true, title: 'Winter break sports camp starts',
      text: 'Five mornings of coached sport for ages 6 to 14 during the school break.', cta: ['Register', 'programs.html'] },
    { id: 'corp-md3', off: 41, type: 'tournament', start: 1170, end: 1350, title: 'Corporate league: matchday 3',
      text: 'Twelve company teams, 5-a-side football, every other Thursday evening.', cta: ['Enter a team', 'corporate-events.html'] },
    { id: 'ladies-padel-cup', off: 50, type: 'ladies', start: 960, end: 1260, title: "Women's padel tournament",
      text: 'A women-only doubles tournament with beginner and intermediate draws.', cta: ['Register', 'ladies-hours.html'] },
    { id: 'walking-fb', off: 55, type: 'openday', start: 1020, end: 1110, title: 'Walking football 40+ taster',
      text: 'No running, no slide tackles: football for players over 40. Meet the community group that plays every week.', cta: ['See groups', 'groups.html'] },
    { id: 'spring-term', off: 62, type: 'term', allDay: true, title: 'Training programs: spring term starts',
      text: 'New terms for kids, teens and women. Try one session free before you subscribe.', cta: ['Register', 'programs.html'] },
    { id: 'founding-day', ann: '02-22', type: 'closure', start: 960, end: 1440, title: 'Founding Day: holiday hours',
      text: 'The dome opens at 4:00 PM, with free family games on the open courts until midnight.', cta: ['Opening hours', 'about.html'] },
    { id: 'dome-maint', off: 76, type: 'closure', allDay: true, title: 'Dome closed for annual maintenance',
      text: 'The whole dome is closed for one day. Bookings for this day are not available.' },
    { id: 'youth-futsal-cup', off: 82, type: 'tournament', start: 900, end: 1140, title: 'Youth futsal cup',
      text: 'Under-12 and under-15 teams from Eastern Province clubs and schools.', cta: ['Register', 'matches.html?sport=futsal'] },
    { id: 'ladies-fitness', off: 88, type: 'ladies', start: 540, end: 720, title: 'Ladies fitness day',
      text: 'Circuit classes, padel taster sessions and a women-only open court morning.', cta: ['Register', 'ladies-hours.html'] },
  ];
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // the events from today on, each with its date key, sorted by day then time
  window.SFA_EVENTS = (now = new Date()) => {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return E.map(e => {
      let d;
      if (e.ann){ const [m, dd] = e.ann.split('-').map(Number); d = new Date(today.getFullYear(), m - 1, dd); if (d < today) d = new Date(today.getFullYear() + 1, m - 1, dd); }
      else d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + e.off);
      return Object.assign({}, e, { day: key(d) });
    }).sort((a, b) => a.day.localeCompare(b.day) || (a.allDay ? -1 : a.start) - (b.allDay ? -1 : b.start));
  };

  // ---- community sports groups. days: 0 = Sunday. who: women | men | mixed | kids | 40 | inclusive
  window.SFA_GROUP_WHO = [
    { key: 'women', label: 'Women' }, { key: 'men', label: 'Men' }, { key: 'mixed', label: 'Mixed' },
    { key: 'kids', label: 'Kids' }, { key: '40', label: '40+' }, { key: 'inclusive', label: 'Inclusive' },
  ];
  // sports the groups play; most reuse SFA_SPORTS (icon and name), running is the groups' own
  window.SFA_GROUP_SPORTS = { running: { name: 'Running', icon: 'directions_run' } };
  window.SFA_GROUPS = [
    { id: 'dome-runners', name: 'Dome Runners Dammam', sport: 'running', who: ['mixed'], days: [1, 3], start: 360, end: 420, level: 'All levels', members: 86,
      about: 'Meets at the clubhouse for a warm-up, then a 5 km loop of the park.' },
    { id: 'eastern-spikes', name: 'Eastern Spikes', sport: 'volleyball', who: ['women'], days: [0, 2], start: 1170, end: 1260, level: 'Intermediate', members: 34,
      about: "Women's volleyball with drills, then games of six." },
    { id: 'padel-social', name: 'Padel Social Dammam', sport: 'padel', who: ['mixed'], days: [4], start: 1200, end: 1320, level: 'Beginner to intermediate', members: 120,
      about: 'Rotating doubles: play four short matches with new partners every week.' },
    { id: 'walking-football', name: 'Walking Football 40+', sport: 'football', who: ['men', '40'], days: [6], start: 1020, end: 1110, level: 'All levels', members: 42,
      about: 'Football at walking pace: no running, no slide tackles.' },
    { id: 'sharqiya-wheels', name: 'Sharqiya Wheels', sport: 'basketball', who: ['inclusive', 'mixed'], days: [1], start: 1140, end: 1230, level: 'All levels', members: 18,
      about: 'Wheelchair basketball. Sports wheelchairs are available to borrow.' },
    { id: 'youth-futsal', name: 'Dammam Youth Futsal', sport: 'futsal', who: ['kids'], days: [5, 6], start: 960, end: 1050, level: 'Beginner', members: 56,
      about: 'Ages 10 to 14. A parent or guardian signs up for the child.' },
    { id: 'shuttle-sisters', name: 'Shuttle Sisters', sport: 'badminton', who: ['women'], days: [3], start: 540, end: 630, level: 'All levels', members: 27,
      about: 'Morning badminton for women, singles and doubles.' },
    { id: 'thursday-hoops', name: 'Thursday Hoops', sport: 'basketball', who: ['men'], days: [4], start: 1260, end: 1350, level: 'Advanced', members: 48,
      about: 'Fast full-court games for experienced players.' },
    { id: 'unified-football', name: 'Unified Football', sport: 'football', who: ['inclusive', 'mixed'], days: [6], start: 600, end: 690, level: 'All levels', members: 30,
      about: 'Players with and without intellectual disabilities on the same team.' },
    { id: 'ladies-padel', name: 'Ladies Padel Mornings', sport: 'padel', who: ['women'], days: [0, 2], start: 570, end: 660, level: 'Beginner', members: 40,
      about: 'Learn padel with other beginners. A coach joins the first session each month.' },
    { id: 'golden-volley', name: 'Golden Volley 40+', sport: 'volleyball', who: ['mixed', '40'], days: [2], start: 1080, end: 1170, level: 'All levels', members: 25,
      about: 'Friendly volleyball for players over 40.' },
    { id: 'little-kickers', name: 'Little Kickers', sport: 'football', who: ['kids'], days: [5], start: 540, end: 600, level: 'Beginner', members: 64,
      about: 'Ages 6 to 9. Fun football games, with parents watching from the side.' },
  ];
})();
