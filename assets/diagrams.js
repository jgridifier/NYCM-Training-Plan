// Form diagrams: consistent pictogram figures (side view facing right unless noted).
// Solid figure = finish position, faint figure = start position, blue = working muscle / movement path.

const P = (pts, c = "bd") => `<polyline class="${c}" points="${pts}"/>`;
const Hd = (x, y) => `<circle class="hd" cx="${x}" cy="${y}" r="8.5"/>`;
const G = (s) => `<g class="gh">${s}</g>`;
const Floor = (y = 136, x1 = 20, x2 = 220) => `<line class="fl" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
const Pad = (x, y, w, h) => `<rect class="pad" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
const Dot = (x, y, r = 6) => `<circle class="hif" cx="${x}" cy="${y}" r="${r}"/>`;
const Lbl = (x, y, t, a = "middle") => `<text class="lbl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

function head(x0, y0, x1, y1) {
  const a = Math.atan2(y1 - y0, x1 - x0), s = 7, w = 4.5;
  const bx = x1 - s * Math.cos(a), by = y1 - s * Math.sin(a);
  const px = -Math.sin(a) * w, py = Math.cos(a) * w;
  return `<polygon class="ar" points="${x1},${y1} ${bx + px},${by + py} ${bx - px},${by - py}"/>`;
}
// straight arrow
const Arw = (x0, y0, x1, y1) => `<line class="mv" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>` + head(x0, y0, x1, y1);
// curved arrow (quadratic)
const Crv = (x0, y0, cx, cy, x1, y1) => `<path class="mv dash" d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}"/>` + head(cx, cy, x1, y1);

// dumbbell centred on (x,y); vertical=true for front-view hands
function Db(x, y, vertical = false) {
  return vertical
    ? `<line class="eq" x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}"/><rect class="eqf" x="${x - 5}" y="${y - 10}" width="10" height="5" rx="1.5"/><rect class="eqf" x="${x - 5}" y="${y + 5}" width="10" height="5" rx="1.5"/>`
    : `<line class="eq" x1="${x - 8}" y1="${y}" x2="${x + 8}" y2="${y}"/><rect class="eqf" x="${x - 11}" y="${y - 5}" width="5" height="10" rx="1.5"/><rect class="eqf" x="${x + 6}" y="${y - 5}" width="5" height="10" rx="1.5"/>`;
}
const Plate = (x, y, r = 13) => `<circle class="plate" cx="${x}" cy="${y}" r="${r}"/><circle class="eqf" cx="${x}" cy="${y}" r="2.5"/>`;

// Front-view torso (trapezoid)
const FTorso = (cx, top, bot, wTop = 18, wBot = 10) =>
  `<polygon class="tf" points="${cx - wTop},${top} ${cx + wTop},${top} ${cx + wBot},${bot} ${cx - wBot},${bot}"/>`;

const DIAGRAMS = {
  widePullup: {
    cap: "Wide overhand grip (~1.5× shoulders) · elbows drive to ribs",
    body: `
      <line class="eq" x1="28" y1="18" x2="212" y2="18"/>
      ${G(P("66,18 102,74") + P("174,18 138,74") + Hd(120, 60))}
      ${P("66,18 80,58 102,50")}${P("174,18 160,58 138,50")}
      ${FTorso(120, 48, 94)}
      <polygon class="hif o" points="105,54 135,54 127,82 113,82"/>
      ${P("114,94 111,118 113,140")}${P("126,94 129,118 127,140")}
      ${Hd(120, 34)}
      ${Arw(200, 110, 200, 64)}
      <line class="dim" x1="66" y1="8" x2="174" y2="8"/>${Lbl(120, 6, "1.5× SHOULDER")}`,
  },
  neutralPullup: {
    cap: "Palms facing in · elbows forward · chest to handles",
    body: `
      <line class="eq" x1="40" y1="20" x2="200" y2="20"/>
      <circle class="eqf" cx="130" cy="20" r="4"/>
      ${G(P("130,22 126,66", "bd") + P("126,66 122,110", "bd tr") + Hd(122, 52))}
      ${P("108,74 110,100 100,124 106,128", "bd far")}
      ${P("112,32 108,76", "bd tr")}
      <line class="hi tr" x1="112" y1="36" x2="110" y2="56"/>
      ${P("108,76 114,100 102,124 108,128")}
      ${P("130,22 126,44 112,32")}
      ${Hd(108, 16)}
      ${Arw(160, 112, 160, 66)}`,
  },
  inclinePress: {
    cap: "30° bench · forearms vertical · press over upper chest",
    body: `
      ${Floor()}
      <line class="eq thin" x1="88" y1="112" x2="88" y2="136"/><line class="eq thin" x1="156" y1="88" x2="156" y2="136"/>
      ${Pad(58, 108, 56, 8)}
      <polygon class="pad" points="110,108 172,72 176,79 114,115"/>
      <path class="dim" d="M136 112 A26 26 0 0 0 133 99"/>${Lbl(148, 108, "30°")}
      ${G(P("160,74 150,92 150,70") + Db(150, 68))}
      ${P("112,102 84,98 80,128 72,132")}
      ${P("114,102 160,74", "bd tr")}
      <line class="hi tr" x1="144" y1="84" x2="158" y2="76"/>
      ${P("160,74 159,52 158,30")}${Db(158, 28)}
      ${Hd(173, 64)}
      ${Arw(186, 70, 186, 30)}`,
  },
  latPulldown: {
    cap: "Full stretch at top · slight lean back · pull to upper chest",
    body: `
      ${Floor()}
      <circle class="ring" cx="122" cy="8" r="5"/>
      <line class="eq thin" x1="122" y1="13" x2="122" y2="60"/>
      ${Pad(88, 100, 46, 8)}<line class="eq thin" x1="110" y1="108" x2="110" y2="136"/>
      <circle class="eqf" cx="146" cy="90" r="5"/>
      ${G(P("106,54 112,32 118,16") + `<line class="eq" x1="106" y1="16" x2="134" y2="16"/>`)}
      ${P("116,96 144,98 146,128 154,132")}
      ${P("116,96 106,54", "bd tr")}
      <line class="hi tr" x1="108" y1="62" x2="112" y2="80"/>
      ${P("106,54 98,76 120,62")}
      <line class="eq" x1="110" y1="60" x2="134" y2="60"/>
      ${Hd(108, 40)}
      ${Arw(150, 22, 150, 54)}`,
  },
  flatPress: {
    cap: "Handles at mid-chest · shoulder blades pinned to pad",
    body: `
      ${Floor()}
      ${Pad(72, 44, 10, 62)}${Pad(72, 100, 52, 8)}
      <line class="eq thin" x1="98" y1="108" x2="98" y2="136"/>
      <line class="eq thin" x1="150" y1="20" x2="150" y2="136"/>
      ${G(P("90,58 82,76 104,66") + `<line class="eq" x1="104" y1="58" x2="104" y2="74"/>`)}
      ${P("90,96 122,98 124,130 132,132")}
      ${P("90,96 90,56", "bd tr")}
      <line class="hi tr" x1="90" y1="60" x2="90" y2="74"/>
      ${P("90,58 113,62 136,62")}
      <line class="eq" x1="136" y1="54" x2="136" y2="70"/>
      <line class="eq thin" x1="136" y1="62" x2="150" y2="30"/>
      ${Hd(93, 42)}
      ${Arw(108, 84, 140, 84)}`,
  },
  lateralRaise: {
    cap: "Front view · ~30° forward (scapular plane) · lead with elbows",
    body: `
      ${Floor()}
      ${G(P("102,46 96,70 95,92") + P("138,46 144,70 145,92") + Db(95, 96, true) + Db(145, 96, true))}
      ${FTorso(120, 42, 84)}
      ${P("114,84 112,134")}${P("126,84 128,134")}
      ${P("102,46 79,50 57,54")}${P("138,46 161,50 183,54")}
      ${Db(55, 54, true)}${Db(185, 54, true)}
      ${Dot(103, 46)}${Dot(137, 46)}
      ${Hd(120, 27)}
      ${Crv(90, 100, 58, 94, 54, 68)}${Crv(150, 100, 182, 94, 186, 68)}`,
  },
  overheadTri: {
    cap: "Elbows high by ears · forearms fold behind head for long-head stretch",
    body: `
      ${Floor()}
      <circle class="ring" cx="44" cy="28" r="5"/>
      ${G(P("138,24 118,36") + `<line class="eq thin" x1="118" y1="36" x2="48" y2="28"/>`)}
      ${P("112,90 98,112 88,132 96,136", "bd far")}
      ${P("112,90 128,112 132,136 142,136")}
      ${P("112,90 124,46", "bd tr")}
      ${P("124,46 138,24", "bd hi")}${P("138,24 154,8")}
      <line class="eq thin" x1="154" y1="8" x2="48" y2="28"/>
      ${Hd(132, 36)}
      ${Crv(116, 40, 136, 52, 160, 14)}`,
  },
  rdl: {
    cap: "Soft knees · push hips back · bar skims thighs & shins",
    body: `
      ${Floor()}
      ${G(P("118,82 121,108 120,134") + P("118,82 120,38", "bd tr") + P("120,40 122,84") + Hd(122, 24))}
      ${P("94,78 118,106 120,134 130,136", "bd")}
      <line class="hi" x1="96" y1="80" x2="114" y2="101"/>
      ${P("94,78 132,58", "bd tr")}
      ${P("132,58 129,82 126,104")}
      ${Plate(126, 110)}
      ${Hd(144, 52)}
      ${Arw(90, 66, 64, 66)}
      <line class="dim" x1="128" y1="70" x2="128" y2="96"/>`,
  },
  splitSquat: {
    cap: "Rear foot on bench · slight forward lean · drive through front foot",
    body: `
      ${Floor()}
      ${Pad(32, 96, 46, 10)}<line class="eq thin" x1="55" y1="106" x2="55" y2="136"/>
      ${P("104,92 92,124 70,96 58,94", "bd far")}
      ${P("104,92 134,100 136,134 146,136")}
      <line class="hi" x1="106" y1="93" x2="130" y2="99"/>
      ${P("104,92 118,50", "bd tr")}
      ${P("118,50 116,74 116,94")}${Db(116, 98)}
      ${Hd(122, 36)}
      ${Arw(162, 108, 162, 74)}`,
  },
  legCurl: {
    cap: "Knee lined up with pivot · thigh locked · 2–3 s lowering",
    body: `
      ${Floor()}
      ${Pad(62, 40, 10, 66)}${Pad(64, 102, 62, 8)}
      <line class="eq thin" x1="96" y1="110" x2="96" y2="136"/>
      ${G(P("120,98 154,98") + `<circle class="eqf" cx="156" cy="106" r="5"/>`)}
      ${P("82,96 120,96", "bd")}
      <line class="hi" x1="84" y1="96" x2="116" y2="96"/>
      <rect class="eqf" x="104" y="84" width="18" height="6" rx="3"/>
      ${P("120,96 110,128 118,132")}
      <circle class="eqf" cx="104" cy="130" r="5"/>
      ${P("82,96 76,54", "bd tr")}${P("76,56 84,76 100,88")}
      ${Hd(78, 40)}<circle class="ring" cx="120" cy="96" r="3"/>
      ${Crv(162, 110, 156, 136, 116, 140)}`,
  },
  calfRaise: {
    cap: "Balls of feet on edge · 2 s pause in the bottom stretch",
    body: `
      ${Floor()}
      ${Pad(116, 112, 60, 24)}
      ${G(P("114,98 112,122 126,113"))}
      ${P("112,52 114,76 112,100 126,112")}
      <line class="hi" x1="114" y1="78" x2="112" y2="98"/>
      ${P("112,52 112,22", "bd tr")}${P("112,24 116,40 118,56")}
      ${Hd(113, 10)}
      <line class="mv" x1="90" y1="96" x2="90" y2="124"/>${head(90, 110, 90, 90)}${head(90, 110, 90, 130)}`,
  },
  hangingLegRaise: {
    cap: "Curl pelvis toward ribs · no swing · lower under control",
    body: `
      <line class="eq" x1="60" y1="12" x2="180" y2="12"/>
      ${G(P("108,96 108,120 108,144"))}
      ${P("110,14 108,56")}
      ${P("108,56 110,96", "bd tr")}
      <line class="hi tr" x1="109" y1="74" x2="110" y2="94"/>
      ${P("110,96 140,88 166,78 172,70")}
      ${Hd(118, 46)}
      ${Crv(116, 146, 166, 138, 176, 88)}`,
  },
  ohp: {
    cap: "Bench ~80° · elbows slightly forward · press from ear level",
    body: `
      ${Floor()}
      <polygon class="pad" points="78,104 88,34 96,35 86,105"/>${Pad(82, 100, 50, 8)}
      <line class="eq thin" x1="106" y1="108" x2="106" y2="136"/>
      ${G(P("104,52 114,70 114,46") + Db(114, 44))}
      ${P("98,96 130,98 132,130 140,132")}
      ${P("98,96 104,52", "bd tr")}
      ${P("104,52 106,30 108,10")}${Db(108, 8)}
      ${Dot(104, 52)}
      ${Hd(108, 38)}
      ${Arw(136, 52, 136, 14)}`,
  },
  chestRow: {
    cap: "Chest on pad · let shoulder blades reach · row & squeeze",
    body: `
      ${Floor()}
      <polygon class="pad" points="70,110 150,62 154,69 74,117"/>
      <line class="eq thin" x1="90" y1="104" x2="90" y2="136"/><line class="eq thin" x1="138" y1="76" x2="138" y2="136"/>
      ${G(P("142,64 144,88 146,110") + Db(146, 114))}
      ${P("80,98 68,118 56,134 64,138")}
      ${P("80,98 142,62", "bd tr")}
      <line class="hi tr" x1="126" y1="72" x2="140" y2="64"/>
      ${P("142,62 122,56 124,80")}${Db(124, 84)}
      ${Hd(156, 56)}
      ${Arw(166, 112, 166, 76)}`,
  },
  inclineCurl: {
    cap: "45° bench · arms hang behind torso · elbows stay pinned",
    body: `
      ${Floor()}
      <polygon class="pad" points="98,106 58,66 64,60 104,100"/>${Pad(96, 100, 42, 8)}
      <line class="eq thin" x1="112" y1="108" x2="112" y2="136"/>
      ${G(P("72,86 72,108") + Db(72, 112))}
      ${P("102,96 134,98 136,130 144,132")}
      ${P("102,96 72,62", "bd tr")}
      ${P("72,62 72,86", "bd hi")}${P("72,86 90,72")}${Db(92, 70)}
      ${Hd(64, 48)}
      ${Crv(78, 116, 104, 104, 100, 76)}`,
  },
  ropePushdown: {
    cap: "Elbows pinned to sides · split the rope at lockout",
    body: `
      ${Floor()}
      <line class="eq thin" x1="172" y1="6" x2="172" y2="136"/><circle class="ring" cx="166" cy="12" r="5"/>
      ${G(P("118,70 138,60") + `<line class="eq thin" x1="138" y1="60" x2="164" y2="14"/>`)}
      ${P("110,88 104,112 100,134 108,136", "bd far")}
      ${P("110,88 114,112 112,136 122,136")}
      ${P("110,88 118,46", "bd tr")}
      ${P("118,46 118,70", "bd hi")}${P("118,70 124,92")}
      <line class="eq thin" x1="124" y1="92" x2="164" y2="14"/>
      <polyline class="eq thin" points="118,100 124,92 130,100"/>
      ${Hd(124, 32)}
      ${Crv(142, 66, 144, 86, 132, 98)}`,
  },
  squat: {
    cap: "Bar over mid-foot · brace · heels elevated helps long femurs",
    body: `
      ${Floor()}
      ${G(P("126,134 126,106 124,74", "bd") + P("124,74 128,32", "bd tr") + Hd(134, 16))}
      ${P("106,102 142,98 126,132 136,136")}
      <line class="hi" x1="108" y1="102" x2="138" y2="98"/>
      ${P("106,102 132,60", "bd tr")}
      ${Plate(124, 68, 9)}
      ${Hd(144, 46)}
      <line class="dim" x1="128" y1="40" x2="128" y2="132"/>`,
  },
  hipThrust: {
    cap: "Shins vertical at top · ribs down · 1 s squeeze at lockout",
    body: `
      ${Floor()}
      ${Pad(30, 98, 50, 14)}<line class="eq thin" x1="55" y1="112" x2="55" y2="136"/>
      ${G(P("82,96 112,122", "bd tr") + P("112,122 156,100"))}
      ${P("82,96 124,96", "bd tr")}
      ${P("124,96 156,98 156,134 166,136")}
      ${Dot(122, 100, 8)}
      ${Plate(124, 82, 12)}
      ${Hd(70, 90)}
      ${Arw(102, 128, 102, 106)}`,
  },
  walkingLunge: {
    cap: "Long stride · torso tall · back knee hovers above floor",
    body: `
      ${Floor()}
      ${P("116,100 104,130 78,128 70,136", "bd far")}
      ${P("116,100 148,102 150,134 160,136")}
      <line class="hi" x1="118" y1="100" x2="144" y2="102"/>
      ${P("116,100 118,56", "bd tr")}
      ${P("118,56 118,78 118,98")}${Db(118, 102)}
      ${Hd(120, 42)}
      ${Arw(140, 30, 184, 30)}`,
  },
  cableFly: {
    cap: "Seated, slight elbow bend · hug forward · 2 s stretch at the open position",
    body: `
      ${Floor()}
      <line class="eq thin" x1="26" y1="30" x2="26" y2="136"/><line class="eq thin" x1="214" y1="30" x2="214" y2="136"/>
      <circle class="ring" cx="26" cy="64" r="4"/><circle class="ring" cx="214" cy="64" r="4"/>
      ${Pad(96, 102, 48, 8)}
      ${P("110,110 108,134")}${P("130,110 132,134")}
      ${G(P("102,60 70,62 46,66") + P("138,60 170,62 194,66") + Db(46, 66, true) + Db(194, 66, true))}
      ${FTorso(120, 46, 100, 18, 12)}
      <polygon class="hif o" points="104,52 136,52 132,70 108,70"/>
      ${P("102,56 110,74 118,88")}${P("138,56 130,74 122,88")}
      <line class="eq thin" x1="26" y1="64" x2="118" y2="88"/><line class="eq thin" x1="214" y1="64" x2="122" y2="88"/>
      ${Hd(120, 30)}
      ${Crv(66, 80, 84, 96, 100, 96)}${Crv(174, 80, 156, 96, 140, 96)}`,
  },
  skullCrusher: {
    cap: "Upper arms fixed · lower the bar toward forehead · extend to lockout",
    body: `
      ${Floor()}
      ${Pad(44, 100, 120, 9)}<line class="eq thin" x1="62" y1="109" x2="62" y2="136"/><line class="eq thin" x1="148" y1="109" x2="148" y2="136"/>
      ${G(P("78,50 54,66") + `<line class="eq" x1="54" y1="56" x2="54" y2="76"/>`)}
      ${P("124,94 150,86 158,112 160,134")}
      ${P("66,94 124,94", "bd tr")}
      <line class="hi" x1="98" y1="94" x2="122" y2="94"/>
      ${P("80,92 80,52", "bd tr")}
      ${P("80,52 80,22", "bd hi")}
      <line class="eq" x1="70" y1="20" x2="90" y2="20"/><rect class="eqf" x="66" y="14" width="5" height="12" rx="1.5"/><rect class="eqf" x="89" y="14" width="5" height="12" rx="1.5"/>
      ${Hd(54, 90)}
      ${Crv(60, 50, 70, 26, 86, 24)}`,
  },
  rearDelt: {
    cap: "Back view · cables crossed · sweep wide, traps relaxed",
    body: `
      ${Floor()}
      <line class="eq thin" x1="26" y1="20" x2="26" y2="136"/><line class="eq thin" x1="214" y1="20" x2="214" y2="136"/>
      <circle class="ring" cx="26" cy="46" r="4"/><circle class="ring" cx="214" cy="46" r="4"/>
      ${G(P("102,46 116,58") + P("138,46 124,58"))}
      <line class="eq thin" x1="56" y1="50" x2="210" y2="46"/>
      <line class="eq thin" x1="184" y1="50" x2="30" y2="46"/>
      ${FTorso(120, 42, 84)}
      ${P("114,84 112,134")}${P("126,84 128,134")}
      ${P("102,46 80,46 56,50")}${P("138,46 160,46 184,50")}
      ${Dot(103, 46)}${Dot(137, 46)}
      ${Hd(120, 27)}
      ${Crv(108, 66, 72, 74, 58, 60)}${Crv(132, 66, 168, 74, 182, 60)}`,
  },
  hammerCurl: {
    cap: "Thumbs-up grip · elbows pinned · smooth full range",
    body: `
      ${Floor()}
      <circle class="ring" cx="172" cy="130" r="5"/>
      ${G(P("118,68 120,90"))}
      ${P("116,86 112,110 110,134 120,136", "bd far")}
      ${P("116,86 118,110 118,136 128,136")}
      ${P("116,86 118,44", "bd tr")}
      ${P("118,46 118,68")}${P("118,68 134,54", "bd hi")}
      <line class="eq thin" x1="134" y1="54" x2="168" y2="128"/>
      <line class="eq" x1="134" y1="48" x2="134" y2="60"/>
      ${Hd(120, 30)}
      ${Crv(126, 94, 144, 86, 140, 62)}`,
  },
};

function getDiagramSVG(type) {
  const d = DIAGRAMS[type] || DIAGRAMS.inclinePress;
  return `<svg viewBox="0 0 240 150" class="diagram" role="img" aria-label="${d.cap}" xmlns="http://www.w3.org/2000/svg">${d.body}</svg><p class="dcap">${d.cap}</p>`;
}
