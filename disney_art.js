function getSceneSVG(idx, heroEmoji, chestOpen) {
  var isNight = idx >= 11;
  var isSunset = idx >= 6 && idx < 11;
  var sky1 = isNight ? '#1e1b4b' : (isSunset ? '#fb7185' : '#38bdf8');
  var sky2 = isNight ? '#312e81' : (isSunset ? '#fcd34d' : '#bae6fd');
  var hill1 = isNight ? '#065f46' : '#4ade80';
  var hill2 = isNight ? '#047857' : '#22c55e';
  var stars = isNight
    ? '<circle cx="60" cy="25" r="2.5" fill="#fef08a"/><circle cx="150" cy="18" r="2" fill="#fff"/><circle cx="290" cy="30" r="3" fill="#fef08a"/><circle cx="430" cy="20" r="2.5" fill="#fff"/><circle cx="540" cy="35" r="2" fill="#fef08a"/>'
    : '<ellipse cx="110" cy="34" rx="34" ry="13" fill="#fff" opacity="0.85"/><ellipse cx="135" cy="30" rx="26" ry="11" fill="#fff" opacity="0.85"/><ellipse cx="440" cy="28" rx="38" ry="14" fill="#fff" opacity="0.8"/>';
  var orb = isNight
    ? '<circle cx="530" cy="38" r="20" fill="#fef08a"/><circle cx="522" cy="34" r="17" fill="' + sky1 + '"/>'
    : '<circle cx="530" cy="40" r="24" fill="#fde047" opacity="0.9"/><circle cx="530" cy="40" r="32" fill="#fef08a" opacity="0.35"/>';

  var yurt = '<g transform="translate(36,88)">'
    + '<path d="M10,55 Q55,5 100,55 Z" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>'
    + '<rect x="10" y="55" width="90" height="35" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>'
    + '<path d="M10,55 L100,55" stroke="#dc2626" stroke-width="4" stroke-dasharray="8,4"/>'
    + '<rect x="43" y="62" width="24" height="28" rx="12" fill="#b45309" stroke="#78350f" stroke-width="2"/>'
    + '<circle cx="61" cy="77" r="2" fill="#fde047"/>'
    + '</g>';

  var tulips = '<g transform="translate(175,152)">'
    + '<path d="M10,25 L10,8 M6,12 Q10,0 14,12 Q10,16 6,12" stroke="#15803d" stroke-width="2" fill="#ef4444"/>'
    + '<path d="M35,28 L35,10 M31,14 Q35,2 39,14 Q35,18 31,14" stroke="#15803d" stroke-width="2" fill="#f59e0b"/>'
    + '<path d="M250,25 L250,8 M246,12 Q250,0 254,12 Q250,16 246,12" stroke="#15803d" stroke-width="2" fill="#ec4899"/>'
    + '</g>';

  var chest = idx === 15
    ? '<g transform="translate(260,118)" style="cursor:pointer">'
      + '<rect x="0" y="18" width="68" height="40" rx="8" fill="#b45309" stroke="#fde047" stroke-width="3"/>'
      + '<path d="M-2,18 Q34,' + (chestOpen ? '-14' : '2') + ' 70,18 Z" fill="#d97706" stroke="#fde047" stroke-width="3"/>'
      + '<circle cx="34" cy="34" r="6" fill="#fde047"/>'
      + (chestOpen ? '<text x="18" y="12" font-size="24">📜✨</text>' : '')
      + '</g>'
    : '';

  return '<svg viewBox="0 0 600 185" style="width:100%;height:auto;display:block;border-radius:22px">'
    + '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0%" stop-color="' + sky1 + '"/><stop offset="100%" stop-color="' + sky2 + '"/>'
    + '</linearGradient></defs>'
    + '<rect width="600" height="185" fill="url(#sky)"/>'
    + stars + orb
    + '<path d="M0,130 Q160,95 340,135 T600,120 L600,185 L0,185 Z" fill="' + hill1 + '"/>'
    + '<path d="M0,148 Q220,125 420,150 T600,140 L600,185 L0,185 Z" fill="' + hill2 + '"/>'
    + yurt + tulips + chest
    + '</svg>';
}
