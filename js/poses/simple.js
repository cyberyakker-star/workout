/* Built Simple calisthenics: dips, bench dips, inverted rows and weighted versions. */
window.POSES = window.POSES || {};
Object.assign(window.POSES, {
  dip: { bg: '#5560A8', head: [58.5, 25.5], face: [1, 0.1], N: [56.5, 36], H: [53, 64.5],
    lN: [[58.5, 81], [47, 86.5], [43, 84]], lF: [[56.5, 81.5], [45, 87.5], [41, 85]],
    aN: [[57.5, 46], [60.5, 56.5]], aF: [[56, 46.5], [59, 57]],
    props: [{ k: 'line', a: [38, 57.5], b: [82, 57.5], c: '$dark', w: 4, L: 'back' },
      { k: 'post', a: [42, 57.5], b: [42, 92], w: 4, L: 'back' }, { k: 'post', a: [78, 57.5], b: [78, 92], w: 4, L: 'back' }] },
  benchDip: { bg: '#5560A8', head: [54, 36], face: [1, 0.1], N: [51.5, 46], H: [53, 73],
    lN: [[70.5, 70.5], [72.5, 89.5], [79.5, 90.5]], lF: [[69, 71.5], [71, 90], [78, 91]],
    aN: [[41.5, 56.5], [45.5, 66.5]], aF: [[40.5, 57.5], [44.5, 67]],
    props: [{ k: 'bench', x: 18, y: 67, w: 30, h: 25, L: 'back' }] },
  invertedRow: { bg: '#A89A8A', head: [71.5, 54.5], face: [0.35, -1], N: [62, 60], H: [38, 74],
    lN: [[26, 82], [14.5, 89.5], [12.5, 84.5]], lF: [[25.5, 82.5], [13.5, 90], [11.5, 85]],
    aN: [[54, 54.5], [64.5, 50]], aF: [[53, 55.5], [63.5, 50.5]],
    props: [{ k: 'post', a: [92, 50], b: [92, 92], w: 4, L: 'back' }, { k: 'line', a: [92, 50], b: [64.5, 50], c: '$dark', w: 4, L: 'back' },
      { k: 'circle', at: [64.5, 50], r: 2.6, c: '$eq', L: 'front' }] }
});
// weighted versions: the same position with a weight on a dip belt
(function (P) {
  function plus(base, w) { var c = JSON.parse(JSON.stringify(P[base])); c.props = (c.props || []).concat([w]); return c; }
  P.weightedDip = plus('dip', { k: 'db', at: [55, 73], r: 5, L: 'front' });
  P.weightedPullUp = plus('pullUp', { k: 'db', at: [55, 57], r: 5, L: 'front' });
  P.weightedPushUp = plus('pushUp', { k: 'rect', x: 68, y: 60, w: 14, h: 5, rx: 2, rot: -18, c: '$eq', L: 'front' });
})(window.POSES);
