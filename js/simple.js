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
// each strength slot names a path; the person's current step is filled in when the day is built
function builtSimpleSessions(who) {
  var her = who === 'her';
  function P(path, sets) { return { path: path, sets: sets, name: (PATH_START[who] || {})[path] || PATHS[path].steps[0].name }; }
  function warm() {
    return { label: "Warm-up · no equipment", items: [
      { name: "Arm Circles", scheme: "30s" },
      { name: "Band Pull-Apart", scheme: "1 × 15" },
      her ? { name: "Glute Bridge", scheme: "1 × 12" } : { name: "Scap Pull-up", scheme: "1 × 8" },
      { name: "Bodyweight Squat", scheme: "1 × 10" },
      { name: "World's Greatest Stretch", scheme: "30s / side" } ] };
  }
  var PAIR = "alternate the two · rest 40s";
  // groups: 0 warm-up · 1 skill practice (your pinned skills) · 2–4 pairs · 5 core & hips · 6 finisher
  var quick = [[0, 0, 1], [0, 3, 1], [2, 0, 2], [2, 1, 2], [3, 0, 2], [3, 1, 2]];   // short: 2 warm-ups + the first two pairs at 2 sets
  function day(key, title, focus, pairs, hip) {
    return { key: key, label: title, type: "strength", title: title, focus: focus, dur: "45 min", quick: quick,
      groups: [warm(), { label: "Skill practice", skills: true, items: [] }].concat(pairs.map(function (pr, i) {
        return { label: "Pair " + (i + 1) + " · " + PAIR, items: pr };
      })).concat([{ label: "Core & hips · " + PAIR, items: [P("core", 2), P(hip, 2)] }, { label: "Pair · finisher", block: true, items: FINISHER_BLOCKS[0].items }]) };
  }
  // 2-5-15: about 5 hard sets each for push, pull and legs, about 15 in all
  return [
    day("fa", "Full Body A", "Pull-ups, dips, squats", [[P("pull", 3), P("dip", 3)], [P("squat", 3), P("hinge", 2)], [P("push", 2), P("row", 2)]], "hips"),
    day("fb", "Full Body B", "Rows, handstand push-ups, hinges", [[P("row", 3), P("overhead", 3)], [P("hinge", 3), P("squat", 2)], [P("pull", 2), P("push", 2)]], "hipflex")
  ];
}

(function () {
  var FOOT = "<b>Built simple.</b> Two full-body days, about 15 hard sets each. Every move is a step on a path: hit the goal and the next step unlocks. " +
    "Missed a day? Just pick up where you left off.";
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
