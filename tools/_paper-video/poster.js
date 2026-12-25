/* 動画の表紙（問い）と、SNS の見出し絵（分かったこと）。見出し絵は、書き出したあとに上下を少し切る。 */
const POSTERS = {
  hai: (lang, kind, seconds) => {
    const { bg, wash, text, lines, under } = K, ja = lang === 'ja', og = kind === 'og';
    bg('hai_key', { cy: .7 }); wash(1920, 0, 1080, 0, .94);
    text(1240, 220, 'HAI 2026', { size: 40, fill: K.LINK, ls: 5 });
    if (!og) {
      lines(1236, 340, ja ? ['人はロボットに', 'どうやって', '別れを告げる？'] : ['How do people', 'say goodbye', 'to a robot?'], { size: 84, lh: 122 });
      under(1240, 612, ja ? 560 : 440);
      return K.playMark(1302, 780, seconds, ja);
    }
    ja ? lines(1238, 330, ['別れを告げ、ロボットが', '応える機会も残した人は、', '{hi:ラポールが}', '{hi:高く評定された}'], { size: 59, lh: 98 })
      : lines(1238, 320, ['People who said goodbye', 'and gave the robot', 'a chance to respond', 'were {hi:rated higher}', '{hi:in rapport}'], { size: 54, lh: 84 });
    under(1240, ja ? 648 : 682, ja ? 378 : 262);
  },
  icmi: (lang, kind, seconds) => {
    const { bg, wash, text, lines, under } = K, ja = lang === 'ja', og = kind === 'og';
    bg('icmi_key', { cy: 0 }); wash(0, 0, 0, 470, .94);
    text(110, 110, 'ICMI 2026', { size: 40, fill: K.LINK, ls: 5 });
    if (!og) {
      ja ? lines(108, 214, ['ロボットとの会話がうまくいったか、AIで推定できる？'], { size: 66 }) : lines(108, 204, ['Can AI estimate how well', 'a conversation with a robot went?'], { size: 70, lh: 90 });
      under(110, ja ? 246 : 322, ja ? 1450 : 1100);
      return K.playMark(150, 930, seconds, ja);
    }
    ja ? lines(108, 208, ['言葉に、声と映像を足すと、{hi:ラポールをよりよく推定できた}'], { size: 62 })
      : lines(108, 200, ['Adding voice and video to words gave', '{hi:better estimates of rapport}'], { size: 66, lh: 84 });
    if (ja) text(110, 284, '人の評定との一致（CCC）  0.580 → {hi:0.656}', { size: 44, fill: K.SUB });
    else text(1010, 284, 'agreement (CCC) 0.580 → {hi:0.656}', { size: 44, fill: K.SUB });
  },
};
