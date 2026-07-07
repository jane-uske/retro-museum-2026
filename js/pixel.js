/* 像素图标渲染:字符画 → SVG(crispEdges),不依赖任何外部资源 */

const PIXEL_MAPS = {
  phone: {
    pal: { '#': '#3d4f6e', g: '#0e2a18', G: '#7dd87d', r: '#ff5252', b: '#16233b' },
    map: [
      '............',
      '.##########.',
      '.#bbbbbbbb#.',
      '.#bgggggrb#.',
      '.#bggggggb#.',
      '.#bgGGgggb#.',
      '.#bgggggGb#.',
      '.#bggGgggb#.',
      '.#bggggggb#.',
      '.#bggggggb#.',
      '.#bbbbbbbb#.',
      '.#bbb##bbb#.',
      '.##########.',
      '............',
    ],
  },
  bowl: {
    pal: { '#': '#8a6a3b', w: '#ffd98a', s: '#dce8f2', b: '#5c4527' },
    map: [
      '.....s......',
      '...s...s....',
      '.....s......',
      '....####....',
      '...#....#...',
      '.##########.',
      '.#wwwwwwww#.',
      '.##########.',
      '..#bbbbbb#..',
      '..#bbbbbb#..',
      '...######...',
      '............',
    ],
  },
  chat: {
    pal: { '#': '#4a9aa8', o: '#dce8f2', b: '#123240' },
    map: [
      '............',
      '..########..',
      '.#bbbbbbbb#.',
      '.#boboboob#.',
      '.#bbbbbbbb#.',
      '.#boobobbb#.',
      '.#bbbbbbbb#.',
      '..########..',
      '....##......',
      '...#........',
      '............',
      '............',
    ],
  },
  work: {
    pal: { '#': '#7a5a2e', b: '#3b2c17', w: '#ffd98a' },
    map: [
      '............',
      '....####....',
      '...#....#...',
      '.##########.',
      '.#bbbbbbbb#.',
      '.#bb#ww#bb#.',
      '.#bb#ww#bb#.',
      '.#bbbbbbbb#.',
      '.##########.',
      '............',
      '............',
      '............',
    ],
  },
  robot: {
    pal: { '#': '#5c7a9e', G: '#7de8ff', b: '#14273f', m: '#dce8f2' },
    map: [
      '.....##.....',
      '.....##.....',
      '..########..',
      '.#bbbbbbbb#.',
      '.#bGGbbGGb#.',
      '.#bbbbbbbb#.',
      '.#bbmmmmbb#.',
      '.#bbbbbbbb#.',
      '..########..',
      '...#....#...',
      '............',
      '............',
    ],
  },
  folder: {
    pal: { '#': '#8a8f4a', b: '#2e3218', L: '#ffd98a', r: '#ff5252' },
    map: [
      '............',
      '.#####......',
      '.#bbb######.',
      '.##########.',
      '.#bbbbbbbb#.',
      '.#bbLLLLbb#.',
      '.#bbLbbLbb#.',
      '.#bbLLLLbb#.',
      '.#bbbLLbbb#.',
      '.##########.',
      '............',
      '............',
    ],
  },
  arch: {
    pal: { '#': '#5c6f8e', w: '#ffd98a', b: '#101b2e' },
    map: [
      '............',
      '....####....',
      '..##wwww##..',
      '.#wwwwwwww#.',
      '.#wwwwwwww#.',
      '.#wwbwwbww#.',
      '.#wwwwwwww#.',
      '.#wwwwwwww#.',
      '.#wwwwwwww#.',
      '.##########.',
      '............',
      '............',
    ],
  },
  cal: {
    pal: { '#': '#5c7a9e', b: '#14273f', w: '#dce8f2', r: '#ff5252' },
    map: [
      '............',
      '..#..#..#...',
      '.##########.',
      '.#rrrrrrrr#.',
      '.##########.',
      '.#bwbwbwbb#.',
      '.#bbbbbbbb#.',
      '.#bwbrbwbb#.',
      '.#bbbbbbbb#.',
      '.##########.',
      '............',
      '............',
    ],
  },
  mag: {
    pal: { '#': '#5c7a9e', g: '#183028', G: '#7dd87d' },
    map: [
      '............',
      '...####.....',
      '..#gggg#....',
      '.#ggGGgg#...',
      '.#ggGggg#...',
      '.#gggggg#...',
      '..#gggg#....',
      '...####.....',
      '.....##.....',
      '......##....',
      '.......##...',
      '............',
    ],
  },
  coin: {
    pal: { '#': '#8a6a3b', w: '#ffd98a', b: '#5c4527' },
    map: [
      '............',
      '....####....',
      '..##wwww##..',
      '.#wwwbbwww#.',
      '.#wwbwwbww#.',
      '.#wwwbbwww#.',
      '..##wwww##..',
      '....####....',
      '............',
      '............',
      '............',
      '............',
    ],
  },
  pen: {
    pal: { '#': '#8a8f4a', p: '#f5ecc9', b: '#2e3218' },
    map: [
      '............',
      '.########...',
      '.#pppppp#...',
      '.#pbbbpp#...',
      '.#pppppp#...',
      '.#pbbbbp#...',
      '.#pppppp#...',
      '.#pbbppp#...',
      '.#pppppp#...',
      '.########...',
      '............',
      '............',
    ],
  },
  doc: {
    pal: { '#': '#5c7a9e', p: '#dce8f2', b: '#14273f' },
    map: [
      '............',
      '..######....',
      '..#pppp##...',
      '..#ppppp#...',
      '..#pbbbp#...',
      '..#ppppp#...',
      '..#pbbpp#...',
      '..#ppppp#...',
      '..#pbbbp#...',
      '..#######...',
      '............',
      '............',
    ],
  },
  code: {
    pal: { '#': '#3d4f6e', g: '#0e2a18', G: '#7dd87d' },
    map: [
      '............',
      '.##########.',
      '.#gggggggg#.',
      '.#gGGgggGg#.',
      '.#ggGGgggg#.',
      '.#gGGggGGg#.',
      '.#gggggggg#.',
      '.##########.',
      '....#..#....',
      '..########..',
      '............',
      '............',
    ],
  },
  spark: {
    pal: { w: '#ffd98a', o: '#ffb64d' },
    map: [
      '........',
      '...w....',
      '..www...',
      '.wwoww..',
      '..www...',
      '...w....',
      '........',
      '........',
    ],
  },
};

function pixelSVG(name, size) {
  const def = PIXEL_MAPS[name];
  if (!def) return '';
  const rows = def.map;
  const w = Math.max(...rows.map(r => r.length));
  const h = rows.length;
  // 校验字符画行宽,若不齐在控制台警告(QA 用)
  rows.forEach((r, i) => {
    if (r.length !== w) console.warn(`[pixel] map "${name}" row ${i} width ${r.length} != ${w}`);
  });
  let rects = '';
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      const c = rows[y][x];
      const color = def.pal[c];
      if (color) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`;
    }
  }
  return `<svg class="px-icon" viewBox="0 0 ${w} ${h}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

/* 手机屏幕里的小 App 图标(8×8) */
const APP_ICONS = [
  { name: '外卖', pal: { a: '#e8a13b' } },
  { name: '聊天', pal: { a: '#4a9aa8' } },
  { name: '相机', pal: { a: '#8a8f9e' } },
  { name: '日历', pal: { a: '#c95f5f' } },
  { name: '词典', pal: { a: '#7a9e5c' } },
  { name: '萤火', pal: { a: '#ffd98a' } },
];

function appGridHTML() {
  return APP_ICONS.map(a =>
    `<div class="app-cell"><span class="app-dot" style="background:${a.pal.a}"></span><label>${a.name}</label></div>`
  ).join('');
}
