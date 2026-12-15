/* v90 rank creatures: original flat SVG art, one per VIP tier. Moving parts carry classes that motion.css/vip.css animate. */
(function () {
  var TONES = [
    ['#4f95a3', '#285965', '#a5d8dc'], ['#4a7fc0', '#274c83', '#a4c9f2'], ['#5d9ec6', '#2d6488', '#d6edf8'],
    ['#5b7fe0', '#2f4a9e', '#b4c6ff'], ['#8a72dc', '#533f9f', '#cdbcff'], ['#4a89e4', '#2556a8', '#e0ecff'],
    ['#6d809e', '#3b4863', '#dbe2ef'], ['#ac5ab0', '#6c2f74', '#f1bcf1'], ['#50b0ff', '#1c6fc0', '#d6ecff'], ['#ecc063', '#98701f', '#fff1c6']
  ];
  function o(x, y, d) { return ' style="--o:' + x + 'px ' + y + 'px' + (d != null ? ';--d:' + d + 's' : '') + '"'; }
  function eye(x, y, r) { return '<g class="eye"' + o(x, y) + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/><circle cx="' + (x + r * .25) + '" cy="' + y + '" r="' + r * .55 + '" fill="#071322"/><circle cx="' + (x + r * .5) + '" cy="' + (y - r * .35) + '" r="' + r * .2 + '" fill="#fff"/></g>'; }
  var ART = [
    /* 0 Fangtooth: heavy head, oversized fangs */
    function (c, d, l) {
      return '<g class="tail"' + o(62, 62) + '><path d="M66 56C48 52 38 40 22 38C30 50 30 70 20 88C38 84 50 72 66 68Z" fill="' + d + '"/></g>' +
        '<path d="M58 62C60 30 92 18 122 22C154 26 176 44 172 56L150 62L172 82C164 102 136 108 108 102C78 96 58 84 58 62Z" fill="' + c + '"/>' +
        '<path d="M66 76C78 94 100 102 122 103C140 104 156 98 164 90C140 90 98 90 66 76Z" fill="' + l + '" opacity=".35"/>' +
        '<g class="fin"' + o(96, 30) + '><path d="M86 28C92 12 112 8 126 22C112 22 98 24 86 28Z" fill="' + d + '"/></g>' +
        '<path d="M172 56L128 66L172 82Z" fill="#081526"/>' +
        '<path d="M168 57L163 71L158 59L151 76L145 62L138 68L135 64Z" fill="#f4fbff"/>' +
        '<g class="jaw"' + o(128, 68) + '><path d="M128 67L174 80C170 94 150 98 134 90Z" fill="' + c + '"/><path d="M140 70L144 56L150 73L157 61L161 76L167 68L170 79Z" fill="#f4fbff"/></g>' +
        '<g class="fin fin-b"' + o(104, 78) + '><path d="M108 74C96 80 90 92 92 100C104 98 114 88 118 78Z" fill="' + d + '"/></g>' +
        eye(138, 44, 8) + '<path d="M104 40C96 52 96 68 104 80" stroke="' + d + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g fill="' + l + '" opacity=".55"><circle cx="80" cy="52" r="2"/><circle cx="76" cy="64" r="1.6"/><circle cx="88" cy="44" r="1.4"/></g>';
    },
    /* 1 Viperfish: long needle teeth and a glowing lure */
    function (c, d, l) {
      var dots = ''; for (var i = 0; i < 8; i++) dots += '<circle class="spark" style="--d:' + (i * .35) + 's" cx="' + (62 + i * 12) + '" cy="' + (80 + (i > 5 ? -2 : i > 2 ? 2 : 0)) + '" r="2" fill="' + l + '"/>';
      return '<g class="tail"' + o(42, 68) + '><path d="M46 66C32 62 24 52 12 50C18 62 18 76 12 88C26 84 32 74 46 72Z" fill="' + d + '"/></g>' +
        '<path d="M40 69C70 48 118 44 146 48C166 50 180 56 184 62L158 68L178 80C166 92 140 90 118 86C86 84 60 80 40 69Z" fill="' + c + '"/>' +
        '<path d="M52 74C80 88 130 94 172 83C150 82 100 82 52 74Z" fill="' + d + '"/>' +
        '<g class="fin"' + o(100, 52) + '><path d="M86 52L96 30L116 49Z" fill="' + d + '" opacity=".85"/></g>' +
        '<g class="lure"' + o(116, 49) + '><path d="M116 49C112 20 140 6 162 18" stroke="' + l + '" stroke-width="2" fill="none" stroke-linecap="round"/><circle class="glow" cx="164" cy="20" r="11" fill="' + l + '" opacity=".28"/><circle cx="164" cy="20" r="4.5" fill="#eafcff"/></g>' +
        '<path d="M184 62L150 69L178 80Z" fill="#081526"/>' +
        '<path d="M180 62L177 80L173 64L168 74L165 65L159 70Z" fill="#f4fbff"/>' +
        '<g class="jaw"' + o(150, 70) + '><path d="M148 70L180 80C174 88 160 88 150 82Z" fill="' + c + '"/><path d="M176 80L180 56L171 78L166 66L163 76L156 71L154 73Z" fill="#f4fbff"/></g>' +
        dots + eye(158, 57, 5.5);
    },
    /* 2 Barracuda: long torpedo, barred flanks, forked tail */
    function (c, d, l) {
      var bars = ''; for (var i = 0; i < 7; i++) bars += '<path d="M' + (62 + i * 13) + ' ' + (52 - (i > 1 && i < 6 ? 2 : 0)) + 'l-5 15" stroke="' + d + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
      return '<g class="tail"' + o(40, 64) + '><path d="M46 62L12 40C18 56 22 60 28 64C22 68 18 74 12 90L46 68Z" fill="' + d + '"/></g>' +
        '<path d="M40 62C66 46 112 42 148 48C166 51 182 58 192 64C176 72 156 80 126 80C92 82 60 74 40 68Z" fill="' + c + '"/>' +
        '<path d="M44 68C72 78 124 86 190 65C160 72 100 72 44 68Z" fill="' + l + '"/>' + bars +
        '<g class="fin"' + o(92, 47) + '><path d="M82 48L90 32L106 46Z" fill="' + d + '"/><path d="M64 53L68 43L80 50Z" fill="' + d + '"/></g>' +
        '<g class="fin fin-b"' + o(128, 72) + '><path d="M132 70L114 90L116 74Z" fill="' + d + '"/></g>' +
        '<path d="M192 64L158 68L188 69Z" fill="#081526"/><path d="M186 65l-3 4-3-4-3 4-3-3-3 4-3-3z" fill="#fff"/>' +
        '<path d="M142 52C136 58 136 68 142 76" stroke="' + d + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + eye(162, 59, 5);
    },
    /* 3 Razorfin: blade fins */
    function (c, d, l) {
      return '<g class="tail"' + o(50, 66) + '><path d="M56 62L14 28C26 48 30 58 34 66C28 76 24 86 18 102C32 90 44 80 56 72Z" fill="' + d + '"/><path d="M52 62L22 36L42 64Z" fill="' + l + '" opacity=".5"/></g>' +
        '<g class="fin"' + o(104, 50) + '><path d="M74 54C92 30 106 14 136 6C124 24 126 38 134 50Z" fill="' + d + '"/><path d="M94 44C104 28 116 18 130 12C120 24 116 36 118 48Z" fill="' + l + '" opacity=".55"/></g>' +
        '<path d="M50 62C70 48 100 44 132 48C158 50 176 60 188 70C170 80 150 90 118 90C86 90 62 80 50 70Z" fill="' + c + '"/>' +
        '<path d="M60 76C88 94 140 96 182 73C150 82 96 84 60 76Z" fill="' + l + '" opacity=".8"/>' +
        '<g class="fin fin-b"' + o(112, 80) + '><path d="M120 76C112 90 100 102 82 108C92 94 94 84 98 76Z" fill="' + d + '"/></g>' +
        '<path d="M188 70L166 73L182 76Z" fill="#081526"/>' +
        '<g stroke="' + d + '" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M138 56l-4 18"/><path d="M130 56l-4 18"/><path d="M122 57l-4 17"/></g>' +
        '<path d="M70 62L132 58" stroke="' + l + '" stroke-width="2" opacity=".6" stroke-linecap="round"/>' + eye(160, 63, 6);
    },
    /* 4 Octopus: dome head, curling arms */
    function (c, d, l) {
      var arms = [
        ['M74 70C52 74 40 90 22 88C14 87 14 78 22 78', 8], ['M80 76C66 88 62 106 44 108C34 109 32 100 40 98', 9],
        ['M90 78C86 94 90 108 76 114', 9], ['M100 80C102 94 96 106 108 114C116 118 122 110 116 106', 9],
        ['M112 78C120 90 114 104 132 108C144 110 146 100 138 98', 9], ['M122 74C140 80 146 100 166 96C176 94 174 84 166 86', 9],
        ['M128 66C150 66 160 82 180 74C188 70 184 62 178 65', 8]
      ];
      var out = '';
      arms.forEach(function (a, i) {
        var m = a[0].slice(1).split('C')[0].split(' ');
        out += '<g class="arm"' + o(+m[0], +m[1], -(i * .55).toFixed(2)) + '><path d="' + a[0] + '" stroke="' + (i % 2 ? d : c) + '" stroke-width="' + a[1] + '" fill="none" stroke-linecap="round"/><path d="' + a[0] + '" stroke="' + l + '" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="0 9" opacity=".8"/></g>';
      });
      return out + '<path class="breath"' + o(100, 70) + ' d="M68 56C68 28 84 8 104 8C126 8 140 28 138 54C136 72 122 84 102 84C82 84 68 74 68 56Z" fill="' + c + '"/>' +
        '<path d="M80 30C86 18 98 14 108 16C96 22 88 30 84 44C80 42 78 36 80 30Z" fill="' + l + '" opacity=".45"/>' +
        eye(92, 58, 8) + eye(118, 58, 8) + '<path d="M99 71Q105 76 111 71" stroke="' + d + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g fill="' + d + '" opacity=".6"><circle cx="118" cy="26" r="4"/><circle cx="127" cy="38" r="2.6"/><circle cx="110" cy="19" r="2"/></g>';
    },
    /* 5 Mako: pointed snout, crescent tail */
    function (c, d, l) {
      return '<g class="tail"' + o(42, 64) + '><path d="M46 60C34 48 28 34 14 22C20 44 22 56 28 64C22 74 20 84 18 98C30 86 36 76 46 70Z" fill="' + d + '"/></g>' +
        '<g class="fin"' + o(104, 48) + '><path d="M86 49C94 30 104 20 120 14C116 28 118 38 122 48Z" fill="' + d + '"/></g>' +
        '<path d="M40 63C62 50 94 44 128 46C156 48 178 56 194 66C180 74 164 82 136 86C100 90 66 78 40 69Z" fill="' + c + '"/>' +
        '<path d="M52 72C80 70 122 72 194 66C176 78 156 86 128 87C98 89 74 80 52 72Z" fill="' + l + '"/>' +
        '<g class="fin fin-b"' + o(118, 76) + '><path d="M130 74C122 90 108 104 92 108C100 96 102 84 104 74Z" fill="' + d + '"/></g>' +
        '<path d="M62 70L54 80L70 74Z" fill="' + d + '"/>' +
        '<path d="M184 72C174 78 164 79 156 76C164 74 172 73 184 72Z" fill="#081526"/><path d="M180 73l-2 3-3-2.5-3 3-3-2.5-3 2.5-2-2" fill="none" stroke="#fff" stroke-width="1.4"/>' +
        '<g stroke="' + d + '" stroke-width="2" stroke-linecap="round" fill="none"><path d="M140 56q-4 9 0 18"/><path d="M133 56q-4 9 0 19"/><path d="M126 57q-4 9 0 18"/></g>' + eye(166, 61, 4.5);
    },
    /* 6 Megalodon: massive, scarred, rows of teeth */
    function (c, d, l) {
      return '<g class="tail"' + o(42, 66) + '><path d="M48 58C36 44 30 24 12 14C18 40 18 54 24 66C18 78 16 92 14 106C30 94 36 80 48 74Z" fill="' + d + '"/></g>' +
        '<g class="fin"' + o(98, 36) + '><path d="M74 40C80 20 92 8 110 2C108 18 112 28 120 36Z" fill="' + d + '"/></g>' +
        '<path d="M40 62C54 40 88 30 126 32C160 34 184 46 192 60L152 70L186 80C176 100 146 108 116 104C82 100 56 86 40 70Z" fill="' + c + '"/>' +
        '<path d="M56 82C78 100 112 106 142 104C160 102 176 94 184 84C150 92 96 94 56 82Z" fill="' + l + '"/>' +
        '<path d="M192 60L142 71L186 80Z" fill="#081526"/>' +
        '<path d="M189 60l-4 9-5-7-4 10-6-8-4 10-6-8-4 9-5-6-5 4z" fill="#fff"/>' +
        '<g class="jaw"' + o(142, 72) + '><path d="M142 71L187 80C180 94 160 100 146 92Z" fill="' + c + '"/><path d="M146 72l5-8 4 10 5-9 4 11 6-8 3 10 6-7 3 9 4-4 1 4z" fill="#fff"/></g>' +
        '<g class="fin fin-b"' + o(104, 90) + '><path d="M118 88C110 104 98 114 80 118C88 106 88 96 90 86Z" fill="' + d + '"/></g>' +
        '<g stroke="' + l + '" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M92 48l16 12"/><path d="M100 46l12 9"/></g>' +
        '<g stroke="' + d + '" stroke-width="3" stroke-linecap="round" fill="none"><path d="M138 50q-5 13 0 28"/><path d="M129 50q-5 14 0 30"/><path d="M120 52q-5 13 0 28"/></g>' +
        '<path d="M154 46l18 4" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>' + eye(165, 53, 4.5);
    },
    /* 7 Kraken: tall mantle, long arms, burning eyes */
    function (c, d, l) {
      var arms = [
        'M82 66C60 68 54 92 34 90C20 88 18 74 28 72C36 71 38 80 31 81', 'M88 70C74 84 80 108 56 112C44 113 40 102 50 100',
        'M96 72C92 90 104 104 88 116', 'M106 72C112 90 98 104 118 116', 'M114 70C130 84 122 106 146 110C158 111 162 100 152 98',
        'M120 66C142 68 146 94 168 90C182 86 182 72 172 71C164 71 163 80 170 80', 'M118 60C142 52 154 66 172 52C182 42 190 48 186 54'
      ];
      var out = '';
      arms.forEach(function (a, i) {
        var m = a.slice(1).split('C')[0].split(' ');
        out += '<g class="arm"' + o(+m[0], +m[1], -(i * .65).toFixed(2)) + '><path d="' + a + '" stroke="' + (i % 2 ? d : c) + '" stroke-width="' + (i === 6 ? 5 : 8) + '" fill="none" stroke-linecap="round"/><path d="' + a + '" stroke="' + l + '" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="0 8" opacity=".85"/></g>';
      });
      return out + '<g class="fin"' + o(100, 20) + '><path d="M90 22C74 20 66 30 66 42C76 36 84 34 90 36Z" fill="' + d + '"/><path d="M112 22C128 20 136 30 136 42C126 36 118 34 112 36Z" fill="' + d + '"/></g>' +
        '<path class="breath"' + o(101, 66) + ' d="M101 2C116 16 124 32 122 50C126 58 124 70 114 74C106 77 96 77 88 74C78 70 76 58 80 50C78 32 86 16 101 2Z" fill="' + c + '"/>' +
        '<path d="M101 10C94 20 90 30 90 40C94 34 100 30 108 28C108 20 105 14 101 10Z" fill="' + l + '" opacity=".4"/>' +
        '<g class="eye"' + o(90, 58) + '><path d="M82 55Q92 52 98 62Q86 66 82 55Z" fill="#ffe9a8"/><circle cx="91" cy="59" r="2.2" fill="#3a0c30"/></g>' +
        '<g class="eye"' + o(112, 58) + '><path d="M120 55Q110 52 104 62Q116 66 120 55Z" fill="#ffe9a8"/><circle cx="111" cy="59" r="2.2" fill="#3a0c30"/></g>' +
        '<g stroke="' + d + '" stroke-width="2" fill="none" stroke-linecap="round"><path d="M101 34v12"/><path d="M95 38v8"/><path d="M107 38v8"/></g>';
    },
    /* 8 Whale: the WhaleBet mark itself, with its spout */
    function (c, d, l) {
      return '<g class="breath"' + o(100, 70) + '><image href="assets/whale.svg" x="42" y="20" width="118" height="94" class="mark"/></g>' +
        '<g class="spout"' + o(80, 18) + ' stroke="' + l + '" stroke-width="3" fill="none" stroke-linecap="round"><path d="M160 36C160 22 160 18 160 12"/><path d="M160 14C154 4 146 6 144 14"/><path d="M160 14C166 4 174 6 176 14"/></g>';
    },
    /* 9 Leviathan: coiled sea serpent with a crest */
    function (c, d, l) {
      var spine = 'M26 96C20 70 40 56 58 70C74 82 88 106 110 96C132 86 108 66 106 50C104 30 122 20 142 28';
      var spikes = ''; [[27, 74, -50], [42, 62, -5], [58, 68, 35], [114, 91, 60], [117, 70, -55], [105, 52, -80], [108, 33, -45], [122, 23, -12]].forEach(function (p, i) {
        spikes += '<path class="spark" style="--d:' + (i * .3) + 's" d="M' + p[0] + ' ' + p[1] + 'm-6 -4l6 -12l6 12z" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')" fill="' + d + '"/>';
      });
      return '<g class="coil"' + o(100, 66) + '><g class="tail"' + o(26, 96) + '><path d="M26 98C18 108 10 110 4 106C10 104 14 98 14 90C8 90 6 86 6 82C16 82 26 86 31 94Z" fill="' + d + '"/></g>' + spikes +
        '<path d="' + spine + '" stroke="' + c + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
        '<path d="' + spine + '" stroke="' + l + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 8" opacity=".85"/>' +
        '<g class="fin"' + o(142, 22) + '><path d="M140 22C128 12 126 4 128 0C136 8 144 10 150 18ZM152 20C146 10 148 4 152 0C154 10 160 14 162 22Z" fill="' + d + '"/></g>' +
        '<path d="M130 26C140 16 162 18 176 28C186 35 192 38 196 40L164 42L190 50C178 58 156 56 142 46C136 42 132 36 130 26Z" fill="' + c + '"/>' +
        '<path d="M196 40L160 43L190 50Z" fill="#2a1604"/><path d="M193 41l-3 6-4-5-3 6-5-5-3 5-4-4z" fill="#fff"/>' +
        '<g class="jaw"' + o(160, 43) + '><path d="M158 43L190 50C180 60 164 58 156 50Z" fill="' + d + '"/><path d="M164 45l3-5 3 7 5-4 3 6 4-3 3 3z" fill="#fff"/></g>' +
        '<path class="whisker" d="M184 33C196 24 198 14 192 10" stroke="' + l + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        eye(160, 31, 4.5) + '<path d="M150 25l16 -1" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/></g>';
    }
  ];
  window.WBCreature = function (i, label) {
    var t = TONES[i];
    return '<svg class="cr cr-' + i + '" viewBox="0 0 200 120" ' + (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + ' focusable="false"><g class="swim">' + ART[i](t[0], t[1], t[2]) + '</g></svg>';
  };
  window.WBCreature.tones = TONES;
})();
