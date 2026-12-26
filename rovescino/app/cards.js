// Carte in stile piacentino disegnate in SVG (figure a due teste). cartaSVG(c) -> stringa.
(function (root) {
  const N = '#1d1a16', RO = '#c8281e', GI = '#f2b81f', BL = '#1f5fa8', VE = '#2c8a45', PE = '#f6d3b0', BI = '#fffdf5';
  const g = (x, y, k, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;

  // Semi centrati in 0,0 in un riquadro di circa 30x34
  const coppa = `<path d="M-13-13H13Q13 3 3 6V10H9V15H-9V10H-3V6Q-13 3-13-13Z" fill="${GI}"/>
<path d="M-12-6H12Q11 0 7 3H-7Q-11 0-12-6Z" fill="${RO}"/><ellipse cy="-13" rx="13" ry="3.6" fill="${BL}"/>
<path d="M-7 12.500H7M-4-2 0-5 4-2 0 1Z" fill="${GI}"/><path d="M-9 10H9V15H-9Z" fill="${RO}"/>`;
  const petali = (n, r1, r2, w, f) => Array.from({ length: n }, (_, i) =>
    `<path transform="rotate(${i * 360 / n})" d="M0 ${-r2}L${w} ${-r1}H${-w}Z" fill="${f}"/>`).join('');
  const denaro = `<circle r="15.500" fill="${GI}"/><circle r="12.500" fill="${BI}"/>${petali(8, 5, 12, 3.2, RO)}
<g transform="rotate(22.500)">${petali(8, 5, 11, 2.2, BL)}</g><circle r="5.500" fill="${GI}"/><circle r="2.200" fill="${RO}"/>`;
  const spada = `<path d="M-3.500 5V-12L0-18 3.500-12V5Z" fill="${BL}"/><path d="M0 4V-14" stroke="#fff"/>
<path d="M-10 4H10V8H-10Z" fill="${GI}"/><path d="M-2.200 8H2.200V14H-2.200Z" fill="${RO}"/><circle cy="15.500" r="2.800" fill="${GI}"/>`;
  const bastone = `<path d="M-3 17-4.500 6-6.500 3-4.500 0-5-7Q-6-17 0-18 6-17 5-7L4.500-4 7-1 4.500 2 3 17Z" fill="${VE}"/>
<path d="M-3.600 11H3.600L3 17H-3Z" fill="${RO}"/><circle cx="-1" cy="-10" r="2" fill="${GI}"/><circle cx="1" cy="-3" r="1.800" fill="${GI}"/><circle cx="-1" cy="5" r="1.600" fill="${GI}"/>`;
  const S = [coppa, denaro, spada, bastone];

  // Disposizione dei semi per 2..7
  const X1 = 31, X2 = 71;
  const POSTI = {
    2: [[51, 50], [51, 134]],
    3: [[51, 36], [51, 92], [51, 148]],
    4: [[X1, 46], [X2, 46], [X1, 138], [X2, 138]],
    5: [[X1, 40], [X2, 40], [51, 92], [X1, 144], [X2, 144]],
    6: [[X1, 38], [X2, 38], [X1, 92], [X2, 92], [X1, 146], [X2, 146]],
    7: [[X1, 38], [X2, 38], [51, 65], [X1, 95], [X2, 95], [X1, 148], [X2, 148]]
  };
  const SCALA = { 2: 1.7, 3: 1.35, 4: 1.2, 5: 1.12, 6: 1.12, 7: 1.0 };

  const aquila = `<path d="M50 34Q42 30 40 38L33 41 41 45Q42 52 36 56 20 40 10 46 16 52 12 58 18 62 14 70 20 73 18 82 25 83 25 92 32 90 36 98L34 128 26 140H40L44 130 50 156 56 130 60 140H74L66 128 64 98Q68 90 75 92 75 83 82 82 80 73 86 70 82 62 88 58 84 52 90 46 80 40 64 56 58 52 59 44 60 34 50 34Z" fill="${N}"/>
<path d="M38 14 43 22 50 11 57 22 62 14V29H38Z" fill="${GI}"/><path d="M38 25H62V29H38Z" fill="${RO}"/><circle cx="46" cy="39" r="1.700" fill="${GI}"/>
<path d="M20 52 30 62M20 64 30 72M80 52 70 62M80 64 70 72M44 138 50 150 56 138" stroke="${GI}" stroke-width="2" fill="none"/>`;
  const foglie = c => `<path d="M22 150Q50 118 78 150M22 40Q50 66 78 40" fill="none" stroke="${VE}" stroke-width="4"/>` +
    [[22, 150], [36, 136], [64, 136], [78, 150], [22, 40], [36, 52], [64, 52], [78, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('');

  function asso(s) {
    if (s === 1) return aquila + g(50, 92, 1.45, denaro);
    if (s === 0) return foglie(RO) + g(50, 95, 2.7, coppa);
    if (s === 2) return foglie(GI) + g(50, 92, 3.3, spada);
    return foglie(RO) + g(50, 92, 3.3, bastone);
  }

  const viso = (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="${PE}"/><path d="M${x - 4} ${y - 2}h2.500M${x + 2} ${y - 2}h2.500M${x} ${y - 1}v3.500M${x - 3} ${y + 5}h6" stroke-width="1.300" fill="none"/>`;
  const VESTI = [[RO, BL, GI], [BL, RO, GI], [VE, RO, GI], [GI, VE, RO]];
  function mezza(s, v) {
    const [a, b, c] = VESTI[s];
    const arma = k => g(23, 60, k, S[s]);
    if (v === 8) return `<path d="M28 92Q30 56 46 48H64Q80 54 82 92Z" fill="${a}"/>
<path d="M48 48 55 60 62 48 60 92H50Z" fill="${c}"/><path d="M36 60V92M74 60V92" stroke="${b}" stroke-width="5"/>
<path d="M44 30Q42 46 48 45H62Q68 46 66 30Z" fill="#8a5426"/>${viso(55, 34)}
<path d="M42 28Q44 14 58 16 70 18 69 28Z" fill="${b}"/><path d="M40 26H71V30H40Z" fill="${c}"/><path d="M66 20Q80 4 86 14 80 22 68 25Z" fill="${BI}"/>
<path d="M40 60Q32 76 24 74L23 67Q30 66 36 54Z" fill="${b}"/>${arma(1.1)}<circle cx="25" cy="72" r="4" fill="${PE}"/>`;
    if (v === 9) return `<path d="M44 92Q44 56 54 49H70Q86 56 88 92Z" fill="${a}"/><path d="M57 49 62 60 68 49V92H58Z" fill="${c}"/><path d="M80 62V92" stroke="${b}" stroke-width="5"/>
<path d="M53 32Q51 47 56 46H69Q74 47 72 32Z" fill="#5d3a1c"/>${viso(62, 35)}<path d="M50 29 54 17H71L75 29Z" fill="${b}"/><path d="M47 27H78V31H47Z" fill="${c}"/>
<path d="M22 92Q36 84 32 76L18 82Q11 82 12 75L28 56 30 47 36 53Q54 58 58 92Z" fill="${s % 2 ? '#fff' : '#a9672f'}"/>
<path d="M37 54Q50 62 53 90" stroke="${N}" stroke-width="4" fill="none" stroke-dasharray="3 1.500"/><path d="M17 72 25 80 38 68M31 74Q44 78 50 72" stroke="${RO}" stroke-width="2.400" fill="none"/><circle cx="29" cy="63" r="1.600" fill="${N}"/>
${g(22, 34, .95, S[s])}`;
    return `<path d="M24 92Q24 58 44 49H66Q86 58 88 92Z" fill="${a}"/><path d="M40 51Q55 64 70 51L76 60Q55 78 34 60Z" fill="${BI}"/>
<path d="M44 62v4M52 65v4M60 65v4M67 61v4" stroke-width="2"/><path d="M50 71H60V92H50Z" fill="${c}"/><path d="M34 70V92M78 70V92" stroke="${b}" stroke-width="5"/>
<path d="M43 30Q40 48 47 48H63Q70 48 67 30Z" fill="#cfc8ba"/>${viso(55, 34)}<path d="M46 37Q46 54 55 56 64 54 64 37 60 42 55 40 50 42 46 37Z" fill="#cfc8ba"/><path d="M52 44h6" stroke="${RO}"/>
<path d="M41 27 38 9 47 17 55 6 63 17 72 9 69 27Z" fill="${GI}"/><path d="M41 23H69V28H41Z" fill="${RO}"/><circle cx="55" cy="18" r="2" fill="${BL}"/>
${arma(1.1)}<circle cx="25" cy="73" r="4" fill="${PE}"/>`;
  }
  function figura(s, v) {
    const m = mezza(s, v);
    return m + `<g transform="rotate(180 50 92)">${m}</g><path d="M6 92H94" stroke="${GI}" stroke-width="4"/><path d="M6 89.500H94M6 94.500H94"/>`;
  }

  const memo = {};
  function cartaSVG(c) {
    if (memo[c]) return memo[c];
    const s = Math.floor(c / 10), v = c % 10 + 1;
    const corpo = v === 1 ? asso(s) : v > 7 ? figura(s, v)
      : POSTI[v].map(([x, y]) => g(x, y, SCALA[v], S[s], y > 100 && s !== 1 ? 180 : 0)).join('');
    const ind = `<text x="5" y="17" font-family="Georgia,serif" font-weight="700" font-size="15" fill="${N}" stroke="#fffdf5" stroke-width="3" paint-order="stroke">${v === 1 ? 'A' : v}</text>`;
    return memo[c] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 184"><rect width="100" height="184" rx="6" fill="${BI}"/><g stroke="${N}" stroke-width="1.100" stroke-linejoin="round">${corpo}</g><rect x="3" y="3" width="94" height="178" rx="4" fill="none" stroke="${N}" stroke-width=".8"/>${ind}</svg>`;
  }
  root.cartaSVG = cartaSVG;
})(typeof window === 'undefined' ? module.exports : window);
