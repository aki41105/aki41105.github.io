/* ICMI 2026「実店舗での人とロボットの対話におけるラポールの推定」の解説動画。数字は論文の表と本文のもの。人数ごとの値（場面6）は、論文の図4の値を小数第2位までで使う。 */
FILMS.icmi = lang => {
  const { g, W, seg, ease, out, show, pop, group, pic, bg, pane, text, lines, card, rect, line, dot, arrow, under, bubble, INK, SUB, LINK, LINE, COLOR, TINT } = K;
  const { back, robot, person } = SHOP;
  const ja = lang === 'ja', L = (j, e) => ja ? j : e;
  const M = { words: [L('言葉', 'Words'), 'Gemini 2.5 Flash'], voice: [L('声', 'Voice'), 'HuBERT'], video: [L('映像', 'Video'), 'V-JEPA'] }, KEYS = ['words', 'voice', 'video'];
  const scenes = [];

  /* 1 題 */
  scenes.push([4.8, t => {
    bg('icmi_key', { cy: 0 }); K.wash(0, 0, 0, 420);
    text(120, 116, 'ICMI 2026', { size: 38, fill: LINK, ls: 5 });
    lines(118, 212, L(['ロボットとの会話がうまくいったか、AIで推定できる？'], ['Can AI estimate how well', 'a conversation with a robot went?']), { size: L(66, 70), lh: 92 });
    under(120, L(246, 338), L(1450, 1100), ease(seg(t, .4, 1.4)));
  }]);

  /* 2 実験室と店 */
  scenes.push([8.6, t => {
    const a = show(t, .1), b = show(t, 1.1);
    group(a, () => {
      text(505, 150, L('実験室', 'In a lab'), { size: 60, align: 'center', fill: SUB });
      pane('lab', 70, 190, 870, 580, { draw: () => { robot(t, 0, { x: 240, y: 511, h: 124 }); person('stand', t, 560, { y: 700, h: 340 }); } });
    });
    group(b, () => {
      text(1415, 150, L('お店', 'In a shop'), { size: 60, align: 'center', fill: LINK });
      pane('shop', 980, 190, 870, 580, { draw: () => {
        robot(t, seg(t, 4, 4.1) - seg(t, 5.6, 5.7), { x: 1180, y: 496, h: 124 });
        ['stand', 'customer_b', 'customer_c'].forEach((n, i) => { const o = show(t, 1.5 + i * 1.1); person(n, t + i, 1390 + i * 128 + 60 * (1 - o), { y: 706 + (i === 1 ? -12 : 0), h: 344, o }); });
      } });
    });
  }, [.4, 4.6, L('お店では、話す人の数も、会話の長さも、\nそのたびに違う。', 'In a real shop, group size and length\nvary from one conversation to the next.')],
     [4.7, 8.5, L('ドラッグストアの62セッション、97人を分析した。\n会話の長さは、12秒から227秒まで。', 'We analyzed 97 users in 62 sessions at a drugstore.\nThe conversations lasted from 12 to 227 seconds.')]]);

  /* 3 評定 */
  scenes.push([8.4, t => {
    bg('lab', { cy: 1, veil: .55 });
    text(W / 2, 118, L('ラポール ＝ 対人的なつながりと、息の合ったやりとり', 'Rapport: interpersonal warmth, mutual attentiveness, and coordination'), { size: 52, align: 'center', o: show(t, .5) });
    pic('annotators', 700, 850, 620, { o: show(t, .1) });
    group(show(t, 4.4), () => {
      card(1330, 300, 470, 330);
      text(1565, 372, L('推定する値', 'Target'), { size: 40, align: 'center', fill: SUB });
      text(1565, 470, L('3人の平均', 'Average of three'), { size: L(62, 50), align: 'center', fill: LINK });
      text(1565, 560, L('8項目・1〜5点', '8 items, 1 to 5'), { size: 44, align: 'center' });
    });
    arrow(1190, 465, 1305, 465, seg(t, 3.8, 4.4), { c: LINK, sw: 8 });
  }, [.3, 4.2, L('対話の動画を見た3人が、\n一人ひとりの{hi:ラポール}を評定した。', 'Three trained annotators watched the videos\nand rated each user’s {hi:rapport}.')],
     [4.3, 8.3, L('この点数を、AIが会話の記録から\nどこまで推定できるかを調べた。', 'We tested how well AI models\ncan estimate these scores.')]]);

  /* 4 3つの流れ */
  scenes.push([11.4, t => {
    const p = ease(seg(t, 6.4, 7.6));
    KEYS.forEach((k, i) => {
      const y = 175 + i * 235, o = show(t, .2 + i * 1.6);
      group(o, () => {
        card(110, y - 100, 1010, 205);
        pic(k, 235, y, k === 'words' ? 120 : 160, { mid: true });
        text(375, y + 22, M[k][0], { size: 62, fill: COLOR[k] });
        arrow(575, y, 660, y, 1, { c: COLOR[k] });
        text(700, y - 4, M[k][1], { size: L(46, 46) });
        text(700, y + 52, k === 'words' ? L('大規模言語モデル', 'large language model') : k === 'voice' ? L('音声のモデル', 'audio model') : L('映像のモデル', 'video model'), { size: 34, fill: SUB });
      });
      line([[1135, y], [1135 + 215 * p, y + (410 - y) * p]], { c: COLOR[k], sw: 8, o: p > 0 ? 1 : 0 });
    });
    const s = pop(t, 7.4, .45);
    group(s > 0 ? 1 : 0, () => { dot(0, 0, 165, '#fffaf0', LINK, 9); text(0, -14, L('平均', 'Average'), { size: L(76, 60), align: 'center', fill: LINK }); text(0, 54, L('ラポールの推定値', 'estimated rapport'), { size: L(33, 32), align: 'center', fill: SUB }); }, { x: 1540, y: 410, s });
    text(1540, 660, L('重みは 言葉 1/2・声 1/4・映像 1/4', 'weights: words 1/2, voice 1/4, video 1/4'), { size: L(38, 34), align: 'center', fill: SUB, o: show(t, 8.2) });
  }, [.3, 6.2, L('{words:言葉}は、追加の学習をしていない言語モデルに。\n{voice:声}と{video:映像}は、それぞれのモデルに推定させた。', 'A language model read the {words:words}, with no extra training.\nSeparate models handled {voice:voice} and {video:video}.')],
     [6.3, 11.3, L('そして、別々に出した推定値を平均した。', 'Then we averaged their predictions.')]]);

  /* 5 結果 */
  scenes.push([9.2, t => {
    text(140, 122, L('評定との一致（CCC）', 'Agreement with the ratings (CCC)'), { size: 56 });
    text(1780, 120, L('1に近いほど、よく合っている', 'closer to 1 is better'), { size: 38, fill: SUB, align: 'right' });
    [['video', L('映像だけ', 'Video only'), .310, .6], ['voice', L('声だけ', 'Voice only'), .460, 1.2], ['words', L('言葉だけ', 'Words only'), .580, 1.8], ['all', L('3つの平均', 'All 3, averaged'), .656, 4.4]].forEach(([k, s, v, a], i) => {
      const y = 180 + i * 162, p = out(seg(t, a, a + 1.1)), w = 1500 * v * p, o = show(t, a - .3);
      text(500, y + 78, s, { size: 54, align: 'right', fill: COLOR[k], o });
      if (p > 0) rect(540, y, Math.max(w, 24), 118, { fill: TINT[k], stroke: COLOR[k], sw: 5, r: 14 });
      text(540 + Math.max(w, 24) + 28, y + 80, (v * p).toFixed(3), { size: k === 'all' ? 78 : 62, fill: COLOR[k], o: seg(t, a, a + .2) });
    });
  }, [.3, 4.2, L('ひとつだけなら、{words:言葉}からの推定が\nいちばんよく合っていた。', 'On its own, the estimate from {words:words}\nmatched the human ratings best.')],
     [4.3, 9.1, L('声と映像を足すと、さらによくなった。\n調べた組み合わせの中で、いちばん高い値。', 'Adding voice and video improved it further:\nthe best of all the combinations we compared.')]]);

  /* 6 人数 */
  const D = { words: [.59, .53, .72], voice: [.52, .46, .20], video: [.50, .29, .04] };
  scenes.push([9, t => {
    const X = i => 560 + i * 400, Y = v => 720 - v * 700, p = [seg(t, 1, 1.9), seg(t, 1.9, 2.8)];
    text(140, 122, L('人数ごとの、評定との一致（CCC）', 'Agreement by group size (CCC)'), { size: 56 });
    [0, .2, .4, .6, .8].forEach(v => { line([[430, Y(v)], [1385, Y(v)]], { c: LINE, sw: 3 }); text(400, Y(v) + 13, v.toFixed(1), { size: 36, fill: SUB, align: 'right' }); });
    [28, 56, 13].forEach((n, i) => { text(X(i), 782, L(`${i + 1}人で会話`, ['1 person', '2 people', '3 people'][i]), { size: 44, align: 'center' }); text(X(i), 826, L(`${n}人分`, `${n} users`), { size: 32, align: 'center', fill: SUB }); });
    KEYS.forEach(k => {
      const v = D[k], pts = [[X(0), Y(v[0])]];
      p.forEach((q, i) => { if (q > 0) pts.push([X(i) + 400 * q, Y(v[i] + (v[i + 1] - v[i]) * q)]); });
      if (t > .5) { line(pts, { c: COLOR[k], sw: 9 }); v.forEach((u, i) => { if (!i || p[i - 1] >= 1) dot(X(i), Y(u), 15, '#fffaf0', COLOR[k], 8); }); }
      text(X(2) + 44, Y(v[2]) + 16, `${M[k][0]} ${v[2].toFixed(2)}`, { size: 50, fill: COLOR[k], o: show(t, 2.8) });
    });
  }, [.3, 4.6, L('人数が増えると、{voice:声}や{video:映像}は、評定との一致が下がった。\n{words:言葉}を読む言語モデルは、3人でも高いまま。', 'In larger groups, {voice:voice} and {video:video} agreed less with the ratings.\nThe {words:language model} still agreed well, even with three people.')],
     [4.7, 8.9, L('ただし、3人での会話は13人分だけ。\nもっと多くのデータで確かめる必要がある。', 'But we had only 13 users in groups of three,\nso this needs to be checked with more data.')]]);

  /* 7 注意 */
  scenes.push([5.8, t => {
    back(); robot(t); person('stand', t, 930);
    bubble(1030, 268, L('本人の気持ちは？', 'My own feelings?'), { side: -1, size: 50, p: pop(t, .6) });
  }, [.3, 5.7, L('推定しているのは、第三者から見たラポール。\n本人の気持ちそのものではない。', 'The models estimate rapport as seen by observers,\nnot what the users themselves felt.')]]);

  /* 8 まとめ */
  scenes.push([5.4, t => bg('icmi_key', { cy: 1 }), [.3, 5.3, L('{voice:声}や{video:映像}には、{words:言葉}を読む言語モデルだけでは\nとらえられない手がかりがあった。', '{voice:Voice} and {video:video} held cues to rapport\nthat the {words:language model} alone did not capture.')]]);

  /* 9 おわり */
  scenes.push([4.6, t => {
    group(show(t, .2), () => robot(t, 1, { x: 1610, y: 880, h: 340 }));
    text(150, 260, 'ICMI 2026', { size: 40, fill: LINK, ls: 5 });
    lines(150, 370, ['Multimodal Rapport Estimation', 'in Real-World HRI'], { size: 76, lh: 106 });
    under(152, 516, 520, ease(seg(t, .3, 1)));
    lines(150, 630, ['Akihiro Sakuramoto, Takato Hayashi, Ryo Miyoshi,', 'Yuki Okafuji, Shogo Okada'], { size: 40, fill: SUB, lh: 58 });
    text(150, 810, 'doi.org/10.1145/3776574.3831184', { size: 44, fill: LINK }); text(150, 880, `aki41105.github.io/icmi2026${L('-ja', '')}.html`, { size: 44, fill: LINK });
  }]);
  return K.film(['shop', 'lab', 'icmi_key', 'robot', 'robot_wave', 'stand', 'customer_b', 'customer_c', 'annotators', 'words', 'voice', 'video'], scenes);
};
