function thumbUrl(seed, w, h){
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

const CATEGORIES = ["All","Music","Gaming","Cooking","Travel","Coding","Fitness","News","Comedy","Podcasts","Science","DIY"];

const CHANNELS = [
  {name:"North Ridge Trails", subs:"842K subscribers"},
  {name:"Kyoto Kitchen", subs:"1.2M subscribers"},
  {name:"ByteForge Dev", subs:"310K subscribers"},
  {name:"Analog Grooves", subs:"55K subscribers"},
  {name:"Deep Field Science", subs:"2.4M subscribers"},
  {name:"Iron & Oak Fitness", subs:"188K subscribers"},
  {name:"Late Night Lens", subs:"96K subscribers"},
  {name:"The Daily Sprocket", subs:"420K subscribers"},
  {name:"Salt & Stone Bakery", subs:"267K subscribers"},
  {name:"Circuit & Sky", subs:"134K subscribers"},
  {name:"The Slow Road", subs:"78K subscribers"},
  {name:"Bench Press Physics", subs:"501K subscribers"},
].map(c => ({...c, avatar: thumbUrl("avatar-"+c.name, 96, 96)}));

const TITLES = [
  "I Hiked the Entire Ridge Trail in One Day",
  "Perfect Miso Ramen From Scratch — Full Recipe",
  "Building a Terminal Text Editor in Rust",
  "This Synth Patch Changed How I Make Music",
  "What's Actually Inside a Neutron Star?",
  "30-Minute Full Body Workout (No Equipment)",
  "Shooting on 35mm Film for the First Time",
  "Why Every Car Engine Sounds Different",
  "5 CSS Tricks I Wish I Knew Sooner",
  "A Quiet Morning in the Mountains",
  "How Sourdough Starter Actually Works",
  "Debugging a Memory Leak Live",
  "The Physics of Skipping Stones",
  "Van Life: Winter Edition",
  "Making Espresso Without a Machine",
  "Reacting to My First Coding Project",
  "The History of the Synthesizer",
  "Training for a Marathon: Week 1",
  "Street Photography in the Rain",
  "Why This Bridge Design Is Genius",
  "I Tried Cooking Only With Cast Iron for a Week",
  "Refactoring a 10,000-Line Codebase",
  "The Quietest Place on Earth",
  "How Vinyl Records Are Actually Pressed",
  "Solo Camping in Below-Freezing Weather",
  "What Makes a Good Bassline?",
  "I Built a Website in 100 Lines of Code",
  "The Science of Why Bread Rises",
  "Climbing My First 5.12 Route",
  "Restoring a 1970s Turntable",
  "Every Beginner Guitar Mistake I Made",
  "How Airplanes Actually Turn",
  "Cooking Dinner With Only 5 Ingredients",
  "The Algorithm Behind Google Maps",
  "A Week of Cold Plunges — What Changed",
  "Why This Song Structure Just Works",
  "Building My Own Mechanical Keyboard",
  "The Deepest Hole Humans Have Ever Dug",
  "Trail Running Through the Night",
  "How I Edit My Travel Vlogs",
  "Understanding Big-O in 10 Minutes",
  "The Last Family-Run Ramen Shop in Town",
  "Why Old Games Still Feel Better",
  "Sourcing Coffee Direct From the Farm",
  "The Engineering of Suspension Bridges",
  "Learning to Free Dive in a Week",
  "What 100 Days of Practicing Piano Looks Like",
  "Fixing a Vintage Motorcycle Engine",
  "The Weirdest Rule in Chess",
  "Growing Vegetables in a Tiny Apartment",
  "How Noise-Cancelling Headphones Actually Work",
  "I Recreated a Michelin Dish at Home",
  "Setting Up a Home Recording Studio on a Budget",
  "The Physics Behind a Curveball",
  "Restoring an Abandoned Garden",
  "What Makes Ramen Broth Cloudy vs Clear",
  "Writing My First Compiler",
  "A Day in the Life of a Lighthouse Keeper",
  "Why Mountain Weather Changes So Fast",
  "The Most Underrated Camera Lens",
  "Baking Bread at 3AM Because I Couldn't Sleep",
];

function randInt(min, max){ return Math.floor(Math.random()*(max-min+1))+min; }
function randChoice(arr){ return arr[randInt(0, arr.length-1)]; }
function formatViews(n, label){
  label = label || "views";
  if(n >= 1_000_000) return (n/1_000_000).toFixed(n%1_000_000<100000?0:1)+"M "+label;
  if(n >= 1_000) return (n/1_000).toFixed(n%1000<100?0:1)+"K "+label;
  return n+" "+label;
}
function formatDuration(sec){
  const m = Math.floor(sec/60), s = sec%60;
  return `${m}:${s.toString().padStart(2,'0')}`;
}
function timeAgo(days){
  if(days < 1) return "Today";
  if(days === 1) return "1 day ago";
  if(days < 30) return `${days} days ago`;
  if(days < 365) return `${Math.floor(days/30)} months ago`;
  return `${Math.floor(days/365)} years ago`;
}
function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---- Regular videos ----
const VIDEOS = TITLES.map((title, i) => {
  const channel = randChoice(CHANNELS);
  const id = "v" + i;
  return {
    id, title,
    channel: channel.name,
    subs: channel.subs,
    avatar: channel.avatar,
    thumb: thumbUrl(id, 400, 225),
    views: randInt(800, 4_200_000),
    days: randInt(0, 900),
    duration: randInt(95, 1400),
    category: randChoice(CATEGORIES.slice(1)),
    description: `In this video we dive deep into "${title}".\n\nThanks for watching — don't forget to like and subscribe for more content like this every week!`,
    likes: randInt(200, 98000),
  };
});

// ---- Shorts ----
const SHORT_TITLES = [
  "This 15-second trick fixed my code 🤯",
  "Ramen in under a minute",
  "You've been tying your shoes wrong",
  "POV: sunrise on the ridge",
  "One chord, infinite songs",
  "This is why your CSS breaks",
  "Fastest way to peel garlic",
  "Neutron stars in 20 seconds",
  "Rain sounds + film photography",
  "3 reps that actually work",
  "The espresso shot that changed everything",
  "Wait for the end 😳",
  "How bridges don't fall down",
  "Sourdough in one breath",
  "The fold that fixes flat bread",
  "This chess trap wins in 4 moves",
  "Why your headphones sound muddy",
  "One line of code, huge speedup",
  "The coldest I've ever been on camera",
  "Garlic bread, 90 seconds, no oven",
];
const SHORTS = SHORT_TITLES.map((title, i) => {
  const channel = randChoice(CHANNELS);
  const id = "s" + i;
  return {
    id, title,
    channel: channel.name,
    avatar: channel.avatar,
    thumb: thumbUrl(id, 340, 604),
    plays: randInt(5_000, 8_400_000),
    likes: randInt(100, 55000),
  };
});

const COMMENT_AUTHORS = ["@rivermist","@coffeeandcode","@lunaticfringe","@pixelwave","@northbound","@ok_boomerang","@quietstorm42","@dev_null"];
const COMMENT_TEXTS = [
  "This is exactly what I needed to see today, thank you!",
  "The editing on this is so clean, what do you use?",
  "Wait this actually worked for me, appreciate it",
  "Underrated channel, algorithm finally did something right",
  "Can you do a follow up on this?",
  "Watched this three times already lol",
  "Great pacing, didn't feel like 12 minutes at all",
  "Subscribed after this one video",
];
function makeComments(n){
  const list = [];
  for(let i=0;i<n;i++){
    list.push({
      author: randChoice(COMMENT_AUTHORS),
      text: randChoice(COMMENT_TEXTS),
      days: randInt(0, 60),
      avatar: thumbUrl("commenter-"+randInt(0,999), 64, 64),
    });
  }
  return list;
}
const commentState = {};
VIDEOS.forEach(v => commentState[v.id] = makeComments(randInt(3,7)));

// ---- Notifications ----
const NOTIF_TEMPLATES = [
  v => ({ text: `${v.channel} uploaded: ${v.title}`, thumb: v.thumb, videoId: v.id }),
  v => ({ text: `${v.channel} went live`, thumb: v.thumb, videoId: v.id }),
  v => ({ text: `${randChoice(COMMENT_AUTHORS)} replied to your comment on "${v.title}"`, thumb: v.thumb, videoId: v.id }),
  v => ({ text: `${v.channel} posted a community update`, avatar: v.avatar, videoId: v.id }),
];
const NOTIFICATIONS = Array.from({length: 8}, (_, i) => {
  const v = randChoice(VIDEOS);
  const t = randChoice(NOTIF_TEMPLATES)(v);
  return {
    id: "n" + i,
    text: t.text,
    thumb: t.thumb || null,
    avatar: t.avatar || v.avatar,
    videoId: t.videoId,
    days: randInt(0, 6),
    unread: i < 4,
  };
});


const subscribedChannels = new Set(["North Ridge Trails", "ByteForge Dev", "Deep Field Science"]);
const likedVideoIds = new Set();
const likedShortIds = new Set();
let historyEntries = [];      // array of {id, watchedAt}, most recent first
let currentView = "home";
let currentChannel = null;
let activeCategory = "All";
let searchQuery = "";
let currentVideoId = null;
let currentShortIndex = 0;

function pickRandomUnique(arr, n){
  const pool = [...arr];
  const picked = [];
  for(let i = 0; i < n && pool.length; i++){
    picked.push(pool.splice(randInt(0, pool.length - 1), 1)[0]);
  }
  return picked;
}
const DAY_MS = 24 * 60 * 60 * 1000;
const now0 = Date.now();
historyEntries = pickRandomUnique(VIDEOS, 11)
  .map(v => ({ id: v.id, watchedAt: now0 - randInt(0, 9) * DAY_MS - randInt(0, DAY_MS - 1) }))
  .sort((a, b) => b.watchedAt - a.watchedAt);
pickRandomUnique(VIDEOS, 6).forEach(v => likedVideoIds.add(v.id));

/*ELEMENT REFS*/
const els = {
  chips: document.getElementById('chips'),
  videoGrid: document.getElementById('videoGrid'),
  homeView: document.getElementById('homeView'),
  shortsView: document.getElementById('shortsView'),
  shortsGrid: document.getElementById('shortsGrid'),
  subscriptionsView: document.getElementById('subscriptionsView'),
  subscriptionsBody: document.getElementById('subscriptionsBody'),
  libraryView: document.getElementById('libraryView'),
  libraryHistoryStrip: document.getElementById('libraryHistoryStrip'),
  libraryPlaylists: document.getElementById('libraryPlaylists'),
  historyView: document.getElementById('historyView'),
  historyGroups: document.getElementById('historyGroups'),
  historySearchInput: document.getElementById('historySearchInput'),
  likedView: document.getElementById('likedView'),
  likedGrid: document.getElementById('likedGrid'),
  channelView: document.getElementById('channelView'),
  channelVideoGrid: document.getElementById('channelVideoGrid'),
  watchView: document.getElementById('watchView'),
  shortsWatchView: document.getElementById('shortsWatchView'),
  subChannels: document.getElementById('subChannels'),
};

const ALL_TOP_VIEWS = ['homeView','shortsView','subscriptionsView','libraryView','historyView','likedView','channelView','watchView'];

/*VIEW SWITCHING*/
function switchView(view){
  currentView = view;
  ALL_TOP_VIEWS.forEach(v => document.getElementById(v).classList.add('hidden'));
  closeShortsWatch();

  const map = {
    home: 'homeView', shorts: 'shortsView', subs: 'subscriptionsView',
    library: 'libraryView', history: 'historyView', liked: 'likedView',
    channel: 'channelView', watch: 'watchView',
  };
  document.getElementById(map[view]).classList.remove('hidden');

  document.querySelectorAll('.side-item[data-view]').forEach(i => {
    i.classList.toggle('active', i.dataset.view === view);
  });

  if(view === 'home') renderGrid();
  if(view === 'shorts') renderShortsGrid();
  if(view === 'subs') renderSubscriptionsView();
  if(view === 'library') renderLibraryView();
  if(view === 'history') renderHistoryView();
  if(view === 'liked') renderLikedView();
  if(view === 'channel') renderChannelView();

  window.scrollTo({top:0});
  closeSidebarOnMobile();
}


function buildVideoCard(v){
  const card = document.createElement('div');
  card.className = 'video-card';
  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="${v.thumb}" alt="" loading="lazy">
      <span class="duration-badge">${formatDuration(v.duration)}</span>
    </div>
    <div class="video-info">
      <img class="card-avatar" src="${v.avatar}" alt="" loading="lazy">
      <div class="video-text">
        <div class="video-title">${escapeHtml(v.title)}</div>
        <div class="video-sub">${escapeHtml(v.channel)}</div>
        <div class="video-sub">${formatViews(v.views)} • ${timeAgo(v.days)}</div>
      </div>
    </div>
  `;
  card.addEventListener('click', () => openWatch(v.id));
  return card;
}


function buildCompactVideoCard(v){
  const card = document.createElement('div');
  card.className = 'video-card compact-card';
  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="${v.thumb}" alt="" loading="lazy">
      <span class="duration-badge">${formatDuration(v.duration)}</span>
    </div>
    <div class="video-text">
      <div class="video-title">${escapeHtml(v.title)}</div>
      <div class="video-sub">${escapeHtml(v.channel)}</div>
    </div>
  `;
  card.addEventListener('click', () => openWatch(v.id));
  return card;
}



function buildPlaylistCard({ title, videos, metaLabel, onClick }){
  const card = document.createElement('div');
  card.className = 'playlist-card';
  const cover = videos[0];
  const thumbHtml = cover
    ? `<div class="playlist-stack-edge"></div><img src="${cover.thumb}" alt="" loading="lazy">`
    : `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  card.innerHTML = `
    <div class="thumb-wrap ${cover ? '' : 'playlist-empty-thumb'}">
      ${thumbHtml}
      <div class="playlist-count-badge">
        <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <span>${videos.length} video${videos.length === 1 ? '' : 's'}</span>
      </div>
    </div>
    <div class="playlist-info">
      <div class="playlist-title">${escapeHtml(title)}</div>
      <div class="playlist-meta">${escapeHtml(metaLabel || 'Playlist')}</div>
    </div>
  `;
  card.addEventListener('click', onClick);
  return card;
}

function renderVideoListInto(container, list, emptyConfig){
  container.innerHTML = "";
  if(list.length === 0 && emptyConfig){
    container.appendChild(buildEmptyState(emptyConfig));
    return;
  }
  list.forEach(v => container.appendChild(buildVideoCard(v)));
}

function buildEmptyState({icon, title, text}){
  const div = document.createElement('div');
  div.className = 'empty-state';
  div.innerHTML = `${icon || ''}<h3>${title}</h3><p>${text}</p>`;
  return div;
}

/*HOME*/
function renderChips(){
  els.chips.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (cat === activeCategory ? ' active' : '');
    chip.textContent = cat;
    chip.addEventListener('click', () => {
      activeCategory = cat;
      renderChips();
      renderGrid();
    });
    els.chips.appendChild(chip);
  });
}

function getFilteredVideos(){
  return VIDEOS.filter(v => {
    const matchesCategory = activeCategory === "All" || v.category === activeCategory;
    const matchesSearch = !searchQuery || v.title.toLowerCase().includes(searchQuery) || v.channel.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });
}

function renderGrid(){
  renderVideoListInto(els.videoGrid, getFilteredVideos(), {
    title: "No results found",
    text: "Try a different search or category.",
  });
}


/* SHORTS GRID*/
function renderShortsGrid(){
  els.shortsGrid.innerHTML = "";
  SHORTS.forEach((s, idx) => {
    const card = document.createElement('div');
    card.className = 'short-card';
    card.innerHTML = `
      <div class="short-thumb-wrap">
        <img src="${s.thumb}" alt="" loading="lazy">
        <span class="short-play-count">
          <svg viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20" fill="currentColor"/></svg>
          ${formatViews(s.plays, "")}
        </span>
      </div>
      <div class="short-title">${escapeHtml(s.title)}</div>
    `;
    card.addEventListener('click', () => openShorts(idx));
    els.shortsGrid.appendChild(card);
  });
}

function openShorts(idx){
  currentShortIndex = idx;
  els.shortsWatchView.classList.remove('hidden');
  renderShortsPlayer();
}
function closeShortsWatch(){
  els.shortsWatchView.classList.add('hidden');
}
function renderShortsPlayer(){
  const s = SHORTS[currentShortIndex];
  document.getElementById('shortsPlayerThumb').src = s.thumb;
  document.getElementById('shortsChannelName').textContent = s.channel;
  document.getElementById('shortsTitle').textContent = s.title;
  document.getElementById('shortsLikeCount').textContent = formatViews(s.likes, "").trim();
  const likeBtn = document.getElementById('shortsLikeBtn');
  likeBtn.classList.toggle('liked', likedShortIds.has(s.id));
}
document.getElementById('shortsCloseBtn').addEventListener('click', () => {
  closeShortsWatch();
});
document.getElementById('shortsPrevBtn').addEventListener('click', () => {
  currentShortIndex = (currentShortIndex - 1 + SHORTS.length) % SHORTS.length;
  renderShortsPlayer();
});
document.getElementById('shortsNextBtn').addEventListener('click', () => {
  currentShortIndex = (currentShortIndex + 1) % SHORTS.length;
  renderShortsPlayer();
});
document.getElementById('shortsLikeBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  const s = SHORTS[currentShortIndex];
  if(likedShortIds.has(s.id)){
    likedShortIds.delete(s.id);
    s.likes -= 1;
  } else {
    likedShortIds.add(s.id);
    s.likes += 1;
  }
  renderShortsPlayer();
});


document.getElementById('shortsPlayer').addEventListener('click', () => {
  currentShortIndex = (currentShortIndex + 1) % SHORTS.length;
  renderShortsPlayer();
});

/*SUBSCRIPTIONS*/
function renderSubscriptionsView(){
  els.subscriptionsBody.innerHTML = "";
  if(subscribedChannels.size === 0){
    els.subscriptionsBody.appendChild(buildEmptyState({
      icon: `<svg viewBox="0 0 24 24"><path d="M4 4l16 3-2 12-14-2z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>`,
      title: "No subscriptions yet",
      text: "Subscribe to channels from any video page and their latest uploads will show up here.",
    }));
    return;
  }
  const grid = document.createElement('div');
  grid.className = 'video-grid';
  const list = VIDEOS.filter(v => subscribedChannels.has(v.channel)).sort((a,b) => a.days - b.days);
  list.forEach(v => grid.appendChild(buildVideoCard(v)));
  els.subscriptionsBody.appendChild(grid);
}

/*LIBRARY*/
function renderLibraryView(){
  const historyVideos = historyEntries.map(e => VIDEOS.find(v => v.id === e.id)).filter(Boolean).slice(0, 8);

  els.libraryHistoryStrip.innerHTML = "";
  if(historyVideos.length === 0){
    els.libraryHistoryStrip.appendChild(buildEmptyState({
      title: "Nothing watched yet", text: "Videos you watch will appear here.",
    }));
  } else {
    historyVideos.forEach(v => els.libraryHistoryStrip.appendChild(buildCompactVideoCard(v)));
  }

  const likedVideos = VIDEOS.filter(v => likedVideoIds.has(v.id));
  els.libraryPlaylists.innerHTML = "";
  els.libraryPlaylists.appendChild(buildPlaylistCard({
    title: "Liked videos",
    videos: likedVideos,
    metaLabel: "Playlist • Private",
    onClick: () => switchView('liked'),
  }));
}
document.querySelectorAll('[data-goto]').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.goto));
});

/*HISTORY*/
function historyDateLabel(ts){
  const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const today = startOfDay(new Date());
  const day = startOfDay(new Date(ts));
  const diffDays = Math.round((today - day) / DAY_MS);
  if(diffDays <= 0) return "Today";
  if(diffDays === 1) return "Yesterday";
  const d = new Date(ts);
  if(diffDays < 7) return d.toLocaleDateString(undefined, { weekday: 'long' });
  return d.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
}

function buildHistoryRow(entry, v){
  const row = document.createElement('div');
  row.className = 'history-row-item';
  row.innerHTML = `
    <div class="history-row-thumb">
      <img src="${v.thumb}" alt="" loading="lazy">
      <span class="duration-badge">${formatDuration(v.duration)}</span>
    </div>
    <div class="history-row-body">
      <div class="history-row-title">${escapeHtml(v.title)}</div>
      <div class="history-row-channel">${escapeHtml(v.channel)} • ${formatViews(v.views)} • ${timeAgo(v.days)}</div>
      <div class="history-row-desc">${escapeHtml(v.description.split('\n')[0])}</div>
    </div>
    <button class="history-remove-btn" aria-label="Remove from watch history" title="Remove from watch history">
      <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
  `;
  row.addEventListener('click', () => openWatch(v.id));
  row.querySelector('.history-remove-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    historyEntries = historyEntries.filter(x => x !== entry);
    renderHistoryView();
  });
  return row;
}

function renderHistoryView(){
  const query = (els.historySearchInput.value || "").trim().toLowerCase();
  const container = els.historyGroups;
  container.innerHTML = "";

  const entries = historyEntries
    .map(e => ({ entry: e, video: VIDEOS.find(v => v.id === e.id) }))
    .filter(x => x.video && (!query || x.video.title.toLowerCase().includes(query)));

  if(entries.length === 0){
    container.appendChild(buildEmptyState(
      query
        ? { title: "No results", text: "Try a different search term." }
        : { title: "No watch history", text: "Videos you watch will show up here so you can find them again." }
    ));
    return;
  }

  let lastLabel = null;
  let group = null;
  entries.forEach(({ entry, video }) => {
    const label = historyDateLabel(entry.watchedAt);
    if(label !== lastLabel){
      lastLabel = label;
      group = document.createElement('div');
      group.className = 'history-date-group';
      group.innerHTML = `<h3 class="history-date-heading">${label}</h3>`;
      container.appendChild(group);
    }
    group.appendChild(buildHistoryRow(entry, video));
  });
}
document.getElementById('clearHistoryBtn').addEventListener('click', () => {
  historyEntries = [];
  renderHistoryView();
});
els.historySearchInput.addEventListener('input', renderHistoryView);

/*LIKED VIDEOS*/
function renderLikedView(){
  const list = VIDEOS.filter(v => likedVideoIds.has(v.id));
  renderVideoListInto(els.likedGrid, list, {
    title: "No liked videos",
    text: "Tap the like button on any video and it'll be saved here.",
  });
}

/*SUBSCRIBED-CHANNELS SIDEBAR LIST*/
const SUBS_SIDEBAR_LIMIT = 7;
let subsSidebarExpanded = false;
function renderSubChannelsSidebar(){
  const showMoreBtn = document.getElementById('subsShowMoreBtn');
  const all = CHANNELS.filter(c => subscribedChannels.has(c.name));
  if(all.length === 0){
    els.subChannels.innerHTML = `<div class="side-empty">No subscriptions yet</div>`;
    showMoreBtn.classList.add('hidden');
    return;
  }
  const shown = subsSidebarExpanded ? all : all.slice(0, SUBS_SIDEBAR_LIMIT);
  els.subChannels.innerHTML = shown.map(c => `
    <a href="#" class="side-item" data-channel="${escapeHtml(c.name)}">
      <img src="${c.avatar}" alt="" loading="lazy">
      <span>${escapeHtml(c.name)}</span>
    </a>
  `).join("");
  els.subChannels.querySelectorAll('.side-item[data-channel]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      openChannel(item.dataset.channel);
    });
  });
  if(all.length > SUBS_SIDEBAR_LIMIT){
    showMoreBtn.classList.remove('hidden');
    showMoreBtn.querySelector('span').textContent = subsSidebarExpanded ? 'Show less' : 'Show more';
    showMoreBtn.style.transform = subsSidebarExpanded ? '' : '';
    showMoreBtn.querySelector('svg').style.transform = subsSidebarExpanded ? 'rotate(180deg)' : '';
  } else {
    showMoreBtn.classList.add('hidden');
  }
}
document.getElementById('subsShowMoreBtn').addEventListener('click', () => {
  subsSidebarExpanded = !subsSidebarExpanded;
  renderSubChannelsSidebar();
});
document.querySelector('.side-collapsible[data-view="subs"]').addEventListener('click', () => {
  switchView('subs');
});

/*CHANNEL PAGE*/
function openChannel(name){
  currentChannel = name;
  switchView('channel');
}

function renderChannelView(){
  const channel = CHANNELS.find(c => c.name === currentChannel);
  if(!channel) return;

  document.getElementById('channelHeaderAvatar').src = channel.avatar;
  document.getElementById('channelHeaderName').textContent = channel.name;
  document.getElementById('channelHeaderSubs').textContent = channel.subs;

  const list = VIDEOS.filter(v => v.channel === currentChannel).sort((a,b) => a.days - b.days);
  document.getElementById('channelHeaderMeta').textContent = `${list.length} video${list.length !== 1 ? 's' : ''}`;

  const btn = document.getElementById('channelSubscribeBtn');
  const isSubbed = subscribedChannels.has(currentChannel);
  btn.textContent = isSubbed ? "Subscribed" : "Subscribe";
  btn.classList.toggle('subscribed', isSubbed);

  renderVideoListInto(els.channelVideoGrid, list, {
    title: "No videos yet",
    text: "This channel hasn't uploaded anything.",
  });
}

document.getElementById('channelSubscribeBtn').addEventListener('click', () => {
  if(!currentChannel) return;
  const btn = document.getElementById('channelSubscribeBtn');
  if(subscribedChannels.has(currentChannel)){
    subscribedChannels.delete(currentChannel);
    btn.textContent = "Subscribe";
    btn.classList.remove('subscribed');
  } else {
    subscribedChannels.add(currentChannel);
    btn.textContent = "Subscribed";
    btn.classList.add('subscribed');
  }
  renderSubChannelsSidebar();
});


/*WATCH VIEW*/
let playing = false;
let progressInterval = null;

function openWatch(id){
  currentVideoId = id;
  const v = VIDEOS.find(x => x.id === id);
  if(!v) return;

  // record history (move to front, unique)
  historyEntries = [{ id, watchedAt: Date.now() }, ...historyEntries.filter(e => e.id !== id)];

  switchView('watch');

  document.getElementById('playerThumb').src = v.thumb;
  document.getElementById('watchTitle').textContent = v.title;
  document.getElementById('watchChannelName').textContent = v.channel;
  document.getElementById('watchChannelSubs').textContent = v.subs;
  document.getElementById('watchChannelAvatar').src = v.avatar;
  document.getElementById('descriptionBox').textContent =
    `${formatViews(v.views)} • ${timeAgo(v.days)}\n\n${v.description}`;
  document.getElementById('likeCount').textContent = v.likes.toLocaleString();
  document.getElementById('commentsHeading').textContent = `${commentState[v.id].length} Comments`;

  const subBtn = document.getElementById('subscribeBtn');
  subBtn.textContent = subscribedChannels.has(v.channel) ? "Subscribed" : "Subscribe";
  subBtn.classList.toggle('subscribed', subscribedChannels.has(v.channel));

  document.getElementById('likeBtn').classList.toggle('liked', likedVideoIds.has(v.id));

  resetPlayer();
  renderComments(v.id);
  renderRelated(v.id);
}

function resetPlayer(){
  playing = false;
  clearInterval(progressInterval);
  document.getElementById('progressFill').style.width = '0%';
  document.getElementById('playerLabel').textContent = "Click to play";
  document.getElementById('playIcon').classList.remove('hidden');
}

document.getElementById('player').addEventListener('click', () => {
  playing = !playing;
  const label = document.getElementById('playerLabel');
  const fill = document.getElementById('progressFill');
  const icon = document.getElementById('playIcon');
  if(playing){
    label.textContent = "Playing…";
    icon.classList.add('hidden');
    let width = parseFloat(fill.style.width) || 0;
    progressInterval = setInterval(() => {
      width += 0.4;
      if(width >= 100){ width = 100; clearInterval(progressInterval); playing=false; label.textContent="Ended"; icon.classList.remove('hidden'); }
      fill.style.width = width + '%';
    }, 100);
  } else {
    label.textContent = "Paused";
    icon.classList.remove('hidden');
    clearInterval(progressInterval);
  }
});

function renderComments(videoId){
  const list = document.getElementById('commentsList');
  list.innerHTML = "";
  commentState[videoId].forEach(c => {
    const el = document.createElement('div');
    el.className = 'comment';
    el.innerHTML = `
      <img class="channel-avatar small" src="${c.avatar}" alt="" loading="lazy">
      <div class="comment-body">
        <div class="comment-head">
          <span class="comment-author">${c.author}</span>
          <span class="comment-time">${timeAgo(c.days)}</span>
        </div>
        <div class="comment-text">${escapeHtml(c.text)}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

function renderRelated(excludeId){
  const sidebar = document.getElementById('watchSidebar');
  const related = VIDEOS.filter(v => v.id !== excludeId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);
  sidebar.innerHTML = related.map(v => `
    <div class="related-card" data-id="${v.id}">
      <div class="related-thumb">
        <img src="${v.thumb}" alt="" loading="lazy">
        <span class="duration-badge">${formatDuration(v.duration)}</span>
      </div>
      <div class="related-info">
        <div class="related-title">${escapeHtml(v.title)}</div>
        <div class="related-channel">${escapeHtml(v.channel)}</div>
        <div class="related-sub">${formatViews(v.views)} • ${timeAgo(v.days)}</div>
      </div>
    </div>
  `).join("");
  sidebar.querySelectorAll('.related-card').forEach(card => {
    card.addEventListener('click', () => openWatch(card.dataset.id));
  });
}

/*WATCH-VIEW BUTTON EVENTS*/
document.getElementById('watchChannelAvatar').addEventListener('click', () => {
  const v = VIDEOS.find(x => x.id === currentVideoId);
  if(v) openChannel(v.channel);
});
document.getElementById('watchChannelLink').addEventListener('click', () => {
  const v = VIDEOS.find(x => x.id === currentVideoId);
  if(v) openChannel(v.channel);
});

document.getElementById('subscribeBtn').addEventListener('click', () => {
  const v = VIDEOS.find(x => x.id === currentVideoId);
  if(!v) return;
  const btn = document.getElementById('subscribeBtn');
  if(subscribedChannels.has(v.channel)){
    subscribedChannels.delete(v.channel);
    btn.textContent = "Subscribe";
    btn.classList.remove('subscribed');
  } else {
    subscribedChannels.add(v.channel);
    btn.textContent = "Subscribed";
    btn.classList.add('subscribed');
  }
  renderSubChannelsSidebar();
});

document.getElementById('likeBtn').addEventListener('click', () => {
  const btn = document.getElementById('likeBtn');
  const countEl = document.getElementById('likeCount');
  const v = VIDEOS.find(x => x.id === currentVideoId);
  if(!v) return;
  let count = parseInt(countEl.textContent.replace(/,/g,''));
  if(likedVideoIds.has(v.id)){
    likedVideoIds.delete(v.id);
    btn.classList.remove('liked');
    count -= 1;
  } else {
    likedVideoIds.add(v.id);
    btn.classList.add('liked');
    count += 1;
  }
  countEl.textContent = count.toLocaleString();
});

document.getElementById('commentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('commentInput');
  const text = input.value.trim();
  if(!text || !currentVideoId) return;
  commentState[currentVideoId].unshift({
    author: "@you",
    text,
    days: 0,
    avatar: thumbUrl("you", 64, 64),
  });
  input.value = "";
  renderComments(currentVideoId);
  document.getElementById('commentsHeading').textContent = `${commentState[currentVideoId].length} Comments`;
});

/* GLOBAL NAV / HEADER EVENTS*/
document.getElementById('logoBtn').addEventListener('click', (e) => {
  e.preventDefault();
  activeCategory = "All";
  searchQuery = "";
  document.getElementById('searchInput').value = "";
  renderChips();
  switchView('home');
});

document.getElementById('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  searchQuery = document.getElementById('searchInput').value.trim().toLowerCase();
  switchView('home');
});

document.querySelectorAll('.side-item[data-view]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchView(item.dataset.view);
  });
});

/*NOTIFICATIONS PANEL */
function renderNotifications(){
  const list = document.getElementById('notifList');
  if(!NOTIFICATIONS.length){
    list.innerHTML = `<div class="notif-empty">No notifications yet</div>`;
    return;
  }
  list.innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}" data-id="${n.id}">
      <img class="notif-item-icon" src="${n.avatar}" alt="" loading="lazy">
      <div class="notif-item-body">
        <div class="notif-item-text">${escapeHtml(n.text)}</div>
        <div class="notif-item-time">${timeAgo(n.days)}</div>
      </div>
      ${n.thumb ? `<img class="notif-item-thumb" src="${n.thumb}" alt="" loading="lazy">` : ""}
    </div>
  `).join("");
  list.querySelectorAll('.notif-item').forEach(item => {
    item.addEventListener('click', () => {
      const n = NOTIFICATIONS.find(x => x.id === item.dataset.id);
      if(n){
        n.unread = false;
        item.classList.remove('unread');
        updateNotifDot();
      }
      if(n && n.videoId){
        closeAllDropdowns();
        openWatch(n.videoId);
      }
    });
  });
}
function updateNotifDot(){
  const count = NOTIFICATIONS.filter(n => n.unread).length;
  const badge = document.getElementById('notifDot');
  badge.textContent = count > 9 ? '9+' : String(count);
  badge.classList.toggle('hidden', count === 0);
}

const notifWrap = document.getElementById('notifWrap');
const notifBtn = document.getElementById('notifBtn');
const notifPanel = document.getElementById('notifPanel');
const avatarWrap = document.getElementById('avatarWrap');
const avatarBtn = document.getElementById('avatarBtn');
const avatarPanel = document.getElementById('avatarPanel');

function closeAllDropdowns(){
  notifPanel.classList.add('hidden');
  avatarPanel.classList.add('hidden');
}

notifBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const willOpen = notifPanel.classList.contains('hidden');
  closeAllDropdowns();
  if(willOpen){
    notifPanel.classList.remove('hidden');
    renderNotifications();
  }
});

avatarBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const willOpen = avatarPanel.classList.contains('hidden');
  closeAllDropdowns();
  if(willOpen) avatarPanel.classList.remove('hidden');
});

// Close when clicking outside either panel
document.addEventListener('click', (e) => {
  if(!notifWrap.contains(e.target) && !avatarWrap.contains(e.target)){
    closeAllDropdowns();
  }
});
// Close on Escape
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeAllDropdowns();
});
// Prevent clicks inside panels from bubbling to document and closing them prematurely
notifPanel.addEventListener('click', (e) => e.stopPropagation());
avatarPanel.addEventListener('click', (e) => e.stopPropagation());

document.getElementById('notifSettingsBtn').addEventListener('click', (e) => {
  e.stopPropagation();
});

document.getElementById('menuYourChannel').addEventListener('click', () => {
  closeAllDropdowns();
  openChannel(subscribedChannels.values().next().value || CHANNELS[0].name);
});
document.getElementById('menuDarkMode').addEventListener('click', (e) => {
  const strong = e.currentTarget.querySelector('strong');
  const isLight = document.body.classList.toggle('light-theme');
  strong.textContent = isLight ? 'Light' : 'Dark';
  try{ localStorage.setItem('tubeclone-theme', isLight ? 'light' : 'dark'); }catch(err){}
});
['menuSignOut','menuSwitchAccount','menuSettings','menuHelp','manageAccountBtn',
  'menuStudio','menuPurchases','menuYourData','menuLanguage','menuRestricted',
  'menuLocation','menuShortcuts','menuFeedback'].forEach(id => {
  const el = document.getElementById(id);
  if(el) el.addEventListener('click', () => closeAllDropdowns());
});

updateNotifDot();

try{
  if(localStorage.getItem('tubeclone-theme') === 'light'){
    document.body.classList.add('light-theme');
    document.querySelector('#menuDarkMode strong').textContent = 'Light';
  }
}catch(err){}

const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  if(window.innerWidth <= 1100){
    document.body.classList.toggle('sidebar-open');
  } else {
    document.body.classList.toggle('sidebar-collapsed');
  }
});
document.getElementById('scrim').addEventListener('click', closeSidebarOnMobile);
function closeSidebarOnMobile(){
  document.body.classList.remove('sidebar-open');
}

/* ============================================================
   SIDEBAR: "You" collapsible + Explore "Show more"
============================================================ */
const youToggle = document.getElementById('youToggle');
const youNav = document.getElementById('youNav');
youToggle.addEventListener('click', () => {
  youNav.classList.toggle('collapsed');
  youToggle.querySelector('.chevron').classList.toggle('collapsed');
});
document.querySelectorAll('#youNav .side-item[data-action="your-channel"]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    closeSidebarOnMobile();
    openChannel(subscribedChannels.values().next().value || CHANNELS[0].name);
  });
});

const exploreShowMoreBtn = document.getElementById('exploreShowMoreBtn');
let exploreExpanded = false;
exploreShowMoreBtn.addEventListener('click', () => {
  exploreExpanded = !exploreExpanded;
  document.querySelectorAll('.exploreExtra').forEach(el => el.classList.toggle('hidden', !exploreExpanded));
  exploreShowMoreBtn.querySelector('span').textContent = exploreExpanded ? 'Show less' : 'Show more';
  exploreShowMoreBtn.querySelector('svg').style.transform = exploreExpanded ? 'rotate(180deg)' : '';
});

/* ============================================================
   INIT
============================================================ */
renderChips();
renderGrid();
renderSubChannelsSidebar();