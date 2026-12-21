/* Katte shared data: areas, passes, game kits and the event schedule.
   Change dates, prices or areas here and every page (and the voice helper) updates. */
window.KATTE = (() => {
  /* ===== EVENTS SWITCH =====
     false: events are still being planned. No dates, passes or booking are shown anywhere;
            the Events page shows the "being planned" page and asks people what they'd love.
     true:  everything below (EVENTS, PASSES) goes live: calendar, passes, booking, voice booking.
     Update the EVENTS dates and AREAS days first, then change this one word. */
  const EVENTS_LIVE = false;

  const AREAS = {
    koramangala: {
      name: 'Koramangala', photo: 'img/scenes/banyan-games', day: 'Saturdays', dayIdx: 6, time: '10:00 AM to 12:30 PM', col: '#e8891c',
      blurb: 'For the seniors of Koramangala, HSR Layout, BTM and around. Our home neighbourhood, where Rasphera began.',
      serves: ['Koramangala', 'HSR Layout', 'BTM Layout', 'Ejipura', 'Madiwala', 'Adugodi', 'Domlur', 'Indiranagar', 'Jakkasandra', 'Agara'],
      map: [378, 372]
    },
    malleshwaram: {
      name: 'Malleshwaram', photo: 'img/scenes/banyan-katte-street', day: 'Wednesdays', dayIdx: 3, time: '10:00 AM to 12:30 PM', col: '#5c8a43',
      blurb: 'In one of Bengaluru\'s oldest neighbourhoods, where the katte spirit never really left.',
      serves: ['Malleshwaram', 'Rajajinagar', 'Sadashivanagar', 'Seshadripuram', 'Vyalikaval', 'Yeshwanthpur', 'Basaveshwaranagar', 'Mathikere', 'Sanjaynagar', 'RT Nagar'],
      map: [238, 196]
    },
    jpnagar: {
      name: 'JP Nagar', photo: 'img/scenes/music-memories', day: 'Sundays', dayIdx: 0, time: '10:00 AM to 12:30 PM', col: '#8a3d5c',
      blurb: 'For JP Nagar, Jayanagar, Banashankari and the leafy south of the city.',
      serves: ['JP Nagar', 'Jayanagar', 'Banashankari', 'Basavanagudi', 'Bannerghatta Road', 'Uttarahalli', 'Kumaraswamy Layout', 'Puttenahalli', 'Bilekahalli', 'Padmanabhanagar'],
      map: [262, 452]
    }
  };
  const PASSES = {
    single: { name: 'Single Katte pass', price: 500, note: 'One weekly Katte in your area', for: 'weekly' },
    big: { name: 'Big Katte day pass', price: 1200, note: 'One full-day Katte', for: 'big' },
    month: { name: 'Monthly membership', price: 2500, note: 'Every weekly Katte in your area, plus both Big Katte days that month', for: 'any' },
    gift: { name: 'Gift a month', price: 2500, note: 'A month\'s membership for your parent, with a welcome card', for: 'any' }
  };
  // themes rotate; each week is different
  const THEMES = [
    ['Music and memories', 'Old songs, a little antakshari, and stories behind the songs.'],
    ['New game morning', 'A brand-new handcrafted game joins the table this week.'],
    ['Make something', 'A hands-on making session. Take home what you make.'],
    ['Stories of old Bengaluru', 'Bring a memory, a photo or just yourself.'],
    ['Guest morning', 'A special guest joins us. Details shared with members.'],
    ['Teach us something', 'One of our members teaches a skill they love.']
  ];
  const EVENTS = [];
  const D = (y, m, d) => new Date(y, m, d);
  let n = 0;
  Object.entries(AREAS).forEach(([id, a], ai) => {
    for (let d = 1; d <= 31; d++) {
      const dt = D(2027, 0, d);
      if (dt.getDay() !== a.dayIdx || d < 6) continue;
      if (d === 16 || d === 30) continue; // Big days replace Saturday weeklies
      const th = THEMES[(n + ai * 2) % THEMES.length]; n++;
      EVENTS.push({ id: id + '-' + d, area: id, type: 'weekly', date: dt, time: a.time, title: th[0], line: th[1], cap: 20 });
    }
  });
  EVENTS.push({ id: 'big-16', area: 'all', type: 'big', date: D(2027, 0, 16), time: '10:00 AM to 4:00 PM', title: 'Sankranti Big Katte', line: 'Our first full day together, for everyone from every neighbourhood. Festive, colourful and long.', cap: 60 });
  EVENTS.push({ id: 'big-30', area: 'all', type: 'big', date: D(2027, 0, 30), time: '9:30 AM to 3:30 PM', title: 'Garden Day Out', line: 'A slow, easy day outdoors with members from every Katte.', cap: 60 });
  EVENTS.sort((a, b) => a.date - b.date);
  // seats: capacity per Katte (update e.left from bookings when online booking goes live)
  EVENTS.forEach(e => { e.left = e.cap });
  const KITS = {
    memory: { name: 'Memory Flip', price: 599, art: 'memoryFlip', photo: 'img/kits/memory-flip', pw: 820, ph: 641, alt: 'Memory Flip: round wooden tiles printed with the Rasphera dice, one turned over to show the number 10', line: 'Wooden discs hide numbers underneath. Flip, remember, match.', long: 'A tray of smooth wooden discs, each hiding a number underneath. Turn two at a time and find the pairs. Easy to learn, hard to put down, and lovely with grandchildren.', tags: ['Memory', 'Focus', '2 to 6 players', 'Ages 60+ and family'] },
    tales: { name: 'Token Tales', price: 699, art: 'tokenTales', photo: 'img/kits/token-tales', pw: 820, ph: 531, alt: 'Token Tales: a cotton drawstring bag with wooden story tokens carved with a bear, a tree, a house, a sun, a boat and more', line: 'Carved wooden picture tokens spark stories from your own life.', long: 'Pick a token, start a story, pass it on. Each carved token is a prompt: a person, a home, the sun, a boat, a journey. The best conversations at our Kattes have started with one of these.', tags: ['Storytelling', 'Conversation', '2 to 8 players', 'Family game'] },
    constructopia: { name: 'Constructopia', price: 5999, art: 'constructopia', photo: 'img/kits/constructopia', pw: 629, ph: 820, alt: 'The Constructopia box: 28 natural wooden building pieces stacked into towers and arches', premium: true, line: 'Our premium building set. Stack, balance and build together.', long: '28 natural wooden pieces in different shapes and sizes. Build towers, temples, bridges. Steady hands, careful planning and a lot of laughing when it wobbles.', tags: ['Building', 'Teamwork', 'Premium pack', 'All ages'] }
  };
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const rupee = v => '₹' + v.toLocaleString('en-IN');
  const where = e => e.area === 'all' ? 'Venue for all Kattes, shared with members' : 'Katte ' + AREAS[e.area].name + ' (venue being finalised)';
  /* Video stories from real people. Add one entry per video (newest first); the page hides
     this section until the first one is added. Files live in img/voices/.
     group: 'senior' | 'caregiver' | 'family'   shape: 'tall' (phone held upright) | 'wide'
     { group: 'senior', name: 'Lakshmi aunty', role: 'Senior, 74', where: 'Games afternoon, Koramangala, 2026',
       quote: 'A short line they really said in the video.', video: 'img/voices/lakshmi.mp4',
       poster: 'img/voices/lakshmi.jpg', length: '0:42', shape: 'tall', captions: 'img/voices/lakshmi.vtt', lang: 'kn' } */
  const VOICES = [
    { group: 'senior', name: 'Voices from our sessions', role: 'Seniors, families and visitors', where: 'Rasphera games sessions, Bengaluru',
      video: 'img/voices/feedback-1.mp4', poster: 'img/voices/feedback-1.jpg', length: '1:02', shape: 'tall' }
  ];
  /* the kit's product photo (small for thumbnails), or its drawing if there is no photo */
  const kitPic = (k, small) => k.photo
    ? `<img class="kpic" src="${k.photo}${small ? '-sm' : ''}.webp" width="${small ? Math.round(k.pw * 220 / Math.max(k.pw, k.ph)) : k.pw}" height="${small ? Math.round(k.ph * 220 / Math.max(k.pw, k.ph)) : k.ph}" alt="${small ? '' : k.alt}" loading="lazy" decoding="async">`
    : (window.KART && KART[k.art] ? KART[k.art]() : '');
  return { LIVE: EVENTS_LIVE, kitPic, KITS, VOICES, AREAS, PASSES, EVENTS, DOW, MON, MONL, rupee, where, PHONE: '919742462125' };
})();
