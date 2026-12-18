// รูปร่างตัวละครอวกาศแต่ละตัว (SVG หันขวา) แยกชิ้นส่วนที่ขยับได้ด้วย class p-* ให้ pet.js ขยับทีละชิ้น
(() => {
  const O = '#1f2a44'; // สีเส้นขอบ
  const PINK = '#ff6b8b';
  const sw = `stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

  // ตากลมโต: ตาขาว + ลูกตา (ขยับตามของที่มอง) + ประกายสองจุด
  const eye = (cx, cy, r, pr) => `<g class="sb-eye"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${O}" stroke-width="2"/><g class="sb-pupil"><circle cx="${cx + r * .18}" cy="${cy + r * .08}" r="${pr}" fill="${O}"/><circle cx="${cx + r * .18 + pr * .4}" cy="${cy - pr * .4}" r="${pr * .38}" fill="#fff"/><circle cx="${cx + r * .18 - pr * .35}" cy="${cy + pr * .5}" r="${pr * .18}" fill="#fff"/></g></g>`;
  const dotEye = (cx, cy, r) => `<g class="sb-eye"><g class="sb-pupil"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx + r * .35}" cy="${cy - r * .35}" r="${r * .36}" fill="#fff"/></g></g>`;
  const cheek = (cx, cy, r) => `<ellipse class="sb-cheek" cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .72}" fill="${PINK}" opacity=".45"/>`;
  // ปากสามแบบ: ยิ้ม / เศร้า (ตอนหิว) / อ้าปากงับ (ตอนกิน)
  const mouths = (x, y, w, o) =>
    `<path class="sb-m-happy" d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y - .5}" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` +
    `<path class="sb-m-sad" d="M${x - w} ${y + 2.5} Q${x} ${y - w * .6} ${x + w} ${y + 2.5}" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` +
    `<ellipse class="sb-m-open" cx="${x}" cy="${y + 1}" rx="${o}" ry="${o * 1.15}" fill="#8a2238" stroke="${O}" stroke-width="1.8"/>`;
  const starPts = (cx, cy, ro, ri, n = 5) => {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? ri : ro;
      p.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
    return p.join(' ');
  };

  // 🚀 จรวด (ไฟท้ายคือ p-tail ครีบบนคือ p-dorsal)
  const rocket = `<svg viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-tail"><path d="M22 25 Q-2 35 22 45 Q14 35 22 25Z" fill="#ff8a3d" stroke="#e8590c" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 29 Q8 35 22 41 Q17 35 22 29Z" fill="#ffe066"/></g>
<path class="pp p-dorsal" d="M28 21 Q30 5 46 10 L50 21Z" fill="#ff5a5f" ${sw}/>
<path d="M28 49 Q30 65 46 60 L50 49Z" fill="#ff5a5f" ${sw}/>
<path d="M20 26 Q20 20 27 20 L66 20 Q90 22 98 35 Q90 48 66 50 L27 50 Q20 50 20 44Z" fill="#eef2f7" ${sw}/>
<path d="M30 21 L36 21 L36 49 L30 49Z" fill="#ff5a5f"/>
<path d="M78 21.5 Q93 26 97.5 35 Q93 44 78 48.5 Q83 35 78 21.5Z" fill="#ff5a5f" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
<circle cx="46" cy="35" r="7.5" fill="#7fd3ff" stroke="${O}" stroke-width="2.2"/><path d="M42 32 Q43.5 29 47 28.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>
<path d="M26 25 Q40 22 60 23" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
<path class="pp p-fin" d="M38 40 Q30 48 34 56 Q44 52 46 42Z" fill="#ff5a5f" ${sw}/>
${eye(67, 30, 6.2, 3.5)}
${cheek(65, 41, 3)}
${mouths(80, 41, 3.2, 2.4)}
</svg>`;

  // 👽 เอเลี่ยนตัวเขียว (หนวดขาคือ p-tent หัวคือ p-bell)
  const alien = (() => {
    const tent = x => `<g class="pp p-tent"><path d="M${x - 6} 52 Q${x - 11} 72 ${x - 2} 88 Q${x + 5} 93 ${x + 4} 84 Q${x} 70 ${x + 6} 52Z" fill="#6fd98a" ${sw}/><circle cx="${x - 3.5}" cy="70" r="1.7" fill="#c8f7d3"/><circle cx="${x - 1.5}" cy="79" r="1.4" fill="#c8f7d3"/></g>`;
    return `<svg viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg">
${[30, 44, 58, 72].map(tent).join('')}
<g class="pp p-bell">
<path d="M38 14 Q34 6 28 4" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><circle cx="27" cy="4" r="4" fill="#ffe066" stroke="${O}" stroke-width="2"/>
<path d="M62 14 Q66 6 72 4" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><circle cx="73" cy="4" r="4" fill="#ffe066" stroke="${O}" stroke-width="2"/>
<path d="M18 56 Q14 10 50 10 Q86 10 82 56 Q50 66 18 56Z" fill="#6fd98a" ${sw}/>
<ellipse cx="36" cy="22" rx="9" ry="5" fill="#fff" opacity=".35"/>
<circle cx="62" cy="20" r="2.6" fill="#47b866"/><circle cx="70" cy="27" r="1.9" fill="#47b866"/><circle cx="25" cy="36" r="1.9" fill="#47b866"/>
${eye(50, 36, 11, 6)}
${cheek(30, 48, 4)}${cheek(70, 48, 4)}
${mouths(50, 52, 4.5, 2.8)}
</g>
</svg>`;
  })();

  // 🛸 จานบิน มีเอเลี่ยนนั่งขับอยู่ในโดม (แสงไฟใต้ท้องคือ p-tent ตัวจานคือ p-bell)
  const ufo = (() => {
    const light = x => `<path class="pp p-tent" d="M${x} 60 q -5 12 0 22 q 5 10 0 20" fill="none" stroke="#ffe066" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 7"/>`;
    return `<svg viewBox="0 0 100 114" xmlns="http://www.w3.org/2000/svg">
<path class="pp p-tent" d="M38 56 L24 108 L76 108 L62 56Z" fill="#fff3a6" opacity=".35"/>
${[34, 46, 58, 70].map(light).join('')}
<g class="pp p-bell">
<path d="M30 42 Q30 14 50 14 Q70 14 70 42Z" fill="#a8e6ff" fill-opacity=".55"/>
<path d="M45 25 L41 17 M55 25 L59 17" stroke="${O}" stroke-width="2" stroke-linecap="round"/><circle cx="41" cy="16.5" r="2.4" fill="#ffe066" stroke="${O}" stroke-width="1.5"/><circle cx="59" cy="16.5" r="2.4" fill="#ffe066" stroke="${O}" stroke-width="1.5"/>
<path d="M39 42 Q38 24 50 23 Q62 24 61 42Z" fill="#6fd98a" stroke="${O}" stroke-width="2"/>
${dotEye(45.5, 31, 2.8)}${dotEye(54.5, 31, 2.8)}
${cheek(42, 36, 2.2)}${cheek(58, 36, 2.2)}
${mouths(50, 36.5, 2.4, 1.7)}
<path d="M30 42 Q30 14 50 14 Q70 14 70 42Z" fill="none" ${sw}/>
<path d="M35 27 Q37 19 44 17" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
<ellipse cx="50" cy="53" rx="25" ry="6.5" fill="#8a97ab" ${sw}/>
<ellipse cx="50" cy="45" rx="42" ry="11" fill="#c3ccda" ${sw}/>
<path d="M14 42 Q50 34 86 42" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/>
<g stroke="${O}" stroke-width="1.6"><circle cx="20" cy="47" r="3" fill="#ffe066"/><circle cx="35" cy="50" r="3" fill="#ff8fab"/><circle cx="50" cy="51" r="3" fill="#ffe066"/><circle cx="65" cy="50" r="3" fill="#ff8fab"/><circle cx="80" cy="47" r="3" fill="#ffe066"/></g>
</g>
</svg>`;
  })();

  // แขนขาแบบเส้นหนาตัดขอบ (วาดเส้นสีเข้มก่อน แล้วทับด้วยเส้นสีที่บางกว่า)
  const limb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // 👨‍🚀 นักบินอวกาศ (แขน p-arm ขา p-legx หัว p-head ไอพ่นเป้หลัง p-flame)
  const astronaut = `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-flame"><path d="M13 62 Q18 84 23 62Z" fill="#ff8a3d"/><path d="M15.5 62 Q18 74 20.5 62Z" fill="#ffe066"/></g>
<rect x="10" y="36" width="16" height="27" rx="5" fill="#cfd8e3" ${sw}/>
<g class="pp p-legx">${limb('M36 66 L35 85', 9, '#e6ebf3')}<path d="M29 86 Q35 82 42 86 L42 92 L29 92Z" fill="#9aa7b8" stroke="${O}" stroke-width="2" stroke-linejoin="round"/></g>
<g class="pp p-legx">${limb('M48 66 L49 85', 9, '#f4f6fb')}<path d="M43 86 Q49 82 56 86 L56 92 L43 92Z" fill="#9aa7b8" stroke="${O}" stroke-width="2" stroke-linejoin="round"/></g>
<g class="pp p-arm">${limb('M30 46 L23 62', 8, '#e6ebf3')}<circle cx="22.5" cy="64" r="5" fill="#9aa7b8" stroke="${O}" stroke-width="2"/></g>
<rect x="26" y="40" width="32" height="30" rx="11" fill="#f4f6fb" ${sw}/>
<rect x="34" y="48" width="16" height="10" rx="3" fill="#8ecae6" stroke="${O}" stroke-width="2"/>
<circle cx="39" cy="53" r="1.8" fill="#ff6b6b"/><circle cx="45" cy="53" r="1.8" fill="#ffd23f"/>
<path d="M27 63 L57 63" stroke="#ff8a3d" stroke-width="3"/>
<g class="pp p-arm">${limb('M54 46 L61 60', 8, '#f4f6fb')}<circle cx="62" cy="62" r="5" fill="#9aa7b8" stroke="${O}" stroke-width="2"/></g>
<g class="pp p-head">
<circle cx="42" cy="24" r="19" fill="#f4f6fb" ${sw}/>
<circle cx="24" cy="24" r="3" fill="#ff6b6b" stroke="${O}" stroke-width="1.5"/>
<ellipse cx="45" cy="25" rx="14" ry="12" fill="#26345e" stroke="${O}" stroke-width="2"/>
${eye(40, 24, 4.2, 2.4)}${eye(50, 24, 4.2, 2.4)}
${cheek(36.5, 30.5, 2.4)}${cheek(53.5, 30.5, 2.4)}
${mouths(45, 31, 2.6, 1.8).split(O).join('#fff')}
<path d="M35 18 Q39 14 45 14" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>
</g>
</svg>`;

  // 👽 เอเลี่ยนเกรย์ หัวโต ตาดำรี
  const grey = `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-legx">${limb('M36 70 L35 88', 5, '#aeb9c4')}<ellipse cx="34" cy="91" rx="5" ry="2.6" fill="#aeb9c4" stroke="${O}" stroke-width="2"/></g>
<g class="pp p-legx">${limb('M47 70 L48 88', 5, '#b8c2cc')}<ellipse cx="49" cy="91" rx="5" ry="2.6" fill="#b8c2cc" stroke="${O}" stroke-width="2"/></g>
<g class="pp p-arm">${limb('M32 54 L22 72', 4.5, '#aeb9c4')}<circle cx="21" cy="74" r="3.6" fill="#aeb9c4" stroke="${O}" stroke-width="2"/></g>
<path d="M30 52 Q42 47 54 52 L56 72 Q42 77 28 72Z" fill="#2ec4b6" ${sw}/>
<path d="M36 56 L48 56 L42 66Z" fill="#ffe066" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>
<g class="pp p-arm">${limb('M52 54 L61 70', 4.5, '#b8c2cc')}<circle cx="62" cy="72" r="3.6" fill="#b8c2cc" stroke="${O}" stroke-width="2"/></g>
<g class="pp p-head">
<path d="M42 3 Q69 3 68 27 Q67 43 42 54 Q17 43 16 27 Q15 3 42 3Z" fill="#b8c2cc" ${sw}/>
<path d="M27 10 Q34 6 42 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
<g class="sb-eye"><path d="M21 24 Q30 15 39 27 Q30 35 21 24Z" fill="${O}"/><g class="sb-pupil"><circle cx="29" cy="23" r="2.2" fill="#fff"/><circle cx="33" cy="27" r="1" fill="#fff"/></g></g>
<g class="sb-eye"><path d="M63 24 Q54 15 45 27 Q54 35 63 24Z" fill="${O}"/><g class="sb-pupil"><circle cx="53" cy="23" r="2.2" fill="#fff"/><circle cx="57" cy="27" r="1" fill="#fff"/></g></g>
${cheek(26, 36, 3)}${cheek(58, 36, 3)}
${mouths(42, 41, 3, 2)}
</g>
</svg>`;

  // 🤖 หุ่นยนต์ยักษ์ (ออกแบบเอง สไตล์หุ่นตัวเตี้ยหัวโต)
  const mecha = `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-flame"><path d="M12 58 Q15 80 18 58Z M19 58 Q22 76 25 58Z" fill="#5ef2ff" opacity=".9"/><path d="M13.5 58 Q15 68 16.5 58Z M20.5 58 Q22 66 23.5 58Z" fill="#fff"/></g>
<rect x="10" y="34" width="17" height="25" rx="4" fill="#cdd5e0" ${sw}/>
<g class="pp p-legx"><path d="M30 64 L41 64 L40 84 L31 84Z" fill="#dfe5ee" ${sw}/><rect x="29.5" y="71" width="12" height="6" rx="2" fill="#2ec4b6" stroke="${O}" stroke-width="2"/><path d="M26 84 L44 84 L46 92 L24 92Z" fill="#2ec4b6" ${sw}/></g>
<g class="pp p-legx"><path d="M44 64 L55 64 L54 84 L45 84Z" fill="#eef2f7" ${sw}/><rect x="43.5" y="71" width="12" height="6" rx="2" fill="#2ec4b6" stroke="${O}" stroke-width="2"/><path d="M40 84 L58 84 L60 92 L38 92Z" fill="#2ec4b6" ${sw}/></g>
<g class="pp p-arm"><rect x="19" y="44" width="11" height="20" rx="4" fill="#dfe5ee" ${sw}/><rect x="18" y="61" width="13" height="9" rx="3" fill="#2ec4b6" ${sw}/><rect x="15" y="37" width="18" height="12" rx="5" fill="#fff" ${sw}/></g>
<path d="M27 42 L57 42 L59 57 L51 66 L33 66 L25 57Z" fill="#eef2f7" ${sw}/>
<path d="M32 46 L52 46 L51 56 L33 56Z" fill="#2ec4b6" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
<path d="M35 49 L40 49 M35 52.5 L40 52.5 M44 49 L49 49 M44 52.5 L49 52.5" stroke="#ff8a3d" stroke-width="2" stroke-linecap="round"/>
<rect x="33" y="62" width="18" height="6" rx="2" fill="#ff8a3d" stroke="${O}" stroke-width="2"/>
<g class="pp p-arm"><rect x="54" y="44" width="11" height="20" rx="4" fill="#eef2f7" ${sw}/><rect x="53" y="61" width="13" height="9" rx="3" fill="#2ec4b6" ${sw}/><rect x="51" y="37" width="18" height="12" rx="5" fill="#fff" ${sw}/></g>
<g class="pp p-head">
<path d="M42 12 L47 1 L50 3 L45 13Z" fill="#ff8a3d" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
<circle cx="27" cy="27" r="4.5" fill="#2ec4b6" stroke="${O}" stroke-width="2"/><circle cx="57" cy="27" r="4.5" fill="#2ec4b6" stroke="${O}" stroke-width="2"/>
<path d="M28 30 Q28 11 42 11 Q56 11 56 30 L53 39 L31 39Z" fill="#eef2f7" ${sw}/>
<rect x="31" y="19" width="22" height="11" rx="5" fill="#16324f" stroke="${O}" stroke-width="2"/>
<g class="sb-eye"><g class="sb-pupil"><ellipse cx="37" cy="24.5" rx="2.6" ry="3" fill="#5ef2ff"/><circle cx="37.8" cy="23.4" r=".9" fill="#fff"/></g></g>
<g class="sb-eye"><g class="sb-pupil"><ellipse cx="47" cy="24.5" rx="2.6" ry="3" fill="#5ef2ff"/><circle cx="47.8" cy="23.4" r=".9" fill="#fff"/></g></g>
${cheek(33, 34, 2.2)}${cheek(51, 34, 2.2)}
${mouths(42, 34, 2.4, 1.7)}
<path d="M33 15 Q37 13 42 13" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</g>
</svg>`;

  // 🚙 รถสำรวจ: คอยเก็บอุกกาบาตและถังออกซิเจนที่ตกถึงขอบจอ (ล้อ p-wheel เสากล้อง p-mast แขนตัก p-claw)
  const rover = (() => {
    const wheel = cx => `<g class="pp p-wheel"><circle cx="${cx}" cy="66" r="9" fill="#4a5568" ${sw}/><path d="M${cx - 6.5} 66 H${cx + 6.5} M${cx} 59.5 V72.5" stroke="#cbd5e0" stroke-width="2" stroke-linecap="round"/><circle cx="${cx}" cy="66" r="3" fill="#cbd5e0" stroke="${O}" stroke-width="1.4"/></g>`;
    return `<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-stalk"><path d="M34 34 L31 22" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><path d="M23 18 Q31 28 39 18Z" fill="#cbd5e0" ${sw}/></g>
<g class="pp p-mast"><path d="M62 34 L62 19" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
<rect x="53" y="5" width="22" height="15" rx="6" fill="#e2e8f0" ${sw}/>
${eye(59.5, 12, 3.8, 2.2)}${eye(68.5, 12, 3.8, 2.2)}
${mouths(64, 17, 2, 1.4)}
</g>
<path d="M18 30 L56 30 L52 36 L22 36Z" fill="#3b5bdb" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
<path d="M28 30 L27 36 M37 30 L37 36 M46 30 L46 36" stroke="#91a7ff" stroke-width="1.4"/>
<rect x="24" y="34" width="48" height="15" rx="4" fill="#f6ad55" ${sw}/>
<circle cx="32" cy="41.5" r="2.4" fill="#fff3bf"/><path d="M40 41.5 L64 41.5" stroke="#c97a1e" stroke-width="2" stroke-linecap="round"/>
<g class="pp p-claw" style="transform-origin:0% 0%"><path d="M70 47 L86 57" stroke="${O}" stroke-width="5.5" stroke-linecap="round"/><path d="M70 47 L86 57" stroke="#cbd5e0" stroke-width="3" stroke-linecap="round"/><path d="M83 53 Q93 52 94 60 Q88 63 83 60Z" fill="#cbd5e0" ${sw}/></g>
<rect x="16" y="47" width="66" height="12" rx="4" fill="#e2e8f0" ${sw}/>
${[28, 50, 72].map(wheel).join('')}
</svg>`;
  })();

  // w,h = ขนาดบนจอ (px) · mx,my = ตำแหน่งปาก/จุดชนเมื่อหันขวา (สัดส่วน) · speed = px ต่อเฟรม
  // mode: swim ลอยลื่น / pulse พุ่งเป็นจังหวะ / crawl วิ่งที่ขอบล่าง · anim = ชุดท่าขยับที่ใช้ใน pet.js
  window.SEA_SPECIES = {
    rocket:    { label: 'จรวด',          svg: rocket,    w: 92, h: 64, mx: .8,  my: .59, speed: 1.9, inertia: .07, mode: 'swim', flips: true, anim: 'fish' },
    ufo:       { label: 'จานบิน',         svg: ufo,       w: 70, h: 80, mx: .5,  my: .32, speed: 1.0, inertia: .05, mode: 'pulse', flips: false, anim: 'jelly' },
    mecha:     { label: 'หุ่นยนต์ยักษ์',    svg: mecha,     w: 66, h: 82, mx: .54, my: .34, speed: 1.5, inertia: .05, mode: 'swim', flips: true, anim: 'humanoid' },
    astronaut: { label: 'นักบินอวกาศ',     svg: astronaut, w: 64, h: 80, mx: .56, my: .31, speed: 1.1, inertia: .03, mode: 'swim', flips: true, anim: 'humanoid' },
    grey:      { label: 'เอเลี่ยนเกรย์',    svg: grey,      w: 64, h: 80, mx: .52, my: .41, speed: 1.2, inertia: .04, mode: 'swim', flips: true, anim: 'humanoid' },
    alien:     { label: 'เอเลี่ยนตัวเขียว',  svg: alien,     w: 74, h: 71, mx: .5,  my: .55, speed: 1.6, inertia: .06, mode: 'pulse', flips: true, anim: 'octo' },
  };
  window.SEA_CLEANER = { label: 'รถสำรวจ', svg: rover, w: 74, h: 59, mx: .9, my: .72, speed: .9, inertia: .06, mode: 'crawl', flips: true, anim: 'rover' };

  window.SEA_MAX_PETS = 6;
  window.SEA_NAMES = ['โนวา', 'อพอลโล', 'จูปิ', 'ลูน่า', 'โคเมท', 'มิลกี้', 'ออร์บิท', 'ป๊อปคอร์น', 'ซาเทิร์น', 'นิวตรอน', 'ไข่ดาว', 'โมจิ'];
  window.SEA_DEFAULTS = { enabled: true, size: 1, feedReq: null, cleaner: true, events: true, eventReq: null, pets: null };

  window.SEA_normalizePets = v => {
    if (Array.isArray(v.pets) && v.pets.length) return v.pets.map(p => (window.SEA_SPECIES[p.species] ? p : { ...p, species: 'rocket' }));
    return [{ id: 'p1', species: 'rocket', name: 'โนวา', hunger: 80, happy: 80 }];
  };

  // จุดหมุนของแต่ละชิ้นส่วน (ใช้ทั้งบนหน้าเว็บและใน popup)
  window.SEA_BASE_CSS = `
.pp,.sb-eye{transform-box:fill-box}
.p-tail{transform-origin:100% 50%}.p-dorsal{transform-origin:50% 100%}.p-fin{transform-origin:60% 0%}
.p-tent{transform-origin:50% 0%}.p-bell{transform-origin:50% 100%}.p-body{transform-origin:50% 50%}
.p-head{transform-origin:50% 100%}.p-stalk{transform-origin:50% 100%}
.p-arm,.p-legx,.p-flame{transform-origin:50% 0%}.p-wheel{transform-origin:50% 50%}
.p-mast{transform-origin:50% 100%;transition:transform .35s cubic-bezier(.3,1.4,.6,1)}
.sb-eye{transform-origin:50% 50%}
.sb-m-sad,.sb-m-open{display:none}
.hungry .sb-m-sad{display:inline}.hungry .sb-m-happy{display:none}
.chomp .sb-m-open{display:inline}.chomp .sb-m-happy,.chomp .sb-m-sad{display:none}
.sb-cheek{transition:opacity .3s}.love .sb-cheek{opacity:.95}
`;

  // แอนิเมชันเบา ๆ สำหรับรูปตัวอย่างใน popup (บนหน้าเว็บ pet.js ขยับเองทีละเฟรม)
  window.SEA_IDLE_CSS = `
.p-tail{animation:i-wag .5s ease-in-out infinite alternate}
.p-fin{animation:i-fin .3s ease-in-out infinite alternate}
.p-tent{animation:i-tent 1.6s ease-in-out infinite alternate}
.p-tent:nth-child(2n){animation-delay:-.7s}
.p-bell{animation:i-bell 1.8s ease-in-out infinite}
.p-arm{animation:i-arm 1.4s ease-in-out infinite alternate}
.p-arm:nth-of-type(2n){animation-delay:-.7s}
.p-legx{animation:i-leg 1.6s ease-in-out infinite alternate}
.p-legx:nth-of-type(2n){animation-delay:-.8s}
.p-flame{animation:i-flame .12s linear infinite alternate}
.p-head{animation:i-head 2.4s ease-in-out infinite}
.p-wheel{animation:i-spin 1.2s linear infinite}
.sb-eye{animation:i-blink 4.5s infinite}
@keyframes i-wag{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
@keyframes i-fin{from{transform:rotate(-10deg)}to{transform:rotate(25deg)}}
@keyframes i-tent{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes i-bell{0%,100%{transform:scale(1,1)}40%{transform:scale(1.07,.88)}}
@keyframes i-arm{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes i-leg{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
@keyframes i-flame{from{transform:scaleY(.8)}to{transform:scaleY(1.15)}}
@keyframes i-head{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes i-spin{to{transform:rotate(360deg)}}
@keyframes i-blink{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(.1)}}
`;
})();
