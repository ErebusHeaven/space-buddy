// เหตุการณ์ในอวกาศ: ภาพและข้อความ (pet.js เป็นคนเล่นเหตุการณ์)
(() => {
  const O = '#1f2a44';
  const sw = `stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  const starPts = (cx, cy, ro, ri) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? ri : ro;
      p.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
    return p.join(' ');
  };

  // 👾 สัตว์ประหลาดกินดาว (ใช้ class เดียวกับฉลามเดิม: sk-tail หาง, sk-closed/sk-open ปาก)
  const monster = `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
<g class="sk-tail"><path d="M46 50 Q24 26 6 34 Q20 42 8 50 Q20 58 6 66 Q24 74 46 56Z" fill="#7b4fd6" ${sw}/></g>
<path d="M84 24 L90 4 L100 22Z M104 20 L114 0 L122 20Z M126 21 L138 6 L142 24Z" fill="#ffd23f" ${sw}/>
<path d="M110 72 L98 96 L128 76Z" fill="#6a3fc4" ${sw}/>
<path d="M38 50 Q66 18 130 20 Q178 24 197 48 Q180 76 130 78 Q70 82 38 50Z" fill="#8f63e8" ${sw}/>
<path d="M60 58 Q110 82 168 66 Q186 60 194 54 Q176 76 130 77 Q78 80 60 58Z" fill="#c9b3ff"/>
<circle cx="80" cy="40" r="5" fill="#6a3fc4"/><circle cx="100" cy="32" r="3.5" fill="#6a3fc4"/><circle cx="96" cy="50" r="4" fill="#6a3fc4"/><circle cx="118" cy="42" r="3" fill="#6a3fc4"/>
<circle cx="166" cy="37" r="7" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="168" cy="38" r="3.6" fill="#d62839"/><circle cx="169.2" cy="36.4" r="1.1" fill="#fff"/>
<path d="M156 28 L175 32" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
<g class="sk-closed"><path d="M150 60 Q172 66 192 54" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><path d="M160 62 l3 5 l3 -5 M172 61 l3 5 l3 -5 M183 58 l3 4 l2 -5" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/></g>
<g class="sk-open"><path d="M148 54 Q172 50 197 46 L192 70 Q170 80 148 62Z" fill="#3a0f4f" ${sw}/><path d="M154 54 l4 7 l4 -8 M166 52 l4 7 l4 -8 M178 50 l4 7 l4 -8 M156 66 l4 -6 l4 7 M170 70 l4 -7 l4 7" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/></g>
</svg>`;

  // ☄️ ดาวหางยิ้ม (หางคือ wh-tail)
  const comet = `<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sp-ct" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".35" stop-color="#9ad8ff" stop-opacity=".6"/><stop offset="1" stop-color="#b38cff" stop-opacity="0"/></linearGradient>
<radialGradient id="sp-ch"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#ffe680"/><stop offset="1" stop-color="#ffb84d"/></radialGradient>
<radialGradient id="sp-cg"><stop offset="0" stop-color="#fff6c8" stop-opacity=".8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
</defs>
<g class="wh-tail"><path d="M330 44 Q190 36 8 14 Q150 80 8 146 Q190 124 330 116Z" fill="url(#sp-ct)"/><path d="M330 62 Q220 60 70 50 Q200 80 70 110 Q220 100 330 98Z" fill="#fff" opacity=".35"/></g>
<circle cx="330" cy="80" r="62" fill="url(#sp-cg)"/>
<circle cx="330" cy="80" r="36" fill="url(#sp-ch)" stroke="#f0a43a" stroke-width="3"/>
<circle cx="322" cy="74" r="5" fill="${O}"/><circle cx="323.6" cy="72.4" r="1.7" fill="#fff"/>
<circle cx="344" cy="74" r="5" fill="${O}"/><circle cx="345.6" cy="72.4" r="1.7" fill="#fff"/>
<ellipse cx="315" cy="87" rx="6" ry="3.5" fill="#ff8fab" opacity=".6"/><ellipse cx="352" cy="87" rx="6" ry="3.5" fill="#ff8fab" opacity=".6"/>
<path d="M326 88 Q333 95 340 88" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M310 62 Q318 52 330 50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
</svg>`;

  // 📡 แคปซูลข้อความ
  const capsule = `<svg viewBox="0 0 34 52" xmlns="http://www.w3.org/2000/svg">
<path d="M17 8 L17 2" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/><circle class="cap-blink" cx="17" cy="2.5" r="2.5" fill="#ff6b8b"/>
<path d="M17 8 Q30 10 30 26 L30 40 Q30 48 22 48 L12 48 Q4 48 4 40 L4 26 Q4 10 17 8Z" fill="#dfe6f0" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="17" cy="24" r="7" fill="#7fd3ff" stroke="${O}" stroke-width="1.6"/>
<g transform="rotate(-8 17 24)"><rect x="12" y="20" width="10" height="8" rx="1.5" fill="#f6e7c1"/><path d="M13.5 22.5 h7 M13.5 25 h5" stroke="#c9a96a" stroke-width="1"/></g>
<path d="M4 38 L30 38" stroke="#ff5a5f" stroke-width="3"/>
<path d="M8 16 Q7 26 8 34" stroke="#fff" stroke-opacity=".8" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M4 44 L0 51 L8 48Z M30 44 L34 51 L26 48Z" fill="#ff5a5f" stroke="${O}" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`;

  // 🌟 ดาวจิ๋ว (ตัวประกอบในฝูง)
  const wildStar = c => `<svg viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path class="wf-tail" d="M6 13 L-10 9 L-6 13 L-10 17Z" fill="${c}" opacity=".45"/><polygon points="${starPts(13, 13.5, 12, 6)}" fill="${c}" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="1.4" fill="${O}"/><circle cx="15.5" cy="13" r="1.4" fill="${O}"/><path d="M11.5 16 Q13 17.4 14.5 16" stroke="${O}" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;

  // 🕳️ หลุมดำ
  const blackhole = `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="sp-bh"><stop offset="0" stop-color="#000"/><stop offset=".36" stop-color="#05010d"/><stop offset=".46" stop-color="#ffb35c"/><stop offset=".6" stop-color="#b14cff" stop-opacity=".75"/><stop offset="1" stop-color="#6b3cff" stop-opacity="0"/></radialGradient></defs>
<circle cx="80" cy="80" r="80" fill="url(#sp-bh)"/>
<g class="bh-swirl" fill="none" stroke-linecap="round">
<path d="M80 22 A58 58 0 0 1 138 80" stroke="#ffd6a5" stroke-width="3" opacity=".7"/>
<path d="M80 138 A58 58 0 0 1 22 80" stroke="#ffd6a5" stroke-width="3" opacity=".7"/>
<path d="M118 50 A46 46 0 0 1 112 118" stroke="#e0b3ff" stroke-width="2.4" opacity=".6"/>
<path d="M42 110 A46 46 0 0 1 48 42" stroke="#e0b3ff" stroke-width="2.4" opacity=".6"/>
</g>
<circle cx="80" cy="80" r="27" fill="#000"/>
</svg>`;

  window.SEA_EVENT_ART = { monster, comet, capsule, wildStar, blackhole };

  // ชื่อและไอคอนของเหตุการณ์ (ใช้ทั้งหน้าเว็บและ popup)
  window.SEA_EVENTS = [
    { id: 'monster', icon: '👾', label: 'สัตว์ประหลาด' },
    { id: 'comet', icon: '☄️', label: 'ดาวหาง' },
    { id: 'stars', icon: '🌟', label: 'ฝูงดาวจิ๋ว' },
    { id: 'meteors', icon: '🌠', label: 'ฝนดาวตก' },
    { id: 'blackhole', icon: '🕳️', label: 'หลุมดำ' },
    { id: 'capsule', icon: '📡', label: 'แคปซูลข้อความ' },
  ];

  window.SEA_BOTTLE_MESSAGES = [
    'คุณส่องแสงได้ในแบบของตัวเองนะ ✨',
    'ดาวที่สว่างที่สุดก็เคยผ่านคืนที่มืดมาก่อน 🌟',
    'วันนี้ทำได้ดีมากแล้ว ไปพักบ้างนะ 🌙',
    'จักรวาลกว้างใหญ่ แต่มีคุณคนเดียวในแบบนี้ 💫',
    'ก้าวเล็ก ๆ ก็พาไปถึงดวงจันทร์ได้ 🚀',
    'อย่าลืมดื่มน้ำนะ นักบินอวกาศก็ต้องดื่ม 💧',
    'มีคนแอบส่งกำลังใจมาจากดาวไกล ๆ 💌',
    'ขอให้วันนี้มีเรื่องดี ๆ ตกลงมาเหมือนดาวตก 🌠',
    'ความพยายามของคุณไม่หายไปไหน มันกำลังโคจรกลับมา 🪐',
    'คุณเก่งกว่าที่คุณคิดเยอะเลยนะ 👽💕',
  ];
})();
