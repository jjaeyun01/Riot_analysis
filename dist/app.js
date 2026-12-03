const root = document.documentElement;
const themeButton = document.querySelector('.theme');
let theme = root.dataset.theme;
try { theme = localStorage.getItem('ward-theme') || theme; } catch {}
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  root.dataset.theme = theme === 'system' ? (systemTheme.matches ? 'dark' : 'light') : theme;
  themeButton.textContent = root.dataset.theme === 'dark' ? '라이트 모드' : '다크 모드';
}
applyTheme();
systemTheme.addEventListener('change', applyTheme);
themeButton.addEventListener('click', () => {
  theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('ward-theme', theme); } catch {}
  applyTheme();
});
const search = document.querySelector('.search');
if (search) {
  search.addEventListener('submit', event => {
    event.preventDefault();
    const query = new FormData(search).get('player').trim();
    if (!query) return;
    if (/^hide on bush(?:\s*#\s*kr1)?$/i.test(query)) location.href = 'profile.html';
    else document.querySelector('#search-status').textContent = '이 시안에서는 Hide on bush #KR1의 샘플 전적을 볼 수 있어요.';
  });
}
const map = document.querySelector('canvas');
if (map) {
  const ctx = map.getContext('2d');
  const range = document.querySelector('#time');
  const eventList = document.querySelector('#events');
  const timeButtons = document.querySelectorAll('[data-time]');
  const wards = [
    [95, 376, 0, 1282, 'Keria', 2055],
    [200, 287, 0, 1335, 'Faker', 3340],
    [313, 176, 1, 1366, 'Lehends', 2055],
    [361, 135, 1, 1401, 'Canyon', 3340],
    [164, 129, 0, 1428, 'Oner', 3340],
    [138, 191, 1, 1455, 'Kiin', 3363],
    [334, 344, 0, 1485, 'Keria', 2055],
    [405, 243, 1, 1512, 'Lehends', 3340],
  ];
  const wardLabels = { 2055: '제어 와드 설치', 3340: '시야 와드 설치', 3363: '망원 와드 설치' };
  const championTimes = [1260, 1380, 1455, 1530, 1560];
  // Demonstration positions in canvas pixels, one pair per timeline time.
  const champions = [
    [150, 0, [[115, 300], [117, 207], [105, 151], [183, 123], [224, 132]]],
    [64, 0, [[166, 356], [172, 228], [157, 174], [198, 164], [241, 166]]],
    [103, 0, [[203, 306], [206, 212], [186, 192], [237, 185], [260, 207]]],
    [222, 0, [[262, 364], [231, 263], [149, 233], [229, 239], [264, 251]]],
    [412, 0, [[225, 395], [198, 258], [114, 217], [195, 233], [226, 269]]],
    [240, 1, [[185, 97], [213, 118], [181, 98], [229, 97], [272, 94]]],
    [76, 1, [[343, 223], [280, 165], [215, 136], [268, 128], [303, 143]]],
    [268, 1, [[305, 248], [263, 195], [231, 170], [282, 181], [319, 195]]],
    [110, 1, [[376, 288], [306, 236], [236, 210], [293, 224], [337, 232]]],
    [111, 1, [[339, 297], [278, 229], [204, 223], [267, 251], [303, 272]]],
  ];
  const icons = new Map();
  function loadIcon(kind, id) {
    const icon = new Image();
    icon.addEventListener('load', draw);
    icons.set(`${kind}/${id}`, icon);
    icon.src = `assets/minimap/${kind}/${id}.png`;
  }

  function drawIcon(kind, id, x, y, team, size) {
    const icon = icons.get(`${kind}/${id}`);
    const radius = size / 2;
    const circle = kind === 'champion' || team === 0;
    ctx.save();
    ctx.beginPath();
    if (circle) ctx.arc(x, y, radius, 0, Math.PI * 2);
    else ctx.rect(x - radius, y - radius, size, size);
    ctx.fillStyle = '#192526';
    ctx.fill();
    if (icon?.naturalWidth) {
      ctx.save();
      ctx.clip();
      ctx.drawImage(icon, x - radius, y - radius, size, size);
      ctx.restore();
    }
    ctx.strokeStyle = team === 0 ? '#a5d4ff' : '#ffaaa0';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function championPosition(positions, time) {
    const end = championTimes.findIndex(point => point >= time);
    if (end <= 0) return positions[0];
    const start = end - 1;
    const progress = (time - championTimes[start]) / (championTimes[end] - championTimes[start]);
    return positions[start].map((coordinate, axis) =>
      coordinate + (positions[end][axis] - coordinate) * progress);
  }
  const format = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,'0')}`;
  let filter = 'all';
  function draw() {
    const now = +range.value;
    ctx.clearRect(0, 0, map.width, map.height);
    const installed = wards.filter(ward => ward[3] <= now);
    const visible = filter === 'all' ? installed : installed.filter(ward => ward[2] === Number(filter));
    for (const [x, y, team, , , id] of visible) {
      drawIcon('ward', id, x, y, team, 20);
    }
    for (const [id, team, positions] of champions) {
      if (filter !== 'all' && team !== Number(filter)) continue;
      const [x, y] = championPosition(positions, now);
      drawIcon('champion', id, x, y, team, 28);
    }
    document.querySelector('output').textContent=format(now);
    timeButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.time) === now));
    });
    const blue = installed.filter(ward => ward[2] === 0).length;
    const red = installed.length - blue;
    document.querySelector('#blue-count').textContent=blue;
    document.querySelector('#red-count').textContent=red;
    if (document.querySelector('#share-fill')) {
      const share = blue+red ? Math.round(100*blue/(blue+red)) : 0;
      document.querySelector('#share-fill').style.width=share+'%';
      document.querySelector('#blue-share').textContent=share+'%';
      document.querySelector('#red-share').textContent=(blue+red?100-share:0)+'%';
    }
    eventList.innerHTML=visible.slice().reverse().map(([, ,team,t,player,id])=>`<div class="row"><div><strong class="${team?'red':'blue'}">${player}</strong><br><small>${wardLabels[id]}</small></div><time>${format(t)}</time></div>`).join('') || '<p class="muted">이 시점에 표시할 이벤트가 없어요.</p>';
  }
  Object.keys(wardLabels).forEach(id => loadIcon('ward', id));
  champions.forEach(([id]) => loadIcon('champion', id));
  range.addEventListener('input', draw);
  document.querySelectorAll('[data-team]').forEach(button=>button.addEventListener('click',()=>{
    filter=button.dataset.team;
    document.querySelectorAll('[data-team]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    draw();
  }));
  timeButtons.forEach(button=>button.addEventListener('click',()=>{
    range.value=button.dataset.time;
    draw();
  }));
  draw();
}
