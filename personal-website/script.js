const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 700px)');
const pages = $$('.design-page');
const nav = $('.site-nav');
const home = $('.about-art');
const deck = $('.deck');
const bodyArt = $('#project-art');
const projectBody = $('.project-body');
const videoDialog = $('.video-dialog');
const videoPlayer = $('#video-player');

const projects = [
  { title: 'KlingQ', image: 'assets/figma/project-01-klingq.png' },
  { title: 'KroWork · Design System', image: 'assets/figma/project-02-krowork.png' },
  { title: 'KroWork · 超能套件', image: 'assets/figma/project-03-krowork.png' },
  { title: 'KroWork · 商业体验', image: 'assets/figma/project-04-krowork.png' },
  { title: '人生圆舞曲', image: 'assets/figma/project-05-life-waltz.png' },
  { title: '魔表与图文模板供给', image: 'assets/figma/project-06-magic-watch.png' },
  { title: '员工卡首页优化', image: 'assets/figma/project-07-employee-card.png' },
  { title: '内推年报', image: 'assets/figma/project-08-annual-report.png' },
];

const videos = {
  life: { title: 'Life Waltz · 人生圆舞曲', src: 'assets/videos/life-waltz.mp4' },
  trip: { title: 'Annual Report · 携程程里内推', src: 'assets/videos/trip-insider.mp4' },
  magic: { title: 'Magic Watch Special Effects Design · 魔表特效设计', src: 'assets/videos/magic-watch.mp4' },
  car: { title: '古车博物馆', src: 'assets/videos/vintage-car.mp4' },
};

const honors = {
  competition: [
    '第八届服务设计大会十大优秀案例 高校 第三名', 'SDN 全球服务设计大赛学生组决赛', 'Home+国际服务设计大赛全国金奖',
    'NCDA省级一/二等奖', '第17届大广赛江苏赛区省级一/三等奖', '第九届米兰设计周江苏赛区省二等奖',
    '第八届“两岸新锐设计竞赛·华灿奖”华南赛区省三等奖', '第七届米兰设计周华南赛区二/三等奖',
    '全国三维数字化创新设计大赛人居设计大赛省一等奖',
  ],
  school: [
    '2024-2025江南大学校二等奖学金', '2020-2021桂林理工大学校一等奖学金', '2021-2022桂林理工大学校二等奖学金',
    '2022-2023桂林理工大学校二等奖学金', '2021-2022桂林理工大学校优秀学生干部', '2022-2023桂林理工大学校优秀共青团员',
    '2020-2021桂林理工大学校社会实践活动先进个人', '2021-2022桂林理工大学校社会工作先进个人', '2023-2024桂林理工大学校优秀毕设',
  ],
  student: ['2021-2022校全媒体中心校报部部长', '2022-2023学院第二党支部材料负责人', '2023-2024学院第二党支部组织委员'],
};

const wrap = (index, count) => (index % count + count) % count;
const number = index => String(index + 1).padStart(2,'0');
const behavior = () => reduce.matches ? 'instant' : 'smooth';

function enter(element, x = 0, y = 16, delay = 0) {
  if (reduce.matches || !element?.animate) return;
  element.getAnimations().filter(a => a.id === 'enter').forEach(a => a.cancel());
  element.animate([
    { opacity: .18, translate: x + 'px ' + y + 'px' },
    { opacity: 1, translate: '0 0' }
  ], { id: 'enter', duration: 440, delay, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
}

// Keep the three artboards at the same scale and move the navigation independently.
let page = 'about';
let homeOrigin = null;
let homeScroll = 0;
function showPage(name) {
  const direction = pages.findIndex(p => p.dataset.page === name) - pages.findIndex(p => p.dataset.page === page);
  if (name === 'projects' && !deck.children.length) setupProjects();
  page = name;
  for (const section of pages) {
    const active = section.dataset.page === page;
    section.classList.toggle('is-active', active);
    if (active && direction) enter(section, Math.sign(direction) * 34, 0);
  }
  [...nav.children].forEach((button, index) => {
    if (button.dataset.go === page) {
      button.setAttribute('aria-current', 'page');
      nav.style.setProperty('--index', index);
    } else button.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: direction ? 'instant' : behavior() });
  syncScroll();
}

const returnButton = $('.return-control');
const progress = $('.progress');
function syncScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const fraction = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
  returnButton.hidden = page === 'about' || (!homeOrigin && scrollY < Math.min(340, innerWidth * .5));
}
window.addEventListener('scroll', syncScroll, { passive: true });
window.addEventListener('resize', syncScroll);
returnButton.onclick = () => {
  if (homeOrigin) {
    const target = homeOrigin;
    homeOrigin = null;
    showPage('about');
    window.scrollTo({ top: homeScroll, behavior: 'instant' });
    target.focus({ preventScroll: true });
  } else window.scrollTo({ top: 0, behavior: behavior() });
};
$('.welcome').onclick = () => window.scrollTo({ top: nav.parentElement.clientWidth * 1.14, behavior: behavior() });
$('.back-to-top').onclick = () => window.scrollTo({ top: 0, behavior: behavior() });
$$('[data-go]').forEach(button => button.onclick = () => {
  homeOrigin = null;
  returnButton.textContent = '↑ 回到顶部';
  showPage(button.dataset.go);
});

// Use the existing Figma groups, so the lettering and surface lift together.
async function bindArtwork() {
  // Keep the normal image visible until the interactive version is ready.
  const source = home.querySelector('img');
  const response = await fetch(source.src);
  if (!response.ok) return;
  const artwork = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  if (artwork.documentElement.localName !== 'svg') return;
  const root = document.importNode(artwork.documentElement, true);
  // The export needs only shapes, embedded images and CSS.
  root.querySelectorAll('script, iframe, object, embed').forEach(node => node.remove());
  for (const node of root.querySelectorAll('*')) {
    for (const attr of [...node.attributes]) {
      if (/^on/i.test(attr.name)) node.removeAttribute(attr.name);
    }
  }
  const doc = home.attachShadow({ mode: 'open' });
  doc.append(root);
  root.setAttribute('width', '100%');
  root.setAttribute('height', '100%');
  const style = document.createElementNS(root.namespaceURI, 'style');
  style.textContent = `
    .lift { transition: translate .36s cubic-bezier(.2,.8,.2,1), scale .36s, rotate .36s; }
    .lift.active { translate: 0 -22px; scale: 1.035; rotate: var(--straighten); animation-play-state: paused !important; }
    @media(prefers-reduced-motion:reduce) {
      * { animation: none !important; transition: none !important; }
      .lift.active { translate: none; rotate: none; scale: none; }
    }
  `;
  root.append(style);
  root.style.display = 'block';
  const group = id => doc.getElementById('Frame 214726' + id);
  group(2290)?.setAttribute('display', 'none');
  const portrait = doc.getElementById('IMG_8798 1');
  [group(2291), portrait, group(2254), group(2256)].forEach((part, i) => {
    if (part) enter(part, 0, 18, 70 * i);
  });
  // Depth is limited to the ornaments. Text and interactive targets stay still.
  const layers = [
    [doc.getElementById('Frame_3'), 18],
    [doc.getElementById('Frame_4'), -12],
    [doc.getElementById('Vector 2327'), 24],
    [portrait, -6]
  ].filter(([node]) => node);
  const hero = $('.about-canvas');
  function offset(x, y) {
    for (const [node, distance] of layers) {
      node.style.translate = (x * distance) + 'px ' + (y * distance) + 'px';
    }
  }
  for (const [node] of layers) node.style.transition = 'translate .36s ease-out';
  hero.addEventListener('pointermove', event => {
    if (reduce.matches || event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    const y = (event.clientY - rect.top) / rect.width;
    if (y > 1.15) return;
    offset(2 * (event.clientX - rect.left) / rect.width - 1, (y - .58) * 1.6);
  });
  hero.addEventListener('pointerleave', () => offset(0, 0));
  reduce.addEventListener('change', () => offset(0, 0));

  const cards = [2244,2243,2245,2246,2247].map(group);
  $$('[data-project]').forEach((button, index) => {
    const card = cards[index];
    if (!card) return;
    card.classList.add('lift');
    card.style.setProperty('--straighten', [3,-5,3,-5,0][index] + 'deg');
    const update = () => card.classList.toggle('active', button.matches(':focus-visible') ||
      (matchMedia('(hover:hover)').matches && button.matches(':hover')));
    for (const event of ['pointerenter','pointerleave','focus','blur']) button.addEventListener(event, update);
  });
  if (!window.IntersectionObserver) return;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      const index = cards.indexOf(entry.target);
      enter(entry.target, 0, index < 0 ? 26 : 46, Math.max(index,0) * 65);
    }
  });
  for (const node of [...cards,group(2265),group(2267),group(2271)]) if (node) reveal.observe(node);
}
bindArtwork().catch(() => { /* Keep the static image when fetch is unavailable. */ });

// Ignore vertical gestures and suppress the click generated at the end of a drag.
function swipe(surface, step) {
  let start;
  let suppress = false;
  surface.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppress = false;
    start = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.target.setPointerCapture(event.pointerId);
  });
  surface.addEventListener('pointercancel', () => { start = null; });
  surface.addEventListener('pointerup', event => {
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 30 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    suppress = true;
    step(dx < 0 ? 1 : -1);
  });
  surface.addEventListener('click', event => {
    if (suppress && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
    suppress = false;
  }, true);
}

let current = 0;
const label = $('.project-label');
const retry = $('.retry');
function readProject() {
  projectBody.focus({ preventScroll: true });
  projectBody.scrollIntoView({ behavior: behavior(), block: 'start' });
}

// Small independent covers avoid decoding all eight long boards on first visit.
function setupProjects() {
  projects.forEach((project, index) => {
    const card = document.createElement('button');
    card.className = 'cover';
    card.style.backgroundImage = 'url("assets/covers/' + number(index) + '.png")';
    card.onclick = () => index === current ? readProject() : selectProject(index);
    deck.append(card);
  });
  selectProject(current);
}

let revision = 0;
async function loadBody(index, direction) {
  const request = ++revision;
  const project = projects[index];
  projectBody.setAttribute('aria-busy','true');
  bodyArt.hidden = true;
  const extraColumns = $$('.project-column[aria-hidden] img');
  extraColumns.forEach(image => { image.hidden = true; });
  retry.hidden = true;
  bodyArt.alt = [1, 2, 3].includes(index) ? 'KroWork 项目概览' : project.title + ' 项目详情';
  bodyArt.src = project.image;
  try {
    await bodyArt.decode();
    if (request !== revision) return;
    extraColumns.forEach(image => {
      image.src = project.image;
      image.hidden = false;
      if (small.matches) enter(image, direction * 25, 0);
    });
    bodyArt.hidden = false;
    enter(bodyArt, direction * 25, 0);
  } catch {
    if (request === revision) retry.hidden = false;
  } finally {
    if (request === revision) projectBody.removeAttribute('aria-busy');
  }
}
function selectProject(index) {
  const direction = Math.sign(index - current);
  current = wrap(index, projects.length);
  [...deck.children].forEach((card, i) => {
    const slot = wrap(i - current + 3, projects.length) - 3;
    const depth = Math.abs(slot);
    card.style.setProperty('--shift', slot * (slot < 0 ? 44 : 33) + '%');
    card.style.setProperty('--turn', -slot * 4 + 'deg');
    card.style.setProperty('--size', depth ? .9 - depth * .043 : 1);
    card.style.zIndex = 9 - depth;
    card.setAttribute('aria-pressed', String(!slot));
    card.setAttribute('aria-label', (slot ? '切换到 ' : '查看详情 ') + projects[i].title);
    card.tabIndex = slot ? -1 : 0;
  });
  label.textContent = projects[current].title;
  const count = document.createElement('small');
  count.textContent = number(current) + ' / ' + String(projects.length).padStart(2,'0');
  label.append(count);
  label.setAttribute('aria-label', '查看' + projects[current].title + '详情');
  projectBody.setAttribute('aria-label', projects[current].title);
  enter(label, direction * 18, 0);
  loadBody(current, direction);
}
function stepProject(direction) {
  const focused = deck.contains(document.activeElement);
  selectProject(current + direction);
  if (focused) deck.children[current].focus({ preventScroll: true });
}
$('.project-prev').onclick = () => stepProject(-1);
$('.project-next').onclick = () => stepProject(1);
label.onclick = $('.read-project').onclick = readProject;
retry.onclick = () => loadBody(current, 0);
swipe(deck, stepProject);
$$('[data-project]').forEach(button => button.onclick = () => {
  homeOrigin = button;
  homeScroll = scrollY;
  returnButton.textContent = '← 返回精选项目';
  current = Number(button.dataset.project);
  if (deck.children.length) selectProject(current);
  showPage('projects');
  deck.children[current].focus({ preventScroll: true });
  deck.scrollIntoView({ behavior: 'instant', block: 'center' });
});

const tabs = $$('[data-honor-tab]');
const track = $('.honor-track');
let category = 0;
let firstHonor = 0;
function renderHonors(direction = 0) {
  const list = honors[tabs[category].dataset.honorTab];
  const count = small.matches ? 1 : 3;
  firstHonor = wrap(firstHonor + direction, list.length);
  track.replaceChildren();
  for (let i = 0; i < count; i++) {
    const position = wrap(firstHonor + i, list.length);
    const card = document.createElement('article');
    card.className = 'honor-card';
    card.style.setProperty('--tilt', (count === 1 ? 0 : i % 2 ? 2 : -2) + 'deg');
    const badge = document.createElement('span');
    badge.className = 'honor-card__number';
    badge.textContent = number(position);
    const caption = document.createElement('p');
    caption.textContent = list[position];
    card.append(badge, caption);
    track.append(card);
    enter(card, direction * 45, direction ? 0 : 14, direction ? 0 : i * 60);
  }
}
function switchTab(index) {
  category = wrap(index, tabs.length);
  firstHonor = 0;
  $('.honors-tabs').style.setProperty('--index', category);
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === category));
    tab.tabIndex = i === category ? 0 : -1;
  });
  renderHonors();
}
tabs.forEach((tab, index) => tab.onclick = () => switchTab(index));
$('.honor-prev').onclick = () => renderHonors(-1);
$('.honor-next').onclick = () => renderHonors(1);
swipe(track, renderHonors);
small.addEventListener('change', () => renderHonors());
switchTab(0);

document.addEventListener('keydown', event => {
  if (videoDialog.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'Escape' && homeOrigin) return returnButton.click();
  const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
  if (!step) return;
  if (event.target.closest('.honors-tabs')) {
    switchTab(category + step);
    tabs[category].focus();
  } else if (event.target.closest('.honors-carousel')) {
    renderHonors(step);
  } else if (page === 'projects') {
    stepProject(step);
  } else return;
  event.preventDefault();
});

const errorMessage = $('.video-error');
let launcher;
function openVideo(button) {
  launcher = button;
  const video = videos[button.dataset.video];
  $('#video-title').textContent = video.title;
  errorMessage.hidden = true;
  videoPlayer.src = video.src;
  videoDialog.showModal();
  videoPlayer.play().catch(() => { /* Native controls remain available. */ });
}
function closeVideo() {
  if (!videoDialog.open || videoDialog.classList.contains('closing')) return;
  videoPlayer.pause();
  videoDialog.classList.add('closing');
  const finish = () => {
    videoDialog.close();
    videoDialog.classList.remove('closing');
    videoPlayer.removeAttribute('src');
    videoPlayer.load();
    launcher?.focus({ preventScroll: true });
  };
  if (reduce.matches) finish();
  else setTimeout(finish, 180);
}
videoPlayer.addEventListener('error', () => {
  if (videoDialog.open && videoPlayer.hasAttribute('src')) errorMessage.hidden = false;
});
$$('[data-video]').forEach(button => button.onclick = () => openVideo(button));
$('.video-close').onclick = closeVideo;
videoDialog.addEventListener('click', event => { if (event.target === videoDialog) closeVideo(); });
videoDialog.addEventListener('cancel', event => { event.preventDefault(); closeVideo(); });
syncScroll();
