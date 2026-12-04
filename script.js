/*
  QUICK EDIT GUIDE:
  1) Update the details in SITE below (Instagram, YouTube, WhatsApp, email, stats).
  2) Add your work to PORTFOLIO: use a public video/image URL and paste the reel URL.
  3) Add collaborators to COLLABORATORS with their Instagram profile and video link.
  4) Change prices in SERVICES. Keep currency in INR.
  5) Add profile photo at assets/profile.jpg.
  This is a static GitHub Pages site. Inquiry form prepares a WhatsApp message; no backend needed.
*/
const SITE = {
  name: 'Kalpesh Koli',
  brand: 'Stories Caught By Kash',
  instagram: 'https://www.instagram.com/storiescaughtbykash/',
  youtube: 'https://www.youtube.com/@YOUR_CHANNEL', // EDIT: paste YouTube channel URL
  whatsapp: '918511727822', // country code + number, no + or spaces
  email: 'caughtbykash@gmail.com'
};

// Add actual portfolio work here. image can be a file in assets/ or a public image URL.
const PORTFOLIO = [
  { title: 'Cinematic Reel', category: 'REEL SHOOT', image: 'assets/cinematic-reel.jpg', video: '', playerVideo: 'assets/cinematic-reel.mp4', note: '' },
  { title: 'Creator Story', category: 'CREATOR CONTENT', image: '', video: '', note: 'Add a creator video' },
  { title: 'Brand Visuals', category: 'BRAND FILM', image: '', video: '', note: 'Add a brand project' },
  { title: 'Behind The Scenes', category: 'BTS / SHOOT', image: '', video: '', note: 'Add behind-the-scenes' },
  { title: 'Event Highlights', category: 'EVENT VIDEO', image: '', video: '', note: 'Add event highlights' },
  { title: 'Edit Showcase', category: 'VIDEO EDITING', image: '', video: '', note: 'Add an editing showcase' }
];

const SERVICES = [
  { title: 'Reel Shoot', description: 'A focused shoot for your next short-form video.', price: '₹2,500+', note: 'Shoot only · starting at' },
  { title: 'Video Editing', description: 'Turn your footage into a polished, engaging edit.', price: '₹1,500+', note: 'Edit only · starting at' },
  { title: 'Shoot + Edit', description: 'From camera to final cut — one complete package.', price: '₹7,000+', note: 'Complete package · starting at' },
  { title: 'Script + Shoot + Edit', description: 'Creative concept, script, shoot and final edit.', price: 'Custom quote', note: 'Scriptwriting charged separately' }
];

// Replace sample names/links. Keep empty fields as placeholders until confirmed.
const COLLABORATORS = [
  { name: 'Vaishnavi & Chaitanya', role: 'Creator collaboration', photo: 'assets/vaishnavi-chaitanya.jpg', instagram: 'https://www.instagram.com/vaishnavi.chaitanyaaa/', video: '' },
  { name: 'Brand / Business Name', role: 'Brand project', instagram: '', video: '' },
  { name: 'Creator Name', role: 'Reel collaboration', instagram: '', video: '' },
  { name: 'Add a collaborator', role: 'Past project', instagram: '', video: '' }
];

// Replace values with real numbers only when confirmed.
const STATS = [
  { value: 'XX+', label: 'Videos created' },
  { value: 'XX+', label: 'Projects completed' },
  { value: 'XX+', label: 'Creator collaborations' },
  { value: 'XX', label: 'Brands worked with' }
];

const reelDialog = document.querySelector('#reel-dialog');
const reelPlayer = reelDialog.querySelector('.reel-player');
reelDialog.querySelector('button').addEventListener('click', () => reelDialog.close());
reelDialog.addEventListener('close', () => {
  const video = reelPlayer.querySelector('video');
  if (video) video.pause();
  reelPlayer.replaceChildren();
});
reelDialog.addEventListener('click', event => {
  if (event.target === reelDialog) reelDialog.close();
});

const portfolioGrid = document.querySelector('#portfolio-grid');
PORTFOLIO.forEach((item, index) => {
  const card = document.createElement('article'); card.className = 'work-card reveal';
  const imageContent = item.image ? `<img src="${item.image}" alt="${item.title}" loading="lazy">` : `<div class="placeholder-label">${item.note}</div>`;
  const clickable = item.video ? `<a class="work-image" href="${item.video}" target="_blank" rel="noopener">${imageContent}<span class="play-button">▶</span></a>` : `<div class="work-image">${imageContent}<span class="play-button">▶</span></div>`;
  card.innerHTML = `${clickable}<div class="work-label"><div>${item.title}<br><small>${item.category}</small></div><span class="card-arrow">↗</span></div>`;
  if (item.playerVideo) {
    const play = document.createElement('button');
    play.className = 'reel-trigger';
    play.type = 'button';
    play.setAttribute('aria-label', 'Play ' + item.title);
    play.setAttribute('aria-haspopup', 'dialog');
    play.addEventListener('click', () => {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.poster = item.image;
      video.src = item.playerVideo;
      video.setAttribute('aria-label', item.title);
      reelPlayer.replaceChildren(video);
      reelDialog.showModal();
      video.play().catch(() => { /* Native controls remain available. */ });
    });
    card.appendChild(play);
  }
  portfolioGrid.appendChild(card);
});

const servicesGrid = document.querySelector('#services-grid');
SERVICES.forEach((item, index) => {
  const card = document.createElement('article'); card.className = 'service-card reveal';
  card.innerHTML = `<span class="service-number">0${index + 1} / SERVICE</span><h3>${item.title}</h3><p>${item.description}</p><div class="service-price">${item.price}<small>${item.note}</small></div>`;
  servicesGrid.appendChild(card);
});

const collabGrid = document.querySelector('#collab-grid');
COLLABORATORS.forEach(item => {
  const card = document.createElement('article'); card.className = 'collab-card reveal';
  const initials = item.name.split(' ').filter(Boolean).slice(0,2).map(word => word[0]).join('').toUpperCase();
  const link = item.instagram ? `<a href="${item.instagram}" target="_blank" rel="noopener" aria-label="Open ${item.name} on Instagram">+</a>` : (item.video ? `<a href="${item.video}" target="_blank" rel="noopener" aria-label="Collaboration video">↗</a>` : '<span class="card-arrow">+</span>');
  const avatar = item.photo ? `<img class="collab-avatar" src="${item.photo}" alt="" loading="lazy">` : `<span class="collab-avatar">${initials || '✳'}</span>`;
  card.innerHTML = `${avatar}<div><b>${item.name}</b><small>${item.role}</small></div>${link}`;
  collabGrid.appendChild(card);
});

const statsGrid = document.querySelector('#stats-grid');
STATS.forEach(item => {
  const card = document.createElement('article'); card.className = 'stat-card reveal';
  card.innerHTML = `<strong>${item.value}</strong><span>${item.label}</span>`;
  statsGrid.appendChild(card);
});

document.querySelector('#youtube-link').href = SITE.youtube;
document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));

// Inquiry form opens WhatsApp with prefilled project details.
document.querySelector('#inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hi Kalpesh! I'd like to enquire about a project.\n\nName: ${form.get('name')}\nEmail: ${form.get('email')}\nService: ${form.get('project')}\nProject details: ${form.get('details') || 'Not added yet'}\n\nPlease let me know the next steps.`;
  const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
});

// Soft reveal animations; falls back gracefully when IntersectionObserver is unavailable.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));
