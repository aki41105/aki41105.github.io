/* HAI 2026「終わり方とラポール」の解説動画。数字は論文の本文・図2・表2にあるものだけを使う。 */
const SHOP = (() => {
  const { pic, bg, group, g, seg } = K, FLOOR = 866, TOP = 474, P = 566, R = 204;
  const shade = (x, y, w, o = 1) => group(o, () => { g.fillStyle = 'rgba(70,52,40,.13)'; g.beginPath(); g.ellipse(x, y, w, w * .13, 0, 0, 7); g.fill(); });
  const back = () => bg('shop', { cy: 1 });
  const robot = (t, wave = 0, { x = 520, y = TOP, h = R } = {}) => { shade(x, y - 3, h * .3); pic(wave > .5 ? 'robot_wave' : 'robot', x, y, h, { r: wave > .5 ? Math.sin(t * 9) * .035 : Math.sin(t * 2.2) * .008 }); };
  const person = (n, t, x, { y = FLOOR, h = P, rock = .01, speed = 3, o = 1, flip = false } = {}) => { shade(x, y - 4, h * .15, o); pic(n, x, y, h, { r: Math.sin(t * speed) * rock, o, flip }); };
  const walker = (ns, t, x, { y = FLOOR, h = P, o = 1, flip = false } = {}) => { shade(x, y - 4, h * .17, o); K.walk(ns, t, x, y, h, { o, flip }); };
  return { FLOOR, TOP, P, R, back, robot, person, walker, shade };
})();

FILMS.hai = lang => {
  const { g, W, seg, ease, out, show, pop, group, pic, bg, pane, text, lines, card, rect, line, dot, under, ring, mark, bubble, INK, SUB, LINK, LINE, COLOR, TINT } = K;
  const { FLOOR, back, robot, person, walker } = SHOP;
  const ja = lang === 'ja', L = (j, e) => ja ? j : e;
  const BYE = L('またね', 'Bye!'), REPLY = L('またね！', 'Bye-bye!');
  const NAME = { dep: L('挨拶せず離脱', 'Departure without leave-taking'), uni: L('一方的クロージング', 'Unilateral closing'), coord: L('協調的クロージング', 'Coordinated closing') };
  const TWO = { dep: L(['挨拶せず離脱'], ['Departure without', 'leave-taking']), uni: L(['一方的クロージング'], ['Unilateral closing']), coord: L(['協調的クロージング'], ['Coordinated closing']) };
  const N = { dep: 38, uni: 21, coord: 42 }, KEYS = ['dep', 'uni', 'coord'];
  const people = n => L(`${n}人`, `${n} users`);

  /* 上の帯：タイプの名前と、2つの問いの答え。 */
  const band = (t, k, act, chance, a1, a2) => {
    card(60, 40, 1800, 124, show(t, .1));
    text(104, 120, NAME[k], { size: ja ? 58 : 48, fill: COLOR[k], o: show(t, .1) });
    [[L('別れの行為', 'Leave-taking act'), act, L(830, 832), a1], [L('応答の機会', 'Chance to respond'), chance, L(1190, 1212), a2]].forEach(([s, ok, x, a]) => {
      const size = L(42, 36);
      text(x, 117, s, { size, fill: SUB, o: show(t, .2) });
      mark(x + K.width(s, size) + 46, 102, ok, pop(t, a), ok ? '#2f7a5b' : '#8492a5');
    });
    text(1826, 122, people(N[k]), { size: ja ? 56 : 42, fill: COLOR[k], align: 'right', o: show(t, a2 + .5) });
  };

  const scenes = [
    /* 1 題 */
    [4.2, t => {
      bg('hai_key', { cy: .7 }); K.wash(1920, 0, 1130, 0, .88);
      lines(1300, 330, L(['人はロボットに', 'どうやって', '別れを告げる？'], ['How do people', 'say goodbye', 'to a robot?']), { size: 80, lh: 116 });
      under(1300, 590, L(540, 440), ease(seg(t, .4, 1.2)));
      text(1302, 236, 'HAI 2026', { size: 38, fill: LINK, ls: 5 });
      lines(1302, 670, L(['店頭ロボットとの会話の', '「終わり方」を調べた研究'], ['A study of how conversations', 'with a shop robot end']), { size: 40, fill: SUB, lh: 58 });
    }],

    /* 2 店とアンケート */
    [9.4, t => {
      back();
      const go = seg(t, 5.6, 8.8), x = 930 + 1150 * go, sheet = show(t, 4.9) * (1 - seg(t, 8.9, 9.3));
      robot(t, seg(t, .3, .5) - seg(t, 1.9, 2));
      go > 0 ? walker(['walk1', 'walk2'], t, x) : person('stand', t, x);
      [0, 1, 2, 3].forEach(i => { const a = 1.2 + i * .85, p = Math.min(pop(t, a, .25), 1 - seg(t, a + .7, a + .82)); i % 2 ? bubble(446, 304, '・・・', { side: 1, size: 40, p }) : bubble(960, 292, '・・・', { side: -1, size: 40, p }); });
      pic('sheet', 1000, 470, 270, { mid: true, o: sheet, r: -.06 + .05 * Math.sin(t * 2) });
    }, [.3, 4.7, L('お店のロボットには、いつでも話しかけられて、\nいつでも立ち去れる。', 'In a shop, people can start talking to a robot,\nand walk away, whenever they like.')],
       [4.8, 9.3, L('会話の質を知りたくても、\nアンケートに答えてもらうのは難しい。', 'So it is hard to ask them, with a questionnaire,\nhow good the conversation was.')]],

    /* 3 終わりに注目 */
    [4.8, t => {
      back();
      robot(t, seg(t, 2.3, 2.4));
      person(t < .7 ? 'stand' : 'wave', t, 930, { rock: t < .7 ? .01 : .018, speed: 8 });
      bubble(960, 292, BYE, { side: -1, size: 54, p: pop(t, .8) });
      bubble(446, 304, REPLY, { side: 1, size: 48, p: pop(t, 2.3) });
      ring(730, 330, 500, 275, ease(seg(t, 1.3, 2.2)));
      lines(1290, 320, L(['会話の', '「終わり方」'], ['How the', 'conversation ends']), { size: L(76, 62), fill: LINK, lh: 100, o: show(t, 1.7) });
    }, [.3, 4.7, L('そこで、だれもが必ず見せる\n会話の{hi:「終わり方」}に注目した。', 'So we looked at something everyone does:\n{hi:how they end the conversation.}')]],

    /* 4〜6 3つのタイプ */
    [5.4, t => {
      back();
      const go = seg(t, .7, 5.2);
      robot(t);
      go > 0 ? walker(['walk1', 'walk2'], t, 930 + 1150 * go) : person('stand', t, 930);
      band(t, 'dep', false, false, 1.6, 2.4);
    }, [.3, 5.3, L('ひとつめは、別れの行為をせずに立ち去る人。', 'Some people walk away without a goodbye.')]],
    [6, t => {
      back();
      const go = seg(t, .9, 5.4), x = 930 + 1150 * go;
      robot(t, seg(t, 2.9, 3) - seg(t, 4.6, 4.7));
      go > 0 ? walker(['walkwave1', 'walkwave2'], t, x) : person('stand', t, x);
      bubble(x + 10, 296, BYE, { side: -1, size: 54, p: pop(t, 1) });
      band(t, 'uni', true, false, 1.5, 2.6);
    }, [.3, 5.9, L('ふたつめは、「またね」と言うけれど、\nロボットが応える前に行ってしまう人。', 'Some say goodbye,\nbut leave before the robot can respond.')]],
    [7.4, t => {
      back();
      const go = seg(t, 4.7, 7.6), wave = t > .7 && t < 4.7, x = 930 + 900 * go;
      robot(t, seg(t, 2.2, 2.3) - seg(t, 5.6, 5.7));
      go > 0 ? walker(['lookback', 'walk2'], t * .5, x) : person(wave ? 'wave' : 'stand', t, x, { rock: wave ? .018 : .01, speed: 8 });
      bubble(960, 296, BYE, { side: -1, size: 54, p: pop(t, .9) * (1 - seg(t, 4.5, 4.7)) });
      bubble(446, 306, REPLY, { side: 1, size: 46, p: pop(t, 2.3) * (1 - seg(t, 5.4, 5.6)) });
      band(t, 'coord', true, true, 1.4, 2.6);
    }, [.3, 7.3, L('みっつめは、別れを告げ、\nロボットが応える機会も残す人。', 'Others say goodbye and give the robot\na chance to respond.')]],

    /* 7 内訳 */
    [5, t => {
      text(W / 2, 128, L('62セッション・101人の終わり方', 'How 101 users ended 62 sessions'), { size: 58, align: 'center', o: show(t, .1) });
      KEYS.forEach((k, i) => {
        const o = show(t, .3 + i * .35), x = 90 + i * 590, y = 190 + 24 * (1 - o);
        group(o, () => {
          card(x, y, 560, 640);
          pane('end_' + k, x + 18, y + 18, 524, 350, { cx: .5, cy: .8 });
          lines(x + 280, y + (TWO[k].length > 1 ? 428 : 452), TWO[k], { size: ja ? 48 : 42, fill: COLOR[k], align: 'center', lh: 52 });
          text(x + 280, y + 580, people(Math.round(N[k] * out(seg(t, .5 + i * .35, 1.5 + i * .35)))), { size: 84, fill: COLOR[k], align: 'center' });
        });
      });
    }, [.3, 4.9, L('101人の終わり方は、この3つに分かれた。', 'The 101 users fell into these three types.')]],

    /* 8 評定 */
    [5, t => {
      bg('lab', { cy: 1, veil: .55 });
      pic('annotators', 960, 850, 640, { o: show(t, .1) });
      text(W / 2, 130, L('ラポール ＝ 対人的なつながりと、息の合ったやりとり', 'Rapport: interpersonal warmth, mutual attentiveness, and coordination'), { size: 52, align: 'center', o: show(t, .8) });
    }, [.3, 4.9, L('対話の動画を見た3人が、\n一人ひとりの{hi:ラポール}を1〜5点で評定した。', 'Three trained annotators watched the videos\nand rated each user’s {hi:rapport} from 1 to 5.')]],
  ];

  /* 9 ラポールの比べ。形は論文の図2（総合スコア）から読み取った。外れ値の点は描かない。 */
  const Y = v => 748 - (v - 1) * 134;
  const BOX = {
    dep: { q: [1.26, 2.60, 2.96, 3.99, 4.71], d: [[4.713, 57], [4.41, 82], [4.07, 96], [3.74, 95], [3.41, 102], [3.07, 122], [2.87, 128], [2.6, 116], [2.41, 100], [2.07, 70], [1.74, 51], [1.26, 37]] },
    uni: { q: [2.30, 3.13, 3.63, 3.93, 4.75], d: [[4.753, 40], [4.41, 74], [4.07, 108], [3.67, 128], [3.41, 120], [3.07, 93], [2.74, 61], [2.3, 31]] },
    coord: { q: [3.42, 4.05, 4.24, 4.51, 4.87], d: [[4.873, 51], [4.67, 91], [4.51, 119], [4.34, 127], [4.17, 114], [3.91, 66], [3.62, 36], [3.34, 39], [3.17, 33], [2.96, 17]] },
  };
  const rain = (k, x, p) => {
    if (p <= 0) return;
    const b = BOX[k], y = v => Y(b.q[2] + (v - b.q[2]) * p), hx = x - 26, pts = b.d.map(([v, w]) => [hx - w * 1.05 * p, y(v)]);
    const curve = () => pts.forEach((c, i) => { if (!i) return g.lineTo(...c); const q = pts[i - 1], r = pts[i - 2] || q, s = pts[i + 1] || c; g.bezierCurveTo(q[0] + (c[0] - r[0]) / 6, q[1] + (c[1] - r[1]) / 6, c[0] - (s[0] - q[0]) / 6, c[1] - (s[1] - q[1]) / 6, ...c); });
    group(.6, () => { g.beginPath(); g.moveTo(hx, pts[0][1]); curve(); g.lineTo(hx, pts.at(-1)[1]); g.fillStyle = TINT[k]; g.fill(); });
    g.beginPath(); curve(); g.strokeStyle = COLOR[k]; g.lineWidth = 5; g.stroke();
    line([[x + 42, y(b.q[0])], [x + 42, y(b.q[4])]]); [0, 4].forEach(i => line([[x + 20, y(b.q[i])], [x + 64, y(b.q[i])]]));
    rect(x, y(b.q[3]), 84, y(b.q[1]) - y(b.q[3]), { fill: TINT[k], stroke: INK, r: 6 });
    line([[x + 4, y(b.q[2])], [x + 80, y(b.q[2])]], { sw: 10 });
  };
  const bracket = (x1, x2, y, s, o) => group(o, () => { line([[x1, y + 18], [x1, y], [x2, y], [x2, y + 18]], { c: LINK }); text((x1 + x2) / 2, y - 14, s, { size: 38, align: 'center', fill: LINK }); });
  scenes.push([7.4, t => {
    const X = { dep: 640, uni: 1000, coord: 1360 };
    [1, 2, 3, 4, 5].forEach(v => { line([[400, Y(v)], [1560, Y(v)]], { c: LINE, sw: 3 }); text(368, Y(v) + 14, v, { size: 40, align: 'right', fill: SUB }); });
    group(1, () => text(0, 0, L('ラポール総合スコア', 'Total rapport score'), { size: 40, fill: SUB, align: 'center' }), { x: 270, y: Y(3), r: -Math.PI / 2 });
    KEYS.forEach((k, i) => { rain(k, X[k], out(seg(t, .5 + i * .5, 1.5 + i * .5))); text(X[k] - 10, 812, L({ dep: '挨拶せず離脱', uni: '一方的', coord: '協調的' }, { dep: 'Departure', uni: 'Unilateral', coord: 'Coordinated' })[k] + ` (${N[k]})`, { size: 40, align: 'center', fill: COLOR[k] }); });
    bracket(X.dep + 42, X.coord + 42, 78, 'p < .001', show(t, 3)); bracket(X.uni + 42, X.coord + 42, 156, 'p < .05', show(t, 3.5));
    lines(1610, 440, L(['箱の中の線は', '中央値'], ['Line in the box:', 'median']), { size: 32, fill: SUB, o: show(t, 2) });
  }, [.3, 7.3, L('{coord:協調的クロージング}の人は、\nほかの2タイプより、ラポールが高く評定された。', 'Users with {coord:coordinated closings}\nwere rated higher in rapport than the other two types.')]]);

  /* 10 対話量の調整 */
  scenes.push([7.2, t => {
    text(170, 150, L('対話量などをそろえて比べたときの、総合スコアの差', 'Differences in total score, adjusted for dialogue quantity'), { size: L(54, 50) });
    line([[860, 215], [860, 730]], { c: INK, sw: 4 }); line([[1300, 215], [1300, 730]], { c: LINE, sw: 4, dash: [2, 14] });
    text(860, 790, L('差なし', '0'), { size: 38, align: 'center', fill: SUB }); text(1300, 790, L('0.5点', '0.5 points'), { size: 38, align: 'center', fill: SUB });
    [[L('協調的 − 挨拶せず離脱', 'Coordinated − Departure'), .26, '.567'], [L('協調的 − 一方的', 'Coordinated − Unilateral'), .15, '1.00'], [L('一方的 − 挨拶せず離脱', 'Unilateral − Departure'), .11, '1.00']].forEach(([s, v, pv], i) => {
      const p = out(seg(t, .5 + i * .35, 1.5 + i * .35)), y = 300 + i * 165, x = 860 + v * 880 * p;
      text(810, y + 16, s, { size: L(46, 42), align: 'right' });
      line([[860, y], [x, y]], { c: '#7d92ab', sw: 14 }); dot(x, y, 22, '#fffaf0', '#4f6b8a', 10);
      text(1400, y + 17, `+${v.toFixed(2)}`, { size: 52, o: show(t, 1.2 + i * .35) }); text(1580, y + 15, `p = ${pv}`, { size: 40, fill: SUB, o: show(t, 1.2 + i * .35) });
    });
  }, [.3, 7.1, L('ただし、話した量などの違いを調整すると、\nタイプの間に有意な差は残らなかった。', 'But once we adjusted for the amount of dialogue,\nno significant difference between types remained.')]]);

  /* 11 まとめ */
  scenes.push([5.4, t => bg('end_coord', { cy: .6 }), [.3, 5.3, L('終わり方は、会話の質を知る\n{hi:手がかりのひとつ}になるかもしれない。', 'How a conversation ends\nmay be {hi:one cue to how well it went.}')]]);

  /* 12 おわり */
  scenes.push([4.6, t => {
    group(show(t, .2), () => robot(t, 1, { x: 1610, y: 880, h: 340 }));
    text(150, 230, 'HAI 2026', { size: 40, fill: LINK, ls: 5 });
    lines(150, 330, ['Examining the Relationship between', 'User Closing Behavior and Rapport', 'in Real-World Human-Robot Interaction'], { size: 64, lh: 90 });
    under(152, 552, 520, ease(seg(t, .3, 1)));
    lines(150, 650, ['Akihiro Sakuramoto, Takato Hayashi, Ryo Miyoshi,', 'Yuki Okafuji, Shogo Okada'], { size: 40, fill: SUB, lh: 58 });
    text(150, 830, 'doi.org/10.1145/3841580.3845665', { size: 44, fill: LINK }); text(150, 900, `aki41105.github.io/hai2026${L('-ja', '')}.html`, { size: 44, fill: LINK });
  }]);

  return K.film(['shop', 'lab', 'hai_key', 'end_dep', 'end_uni', 'end_coord', 'robot', 'robot_wave', 'stand', 'wave', 'walk1', 'walk2', 'walkwave1', 'walkwave2', 'lookback', 'annotators', 'sheet'], scenes);
};
