import fs from 'fs';
import { getIconData, iconToSVG } from '@iconify/utils';
const ph = JSON.parse(fs.readFileSync('node_modules/@iconify-json/ph/icons.json','utf8'));
const want = ['coins-fill','magnifying-glass-fill','gavel-fill','megaphone-simple-fill','seal-check-fill','ruler-fill','users-three-fill','map-pin-fill','stack-fill','images-fill','folder-open-fill','list-magnifying-glass-fill','list-checks-fill','bookmark-simple-fill','chat-circle-dots-fill','prohibit-fill','seal-warning-fill','hand-coins-fill','coin-vertical-fill','currency-dollar-fill','trophy-fill','gauge-fill','check-fill','target-fill','magnifying-glass-bold','coins-duotone','seal-check-duotone','ruler-duotone','users-three-duotone','map-pin-duotone','images-duotone','folder-open-duotone','list-checks-duotone','megaphone-simple-duotone','handshake-fill','warning-fill','cursor-click-fill','chart-line-up-fill','crown-simple-fill'];
const out = {}; const missing=[];
for (const n of want) {
  const d = getIconData(ph, n);
  if (!d) { missing.push(n); continue; }
  const r = iconToSVG(d, { height: 'unset' });
  const attrs = Object.entries(r.attributes).map(([k,v])=>`${k}="${v}"`).join(' ');
  out[n] = `<svg xmlns="http://www.w3.org/2000/svg" ${attrs.replace(/width="[^"]*"/,'width="100%"').replace(/height="[^"]*"/,'height="100%"')} fill="currentColor">${r.body}</svg>`;
}
fs.writeFileSync('icons.js', 'const ICONS=' + JSON.stringify(out) + ';\n');
console.log('ok', Object.keys(out).length, 'missing', missing.join(','));
