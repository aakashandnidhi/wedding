const pages = [{ key:'cover', name:'Aakash & Nidhi', short:'THE INVITATION', cover:true, color:'#fdf6e9' }, ...events];
let current = 0;
const stage = document.querySelector('#stage');
const progress = document.querySelector('.progress');
const nav = document.querySelector('#event-nav');
pages.forEach((page,index) => {
  const bar = document.createElement('button');
  bar.setAttribute('aria-label', page.cover ? 'Invitation cover' : `${page.name} — ${page.short}`);
  bar.onclick = () => show(index);
  progress.append(bar);
  const item = document.createElement('button');
  item.innerHTML = `${page.cover ? 'The invitation' : page.name}<small>${page.short}</small>`;
  item.onclick = () => show(index);
  nav.append(item);
});
function coverMarkup() {
  return `<article class="card cover" aria-label="Wedding invitation cover for Aakash and Nidhi">
    <div class="cover-eyebrow">WITH LOVE, WE INVITE YOU</div>
    <div class="cover-picture"><img src="assets/cover-aakash-nidhi.png" alt="The original illustrated palace arch, peacock, foliage and wedding couple" draggable="false"><h2 class="cover-names">Aakash <span>&</span> Nidhi</h2></div>
    <div class="cover-caption"><p>Our forever begins with you.</p><div>24 — 30 JANUARY 2027</div></div>
    <button class="open-invitation" id="open-invitation">Open invitation</button>
  </article>`;
}
const photoDetails = {
  train: ["Maharajas'_Express_in_the_Thar_Desert,_Rajasthan.jpg", 'Kshitij08', 'by'],
  return: ['Train_and_crane.jpg', 'Prithvi Singh Rajawat', 'by-sa']
};
const referenceArtwork = {
  engagement: ['https://in.pinterest.com/pin/1090293391082872510/', 'engagement-pinterest-1090293391082872510.jpg', 736, 1308],
  haldi: ['27ePagQrZ', 'pin-haldi.jpg', 1080, 1920],
  sangeet: ['1iCt4ZONL', 'frame-sangeet.webp', 736, 1308],
  wedding: ['5nyCCiWFE', 'pin-wedding.jpg', 675, 1200],
  pooja: ['6rX4kWlHM', 'frame-pooja.webp', 736, 1308],
  reception: ['https://in.pinterest.com/pin/895160863449742341/', 'reception-pinterest-895160863449742341.webp', 736, 1308]
};

document.querySelector('#photo-credits').innerHTML = Object.entries(photoDetails).map(([key, [file, author, license]]) => {
  const name = events.find(event => event.key === key).name;
  return `<li>${name} · <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}">${author}, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/${license}/4.0/">CC ${license.toUpperCase()} 4.0</a></li>`;
}).join('');
document.querySelector('#art-credits').innerHTML = Object.entries(referenceArtwork).map(([key, [pin]]) => {
  const name = events.find(event => event.key === key).name;
  const source = pin.startsWith('https://') ? pin : `https://pin.it/${pin}`;
  return `<li><a href="${source}" target="_blank" rel="noopener noreferrer">${name} artwork on Pinterest</a></li>`;
}).join('');

function mapLink(event, directions = false) {
  const venue = venues[event.venue];
  const url = new URL(directions ? 'https://www.google.com/maps/dir/' : 'https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set(directions ? 'destination' : 'query', venue.query);
  return url.href;
}

function venueMarkup(event, context) {
  return `<a class="venue-name" href="${mapLink(event)}" target="_blank" rel="noopener noreferrer">${context ? `<span class="venue-context">${context}</span>` : ''}${venues[event.venue].name}</a>`;
}

function travelMarkup(event) {
  return `<article class="card paper-card paper-${event.key}" aria-label="${event.name}">
    <img class="paper-flourish" src="assets/flowers-top.png" alt="">
    <img class="paper-landscape" src="assets/frame-${event.key}.webp" alt="">
    <div class="paper-copy">
      <p class="paper-date">${event.date} <span>2027</span></p>
      <span class="paper-rule" aria-hidden="true">✧</span>
      <h2>${event.name}</h2>
      <p class="paper-subtitle">${event.sub}</p>
      <dl class="paper-itinerary">
        <div><dt>Departure</dt><dd>${event.depart}<small>${event.date} 2027</small></dd></div>
        <div><dt>Arrival · next day</dt><dd>${event.arrive}<small>${event.arriveDate} 2027</small></dd></div>
      </dl>
      ${event.key === 'return'
        ? '<p class="return-destination">Back to Mumbai</p>'
        : venueMarkup(event, 'Celebration venue')}
    </div>
  </article>`;
}

function eventMarkup(event) {
  if (event.depart) return travelMarkup(event);
  const [, image, width, height] = referenceArtwork[event.key];
  return `<article class="card reference-card art-${event.key}" aria-label="${event.name}">
    <div class="reference-frame">
      <img class="reference-image" src="assets/${image}" width="${width}" height="${height}" alt="" draggable="false">
      <div class="reference-copy">
        ${['wedding', 'reception'].includes(event.key) ? '<p class="reference-couple">Aakash &amp; Nidhi</p>' : ''}
        <h2>${event.name}</h2>
        ${event.marathiSubtitle
          ? `<p class="marathi-subtitle" lang="mr">${event.marathiSubtitle}</p>`
          : event.sub ? `<p class="reference-subtitle">${event.sub}</p>` : ''}
        <p class="reference-date">${event.date} 2027</p>
        <p class="reference-time">${event.time}</p>
        ${venueMarkup(event)}
        ${event.dress ? `<p class="reference-dress"><span>Dress code</span>${event.dress}</p>` : ''}
        ${event.theme ? `<div class="haldi-theme">
          <p>Theme Colour: <strong>${event.theme}</strong></p>
          <p>Other Colours – Pastel: ${event.pastelColours}</p>
        </div>` : ''}
      </div>
    </div>
  </article>`;
}
function calendarDate(value) {
  const [date, time] = value.split('T');
  const isoDate = `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6)}`;
  return new Date(time
    ? `${isoDate}T${time.slice(0, 2)}:${time.slice(2, 4)}:${time.slice(4)}+05:30`
    : `${isoDate}T00:00:00Z`);
}

function calendarFields(event) {
  const start = calendarDate(event.start);
  const end = event.end
    ? calendarDate(event.end)
    : new Date(start.getTime() + (event.allDay ? 24 : 1) * 60 * 60 * 1000);
  const format = date => {
    const iso = date.toISOString();
    return event.allDay ? iso.slice(0, 10).replaceAll('-', '') : iso.replace(/[-:]/g, '').replace('.000', '');
  };

  const details = [event.depart ? 'Arrival is the next day.' : event.sub].filter(Boolean);
  if (event.key === 'return') details.unshift('Back to Mumbai.');
  if (event.allDay) details.push('Time to be announced.');
  else if (!event.end) details.push('End time to be announced. The one-hour calendar duration is a placeholder.');
  if (event.dress) details.push(event.dress);
  if (event.theme) {
    details.push(`Theme Colour: ${event.theme}. Other Colours – Pastel: ${event.pastelColours}.`);
  }

  return { start, end, dates: `${format(start)}/${format(end)}`,
    title: `Aakash & Nidhi - ${event.name}`, details: details.join(' '), location: venues[event.venue].name };
}

function googleCalendarLink(event, fields = calendarFields(event)) {
  const url = new URL('https://calendar.google.com/calendar/render');
  url.search = new URLSearchParams({
    action: 'TEMPLATE',
    text: fields.title,
    dates: fields.dates,
    ctz: 'Asia/Kolkata',
    details: fields.details,
    location: fields.location
  });
  return url.href;
}

function outlookCalendarLink(event, fields = calendarFields(event)) {
  const format = date => event.allDay ? date.toISOString().slice(0, 10) : date.toISOString();
  const url = new URL('https://outlook.live.com/calendar/0/deeplink/compose');
  url.search = new URLSearchParams({
    path: '/calendar/action/compose', rru: 'addevent',
    subject: fields.title, body: fields.details, location: fields.location,
    startdt: format(fields.start), enddt: format(fields.end),
    allday: String(Boolean(event.allDay))
  });
  return url.href;
}

const calendarPicker = document.querySelector('#calendar-picker');
const saveEvent = document.querySelector('#save-event');
saveEvent.onclick = () => {
  const page = pages[current];
  if (page.cover) return;
  const fields = calendarFields(page);
  document.querySelector('#calendar-event-name').textContent = page.name;
  document.querySelector('#calendar-google').href = googleCalendarLink(page, fields);
  document.querySelector('#calendar-outlook').href = outlookCalendarLink(page, fields);
  document.querySelector('#calendar-ics').href = `calendar/${page.key}.ics`;
  calendarPicker.showModal();
};
calendarPicker.querySelector('.close').onclick = () => calendarPicker.close();
calendarPicker.addEventListener('click', event => {
  if (event.target !== calendarPicker) return;
  const {left, right, top, bottom} = calendarPicker.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) calendarPicker.close();
});

function show(index) {
  current = Math.max(0, Math.min(pages.length - 1,index));
  const page = pages[current];
  stage.innerHTML = page.cover ? coverMarkup() : eventMarkup(page);
  if (page.cover) document.querySelector('#open-invitation').onclick = () => show(1);
  [nav,progress].forEach(container => [...container.children].forEach((button,index) => {
    button.classList.toggle('active',index===current);
    button.setAttribute('aria-current',index===current ? 'step' : 'false');
  }));
  document.querySelector('#counter').textContent = page.cover ? 'The invitation' : `${current} / ${events.length}`;
  document.querySelector('#prev').disabled = current === 0;
  document.querySelector('#prev').textContent = current === 1 ? 'Cover' : 'Previous';
  document.querySelector('#next').textContent = current === pages.length-1 ? 'Back to cover' : page.cover ? 'Explore celebrations' : 'Next event';
  document.querySelector('meta[name="theme-color"]').content = page.color;
  saveEvent.hidden = Boolean(page.cover);
  const directions = document.querySelector('#directions');
  directions.hidden = Boolean(page.cover);
  if (!page.cover) {
    directions.href = mapLink(page, true);
    directions.setAttribute('aria-label', `Directions to ${venues[page.venue].name}`);
  }
}
function next(){show(current === pages.length-1 ? 0 : current+1);}
document.querySelector('#next').onclick = next;
document.querySelector('#prev').onclick = () => show(current-1);
document.querySelector('.brand').onclick = event => {event.preventDefault();show(0);};
document.addEventListener('keydown',event => {
  if(document.querySelector('dialog[open]')) return;
  if(event.key==='ArrowRight'){next();event.preventDefault();}
  if(event.key==='ArrowLeft'){show(current-1);event.preventDefault();}
});
let startX,startY;
stage.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX;startY=event.changedTouches[0].clientY;},{passive:true});
stage.addEventListener('touchend',event=>{
  const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)){if(dx<0)next();else show(current-1);}
},{passive:true});
const dialog=document.querySelector('#info');
document.querySelector('#details').onclick=()=>dialog.showModal();
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
const soundButton = document.querySelector('#sound');
const soundIcon = soundButton.querySelector('[aria-hidden]');
const soundLabel = soundButton.querySelector('.sound-label');
const AudioContextType = window.AudioContext || window.webkitAudioContext;
const mutePreference = 'aakash-nidhi-music-muted';
const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66, 261.63, 392, 440, 523.25, 659.25, 523.25, 392, 329.63];
let musicEnabled = true;
try {
  musicEnabled = localStorage.getItem(mutePreference) !== '1';
} catch {
  // Guests can still mute during the current visit when storage is unavailable.
}

let audio, musicGain, noteTimer;
let step = 0;

function tone() {
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = notes[step++ % notes.length];
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(.045, now + .05);
  gain.gain.exponentialRampToValueAtTime(.001, now + 1.8);
  oscillator.connect(gain);
  gain.connect(musicGain);
  oscillator.start();
  oscillator.stop(now + 2);
}

function syncMusic() {
  const playing = musicEnabled && audio?.state === 'running';
  if (musicGain) musicGain.gain.value = playing ? 1 : 0;
  if (playing && noteTimer === undefined) {
    tone();
    noteTimer = setInterval(tone, 700);
  } else if (!playing && noteTimer !== undefined) {
    clearInterval(noteTimer);
    noteTimer = undefined;
  }

  soundButton.setAttribute('aria-pressed', String(Boolean(playing)));
  soundButton.setAttribute('aria-label', !musicEnabled ? 'Unmute background music' : 'Mute background music');
  soundIcon.textContent = playing ? '♫' : musicEnabled ? '♪' : '🔇';
  soundLabel.textContent = playing ? 'Sound on' : musicEnabled ? 'Sound ready' : 'Sound off';
}

function startMusic() {
  if (!musicEnabled || !AudioContextType) return;
  try {
    if (!audio) {
      audio = new AudioContextType();
      musicGain = audio.createGain();
      musicGain.connect(audio.destination);
      audio.addEventListener('statechange', syncMusic);
    }
    if (audio.state !== 'running') {
      // Call resume in the gesture handler itself even if an earlier autoplay attempt is pending.
      audio.resume().then(syncMusic, syncMusic);
    }
    syncMusic();
  } catch {
    syncMusic();
  }
}

function startMusicOnGesture(event) {
  if (!soundButton.contains(event.target) && audio?.state !== 'running') startMusic();
}

if (AudioContextType) {
  soundButton.onclick = () => {
    musicEnabled = !musicEnabled;
    try {
      localStorage.setItem(mutePreference, musicEnabled ? '0' : '1');
    } catch {
      // The current page still keeps the selected setting.
    }
    syncMusic();
    if (musicEnabled) startMusic();
  };
  for (const gesture of ['pointerup', 'touchend', 'click', 'keydown']) {
    document.addEventListener(gesture, startMusicOnGesture, {capture: true, passive: true});
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && audio && audio.state !== 'running') startMusic();
  });
  syncMusic();
  startMusic();
} else {
  soundButton.disabled = true;
  soundButton.setAttribute('aria-label', 'Background music unavailable');
  soundLabel.textContent = 'Sound unavailable';
}
show(0);

// Start loading the event art while guests are on the cover.
for (const [, artwork] of Object.values(referenceArtwork)) {
  const image = new Image();
  image.src = `assets/${artwork}`;
}
for (const event of events.filter(event => event.depart)) {
  const image = new Image();
  image.src = `assets/frame-${event.key}.webp`;
}
