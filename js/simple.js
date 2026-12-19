/* Built Simple (BUILTSIMPLE on YouTube): minimal equipment, mostly bodyweight,
   full body twice a week with the 2-5-15 rule — each muscle 2× a week, about
   5 hard sets per muscle per session, about 15 hard sets per session.
   Progress by adding reps, then moving to a harder version, then adding weight.
   Strength every week; carries, rotations and jumps rotate in 4-week blocks.
   Missed a day? The rotation just picks up where you left off. */

/* ---------- new moves ---------- */
EX_DB.push(
  { name: "Dip", pat: "pushH", eq: "dip", flags: [] },
  { name: "Bench Dip", pat: "pushH", eq: "bw", flags: [] },
  { name: "Band-Assisted Dip", pat: "pushH", eq: "dip", flags: [] },
  { name: "Weighted Dip", pat: "pushH", eq: "dip", flags: [] },
  { name: "Weighted Push-up", pat: "pushH", eq: "bw", flags: [] },
  { name: "Feet-Elevated Pike Push-up", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Assisted Chin-up", pat: "pullV", eq: "band", flags: ["overhead"] },
  { name: "Weighted Pull-up", pat: "pullV", eq: "bar", flags: ["overhead"] },
  { name: "Weighted Chin-up", pat: "pullV", eq: "bar", flags: ["overhead"] },
  { name: "Feet-Elevated Inverted Row", pat: "pullH", eq: "bar", flags: [] }
);
Object.assign(POSE_OF, {
  "Dip": "dip", "Band-Assisted Dip": "dip", "Bench Dip": "benchDip", "Weighted Dip": "weightedDip",
  "Weighted Pull-up": "weightedPullUp", "Weighted Chin-up": "weightedPullUp", "Weighted Push-up": "weightedPushUp",
  "Feet-Elevated Pike Push-up": "downDog", "Inverted Row": "invertedRow", "Feet-Elevated Inverted Row": "invertedRow", "Table Row": "invertedRow"
});
Object.assign(CUE_LIB, {
  "dip": ["Hands on the bars, arms straight, shoulders down", "Lower until your upper arms are about level", "Lean a little forward and push back up"],
  "bench dip": ["Hands on a bench or chair behind you, fingers forward", "Bend your elbows straight back to lower", "Push back up — bend your knees to make it easier"],
  "band-assisted dip": ["Loop a band across the bars and kneel on it", "Lower until your upper arms are about level", "Push back up, shoulders down"],
  "weighted dip": ["Weight on a dip belt or held between your feet", "Lower under control, upper arms about level", "Push up hard, shoulders down"],
  "weighted pull-up": ["Weight on a dip belt or held between your feet", "Pull your chest to the bar", "Lower all the way, under control"],
  "weighted chin-up": ["Palms facing you, weight on a belt or between your feet", "Pull your chin over the bar", "Lower all the way, under control"],
  "assisted chin-up": ["Band looped on the bar under a knee or foot", "Palms facing you, pull your chin over the bar", "Lower all the way down"],
  "weighted push-up": ["A backpack or plate on your upper back", "Body in one straight line", "Chest to the floor, press up"],
  "feet-elevated pike push-up": ["Feet up on a bench, hips high", "Lower the top of your head toward the floor just in front of your hands", "Press back up — elbows at about 45°"],
  "inverted row": ["Under your dip bars or a low bar, body straight", "Pull your chest to the bar", "Lower slowly — bend your knees to make it easier"],
  "feet-elevated inverted row": ["Feet up on a bench, body straight under the bar", "Pull your chest to the bar", "Lower slowly"]
});
["dip", "bench dip", "band-assisted dip", "weighted dip", "weighted pull-up", "weighted chin-up", "assisted chin-up", "weighted push-up",
 "feet-elevated pike push-up", "feet-elevated inverted row"].forEach(function (k) { VIDEO_LIB[k] = []; });

/* ---------- versions: easiest to hardest ---------- */
var LADDERS = {
  pullup: ["Band-Assisted Pull-up", "Negative Pull-up", "Pull-up", "Weighted Pull-up"],
  chinup: ["Assisted Chin-up", "Chin-up", "Weighted Chin-up"],
  dip: ["Bench Dip", "Band-Assisted Dip", "Dip", "Weighted Dip"],
  pushup: ["Incline Push-up", "Push-up", "Feet-Elevated Push-up", "Weighted Push-up"],
  pike: ["Band Overhead Press", "Pike Push-up", "Feet-Elevated Pike Push-up"],
  row: ["Band Row", "Inverted Row", "Feet-Elevated Inverted Row"],
  squat: ["Box Squat", "Bodyweight Squat", "Goblet Squat"],
  split: ["Split Squat", "Bulgarian Split Squat"],
  hinge: ["KB Deadlift", "Single-Leg Romanian Deadlift"],
  bridge: ["Glute Bridge", "Single-Leg Glute Bridge", "DB Hip Thrust"]
};
// where each person starts (anyone else starts at the easiest version)
var RUNG_START = {
  anthony: { pullup: "Pull-up", chinup: "Chin-up", dip: "Dip", pushup: "Push-up", pike: "Pike Push-up", row: "Inverted Row",
    squat: "Goblet Squat", split: "Bulgarian Split Squat", hinge: "Single-Leg Romanian Deadlift", bridge: "DB Hip Thrust" },
  her: { pullup: "Band-Assisted Pull-up", chinup: "Assisted Chin-up", dip: "Bench Dip", pushup: "Incline Push-up", pike: "Band Overhead Press",
    row: "Band Row", squat: "Goblet Squat", split: "Split Squat", hinge: "KB Deadlift", bridge: "DB Hip Thrust" }
};
var ONE_SIDE = { "Split Squat": 1, "Bulgarian Split Squat": 1, "Single-Leg Romanian Deadlift": 1, "Single-Leg Glute Bridge": 1 };
var RUNG_NOTES = { "Inverted Row": "Under your dip bars or a low bar", "Feet-Elevated Inverted Row": "Under the dip bars, feet on a bench",
  "Band Row": "Band around a post or door anchor", "Bench Dip": "Hands on a bench or sturdy chair", "Band-Assisted Pull-up": "Band looped on the bar" };
function rungOf(id, lad) {
  var L = LADDERS[lad] || [], mine = (cfgGet(id).rungs || {})[lad];
  if (L.indexOf(mine) !== -1) return mine;
  var s = (RUNG_START[id] || {})[lad];
  return L.indexOf(s) !== -1 ? s : L[0];
}
function setRung(id, lad, name) { var c = cfgGet(id); c.rungs = c.rungs || {}; c.rungs[lad] = name; cfgSet(id, c); }
function rungStep(id, lad, d) { var L = LADDERS[lad] || [], i = L.indexOf(rungOf(id, lad)); return i === -1 ? null : L[i + d] || null; }
// a plan item that names a ladder becomes the person's current version of it
function ladderItem(id, raw) {
  var name = rungOf(id, raw.ladder), sch = String(raw.scheme).replace(/\s*\/\s*side/i, '');
  return { name: name, scheme: sch + (ONE_SIDE[name] ? ' / side' : ''), note: RUNG_NOTES[name] || '', ladder: raw.ladder };
}

/* ---------- finisher: carries, rotations, jumps — 4 weeks each ---------- */
var FINISHER_BLOCKS = [
  { name: "Carries", items: [{ name: "Farmer Carry", scheme: "2 × 30s" }, { name: "Suitcase Carry", scheme: "2 × 20s / side" }] },
  { name: "Rotations", items: [{ name: "Half-Kneeling Band Chop", scheme: "2 × 10 / side" }, { name: "KB Halo", scheme: "2 × 8" }] },
  { name: "Jumps", items: [{ name: "Pogo Hops", scheme: "2 × 20s" }, { name: "Broad Jump", scheme: "2 × 5" }] }
];
function finisherBlock(date) {
  var d = date || new Date(), start = Date.UTC(2026, 0, 5);      // a Monday
  var w = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - start) / 6048e5);
  w = ((w % 12) + 12) % 12;
  var b = FINISHER_BLOCKS[Math.floor(w / 4)];
  return { label: "Pair · finisher", title: "Finisher · " + b.name + " · week " + (w % 4 + 1) + " of 4", items: b.items };
}

/* ---------- the two full-body days ---------- */
function builtSimpleSessions(who) {
  var her = who === 'her';
  // name = the starting version (the person's current one is picked when the day is built)
  function L(lad, scheme) { return { ladder: lad, scheme: scheme, name: (RUNG_START[who] || {})[lad] || LADDERS[lad][0] }; }
  function warm() {
    return { label: "Warm-up · no equipment", items: [
      { name: "Arm Circles", scheme: "30s" },
      { name: "Band Pull-Apart", scheme: "1 × 15" },
      her ? { name: "Glute Bridge", scheme: "1 × 12" } : { name: "Scap Pull-up", scheme: "1 × 8" },
      { name: "Bodyweight Squat", scheme: "1 × 10" },
      { name: "World's Greatest Stretch", scheme: "30s / side" } ] };
  }
  var PAIR = "alternate the two · rest 40s";
  var quick = [[0, 0, 1], [0, 3, 1], [1, 0, 2], [1, 1, 2], [2, 0, 2], [2, 1, 2]];   // short: 2 warm-ups + the first two pairs at 2 sets
  return [
    { key: "fa", label: "Full Body A", type: "strength", title: "Full Body A", focus: "Pull-ups, dips, squats", dur: "40 min", quick: quick,
      groups: [warm(),
        { label: "Pair 1 · " + PAIR, items: [L("pullup", "3 × 5–8"), L("dip", "3 × 6–10")] },
        { label: "Pair 2 · " + PAIR, items: [L("squat", "3 × 8–12"), L("hinge", "2 × 8–10")] },
        { label: "Pair 3 · " + PAIR, items: [L("pushup", "2 × 10–20"), L("row", "2 × 8–12")] },
        { label: "Pair · finisher", block: true, items: FINISHER_BLOCKS[0].items }] },
    { key: "fb", label: "Full Body B", type: "strength", title: "Full Body B", focus: "Chin-ups, presses, lunges", dur: "40 min", quick: quick,
      groups: [warm(),
        { label: "Pair 1 · " + PAIR, items: [L("chinup", "3 × 5–8"), L("pike", "3 × 6–10")] },
        { label: "Pair 2 · " + PAIR, items: [L("split", "3 × 8–10"), L("bridge", "2 × 10–15")] },
        { label: "Pair 3 · " + PAIR, items: [L("dip", "2 × 8–12"), L("row", "2 × 8–12")] },
        { label: "Pair · finisher", block: true, items: FINISHER_BLOCKS[0].items }] }
  ];
}

(function () {
  var FOOT = "<b>Built simple.</b> Two full-body days, about 15 hard sets each. Add reps until you hit the top of the range on every set — " +
    "then the app offers the harder version. Missed a day? Just pick up where you left off.";
  var A = ATHLETES.anthony;
  A.phases = [{ key: "simple", label: "Any days", range: "Rotation", name: "Built Simple · Full Body A / B", from: 1, to: 999 }];
  A.phaseDays = { simple: builtSimpleSessions('anthony') };
  delete A.splits;
  A.meta.goal = "Built Simple · full body, twice a week";
  A.foot = FOOT;
  var C = ATHLETES.her, run = glowSessions().filter(function (d) { return d.type === 'run'; })[0];
  run.prevRot = 'glow';            // runs already done keep counting toward the run levels
  run.noLetter = true;             // just "Run day", not "Workout B · Run day"
  var cs = builtSimpleSessions('her');
  C.phases = [{ key: "simple", label: "Any days", range: "Rotation", name: "Built Simple · A / Run / B", from: 1, to: 999 }];
  C.phaseDays = { simple: [cs[0], run, cs[1]] };
  C.quickMin = 20;
  C.meta.goal = "Built Simple · strength & 5K";
  C.foot = FOOT + " Runs stay in the rotation.";
})();
