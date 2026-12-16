const pages = [{ key:'cover', name:'विवाह निमंत्रण', short:'', cover:true, color:'#fdf6e9' }, ...events];
const pageNumber = new Intl.NumberFormat('mr-IN-u-nu-deva');
let current = 0;
const stage = document.querySelector('#stage');
const progress = document.querySelector('.progress');
const nav = document.querySelector('#event-nav');
pages.forEach((page,index) => {
  const bar = document.createElement('button');
  bar.setAttribute('aria-label', page.cover ? 'विवाह निमंत्रणाचे मुखपृष्ठ' : `${page.name} — ${page.short}`);
  bar.onclick = () => show(index);
  progress.append(bar);
  const item = document.createElement('button');
  item.innerHTML = `${page.name}${page.short ? `<small>${page.short}</small>` : ''}`;
  item.onclick = () => show(index);
  nav.append(item);
});
function coverMarkup() {
  return `<article class="card cover" aria-label="आकाश आणि निधी यांच्या विवाह निमंत्रणाचे मुखपृष्ठ">
    <div class="cover-eyebrow">आपणांस सस्नेह निमंत्रण</div>
    <div class="cover-picture"><img src="assets/cover-aakash-nidhi.png" alt="राजवाड्याची कमान, मोर, पर्णवेल आणि वधू-वर यांचे चित्र" draggable="false"><h2 class="cover-names">आकाश <span>आणि</span> निधी</h2></div>
    <div class="cover-caption"><p>तुमच्या उपस्थितीत आमच्या सहजीवनाची सुरुवात.</p><div>२४ ते ३० जानेवारी २०२७</div></div>
    <button class="open-invitation" id="open-invitation">निमंत्रण उघडा</button>
  </article>`;
}
const photoDetails = {
  train: ["Maharajas'_Express_in_the_Thar_Desert,_Rajasthan.jpg", 'क्षितिज०८', 'by'],
  return: ['Train_and_crane.jpg', 'पृथ्वी सिंह राजावत', 'by-sa']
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
  return `<li>${name} · <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}">${author}, विकिमीडिया कॉमन्स</a> · <a href="https://creativecommons.org/licenses/${license}/4.0/">क्रिएटिव्ह कॉमन्स ${license === "by" ? "नामनिर्देश" : "नामनिर्देश व समान परवाना"} ४.०</a></li>`;
}).join('');
document.querySelector('#art-credits').innerHTML = Object.entries(referenceArtwork).map(([key, [pin]]) => {
  const name = events.find(event => event.key === key).name;
  const source = pin.startsWith('https://') ? pin : `https://pin.it/${pin}`;
  return `<li><a href="${source}" target="_blank" rel="noopener noreferrer">पिन्टरेस्टवरील चित्र · ${name}</a></li>`;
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
      <p class="paper-date">${event.date} <span>२०२७</span></p>
      <span class="paper-rule" aria-hidden="true">✧</span>
      <h2>${event.name}</h2>
      <p class="paper-subtitle">${event.sub}</p>
      <dl class="paper-itinerary">
        <div><dt>प्रस्थान</dt><dd>${event.depart}<small>${event.date} २०२७</small></dd></div>
        <div><dt>आगमन · दुसऱ्या दिवशी</dt><dd>${event.arrive}<small>${event.arriveDate} २०२७</small></dd></div>
      </dl>
      ${event.key === 'return'
        ? '<p class="return-destination">पुन्हा मुंबईकडे</p>'
        : venueMarkup(event, 'सोहळ्याचे स्थळ')}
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
        ${['wedding', 'reception'].includes(event.key) ? '<p class="reference-couple">आकाश आणि निधी</p>' : ''}
        <h2>${event.name}</h2>
        ${event.marathiSubtitle
          ? `<p class="marathi-subtitle" lang="mr">${event.marathiSubtitle}</p>`
          : event.sub ? `<p class="reference-subtitle">${event.sub}</p>` : ''}
        <p class="reference-date">${event.date} २०२७</p>
        <p class="reference-time">${event.time}</p>
        ${venueMarkup(event)}
        ${event.dress ? `<p class="reference-dress"><span>पोशाख</span>${event.dress}</p>` : ''}
        ${event.theme ? `<div class="haldi-theme">
          <p>मुख्य रंग – <strong>${event.theme}</strong></p>
          <p>इतर फिकट छटा – ${event.pastelColours}</p>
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

  const details = [event.depart ? 'आगमन दुसऱ्या दिवशी.' : event.sub].filter(Boolean);
  if (event.key === 'return') details.unshift('पुन्हा मुंबईकडे.');
  if (event.allDay) details.push('वेळ नंतर जाहीर केली जाईल.');
  else if (!event.end) details.push('समाप्तीची वेळ नंतर जाहीर केली जाईल. दिनदर्शिकेत तात्पुरती एक तासाची नोंद केली आहे.');
  if (event.dress) details.push(event.dress);
  if (event.theme) {
    details.push(`मुख्य रंग – ${event.theme}. इतर फिकट छटा – ${event.pastelColours}.`);
  }

  return { start, end, dates: `${format(start)}/${format(end)}`,
    title: `आकाश आणि निधी – ${event.name}`, details: details.join(' '), location: venues[event.venue].name };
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
  document.querySelector('#counter').textContent = page.cover ? page.name : `${pageNumber.format(current)} / ${pageNumber.format(events.length)}`;
  document.querySelector('#prev').disabled = current === 0;
  document.querySelector('#prev').textContent = current === 1 ? 'मुखपृष्ठ' : 'मागील';
  document.querySelector('#next').textContent = current === pages.length-1 ? 'पुन्हा मुखपृष्ठावर' : page.cover ? 'सोहळे पाहा' : 'पुढील सोहळा';
  document.querySelector('meta[name="theme-color"]').content = page.color;
  saveEvent.hidden = Boolean(page.cover);
  const directions = document.querySelector('#directions');
  directions.hidden = Boolean(page.cover);
  if (!page.cover) {
    directions.href = mapLink(page, true);
    directions.setAttribute('aria-label', `${venues[page.venue].name} येथे जाण्याचा मार्ग`);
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
const AudioContextType = window.AudioContext || window.webkitAudioContext;
const mutePreference = 'aakash-nidhi-marathi-music-muted';
const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66, 261.63, 392, 440, 523.25, 659.25, 523.25, 392, 329.63];
const noteLength = .7;
let musicEnabled = true;
try {
  musicEnabled = localStorage.getItem(mutePreference) !== '1';
} catch {
  // The sound setting still works for this visit.
}

let audio, musicGain, timer, nextNote;
let step = 0;

function scheduleNotes() {
  if (!musicEnabled || audio.state !== 'running') return;
  const now = audio.currentTime;
  nextNote ??= now;
  const missed = Math.floor((now - nextNote) / noteLength);
  if (missed > 0) {
    step += missed;
    nextNote += missed * noteLength;
  }
  while (nextNote <= now + .15) {
    const start = Math.max(nextNote, now);
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = notes[step++ % notes.length];
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(.045, start + .05);
    gain.gain.exponentialRampToValueAtTime(.001, start + 1.8);
    oscillator.connect(gain);
    gain.connect(musicGain);
    oscillator.start(start);
    oscillator.stop(start + 2);
    nextNote += noteLength;
  }
}

function syncSound() {
  const playing = musicEnabled && audio?.state === 'running';
  soundButton.setAttribute('aria-pressed', String(musicEnabled));
  if (musicGain) musicGain.gain.value = playing ? 1 : 0;
  if (playing && timer === undefined) {
    scheduleNotes();
    timer = setInterval(scheduleNotes, 50);
  } else if (!playing && timer !== undefined) {
    clearInterval(timer);
    timer = undefined;
  }
}

function playMusic() {
  if (!musicEnabled) return;
  try {
    if (!audio) {
      audio = new AudioContextType();
      musicGain = audio.createGain();
      musicGain.connect(audio.destination);
      audio.addEventListener('statechange', syncSound);
    }
    // Resume directly in a user gesture if the browser blocks the initial attempt.
    audio.resume().then(syncSound, syncSound);
    syncSound();
  } catch {
    syncSound();
  }
}

if (AudioContextType) {
  soundButton.onclick = () => {
    musicEnabled = !musicEnabled;
    try {
      localStorage.setItem(mutePreference, musicEnabled ? '0' : '1');
    } catch {
      // The current page still keeps the selected setting.
    }
    if (musicEnabled) {
      playMusic();
    } else {
      syncSound();
      // Suspending freezes the melody's audio clock and all scheduled notes.
      audio?.suspend().then(syncSound, syncSound);
    }
  };
  const unlockMusic = event => {
    if (!soundButton.contains(event.target) && audio?.state !== 'running') playMusic();
  };
  for (const gesture of ['pointerup', 'touchend', 'click', 'keydown']) {
    document.addEventListener(gesture, unlockMusic, {capture: true, passive: true});
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && audio && audio.state !== 'running') playMusic();
  });
  playMusic();
} else {
  soundButton.disabled = true;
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
