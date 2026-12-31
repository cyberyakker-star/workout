/* Progression paths (in the spirit of Kinetic-style skill trees): every main
   movement is a long path from very easy to advanced. You're always on one step;
   each step has a goal — hit it and the next step unlocks.
     reps steps: every planned set at the top of the rep range in one workout
     hold steps: the full hold, done in HOLD_SESSIONS workouts
   Strength paths are built into the Built Simple days; skill paths (handstand,
   L-sit, muscle-up) are practised when you pin them on the Progress tab. */
var HOLD_SESSIONS = 3;
var PATHS = {
  push: { title: "Push-up", steps: [
    { name: "Wall Push-up", reps: "10–20" }, { name: "Incline Push-up", reps: "8–15" }, { name: "Kneeling Push-up", reps: "8–15" },
    { name: "Push-up", reps: "8–15" }, { name: "Diamond Push-up", reps: "8–12" }, { name: "Feet-Elevated Push-up", reps: "8–12" },
    { name: "Archer Push-up", reps: "5–8", side: 1 }, { name: "Pseudo Planche Push-up", reps: "5–8" },
    { name: "Assisted One-Arm Push-up", reps: "3–6", side: 1 }, { name: "One-Arm Push-up", reps: "3–6", side: 1 }] },
  pull: { title: "Pull-up", steps: [
    { name: "Dead Hang", hold: 20 }, { name: "Scap Pull-up", reps: "8–12" }, { name: "Band-Assisted Pull-up", reps: "5–8" },
    { name: "Negative Pull-up", reps: "3–5" }, { name: "Pull-up", reps: "3–6" }, { name: "Chest-to-Bar Pull-up", reps: "5–8" },
    { name: "Weighted Pull-up", reps: "5–8" }, { name: "L-Sit Pull-up", reps: "4–6" }, { name: "Archer Pull-up", reps: "3–5", side: 1 },
    { name: "One-Arm Negative", reps: "1–3", side: 1 }] },
  dip: { title: "Dip", steps: [
    { name: "Bench Dip", reps: "8–15" }, { name: "Dip Support Hold", hold: 20 }, { name: "Negative Dip", reps: "3–5" },
    { name: "Band-Assisted Dip", reps: "5–8" }, { name: "Dip", reps: "5–10" }, { name: "Weighted Dip", reps: "5–8" }, { name: "Russian Dip", reps: "3–5" }] },
  row: { title: "Row", steps: [
    { name: "Band Row", reps: "10–15" }, { name: "Bent-Knee Inverted Row", reps: "8–12" }, { name: "Inverted Row", reps: "8–12" },
    { name: "Feet-Elevated Inverted Row", reps: "8–12" }, { name: "Archer Row", reps: "5–8", side: 1 }, { name: "Tuck Front Lever Row", reps: "3–6" }] },
  squat: { title: "Squat", steps: [
    { name: "Assisted Squat", reps: "10–15" }, { name: "Box Squat", reps: "10–15" }, { name: "Bodyweight Squat", reps: "12–20" },
    { name: "Split Squat", reps: "8–12", side: 1 }, { name: "Bulgarian Split Squat", reps: "8–12", side: 1 }, { name: "Shrimp Squat", reps: "4–8", side: 1 },
    { name: "Box Pistol", reps: "5–8", side: 1 }, { name: "Pistol Squat", reps: "3–6", side: 1 }, { name: "Weighted Pistol Squat", reps: "3–6", side: 1 }] },
  hinge: { title: "Hinge & glutes", steps: [
    { name: "Glute Bridge", reps: "12–20" }, { name: "Single-Leg Glute Bridge", reps: "8–12", side: 1 }, { name: "Single-Leg Hip Thrust", reps: "8–12", side: 1 },
    { name: "Single-Leg Romanian Deadlift", reps: "8–12", side: 1 }, { name: "Nordic Negative", reps: "3–5" }, { name: "Nordic Curl", reps: "3–6" }] },
  hips: { title: "Side hips", steps: [
    { name: "Lateral Lunge", reps: "8–12", side: 1 }, { name: "Cossack Squat", reps: "6–10", side: 1 }, { name: "Short Copenhagen Plank", hold: 20, side: 1 },
    { name: "Weighted Cossack Squat", reps: "6–10", side: 1 }, { name: "Full Copenhagen Plank", hold: 15, side: 1 }] },
  hipflex: { title: "Hip lift", steps: [
    { name: "Lying Band March", reps: "10–15", side: 1 }, { name: "Standing Band March", reps: "10–15", side: 1 },
    { name: "Standing Knee Hold", hold: 30, side: 1 }, { name: "Weighted Knee Raise", reps: "8–12", side: 1 }] },
  overhead: { title: "Handstand push-up", steps: [
    { name: "Incline Pike Push-up", reps: "6–12" }, { name: "Pike Push-up", reps: "6–12" }, { name: "Feet-Elevated Pike Push-up", reps: "6–10" },
    { name: "Wall Handstand Push-up Negative", reps: "2–4" }, { name: "Wall Handstand Push-up", reps: "2–5" }] },
  core: { title: "Core", steps: [
    { name: "Dead Bug", reps: "8–12" }, { name: "Tuck Hollow Hold", hold: 20 }, { name: "Hollow Hold", hold: 20 },
    { name: "Hanging Knee Raise", reps: "8–12" }, { name: "Hanging Leg Raise", reps: "6–10" }, { name: "Toes-to-Bar", reps: "5–8" },
    { name: "Dragon Flag Negative", reps: "3–5" }, { name: "Dragon Flag", reps: "3–5" }] },
  handstand: { title: "Handstand", skill: true, steps: [
    { name: "Box Pike Hold", hold: 20 }, { name: "Wall Walk", reps: "2–4" }, { name: "Chest-to-Wall Handstand", hold: 30 },
    { name: "Wall Handstand Shoulder Taps", reps: "6–10" }, { name: "Handstand Kick-up", reps: "5–8" }, { name: "Freestanding Handstand", hold: 10 }] },
  lsit: { title: "L-sit", skill: true, steps: [
    { name: "Dip Support Hold", hold: 20 }, { name: "Tuck L-Sit", hold: 15 }, { name: "One-Leg L-Sit", hold: 10, side: 1 },
    { name: "L-Sit", hold: 15 }, { name: "V-Sit", hold: 5 }] },
  muscleup: { title: "Muscle-up", skill: true, steps: [
    { name: "Chest-to-Bar Pull-up", reps: "5–8" }, { name: "Explosive Pull-up", reps: "3–5" }, { name: "Straight Bar Dip", reps: "5–8" },
    { name: "Jumping Muscle-up", reps: "3–5" }, { name: "Negative Muscle-up", reps: "2–4" }, { name: "Band-Assisted Muscle-up", reps: "2–4" },
    { name: "Muscle-up", reps: "1–3" }] }
};
var PATH_ORDER = ['push', 'pull', 'dip', 'row', 'squat', 'hinge', 'hips', 'hipflex', 'overhead', 'core'], SKILL_ORDER = ['handstand', 'lsit', 'muscleup'];
// where each person starts (anyone else starts at the first step)
var PATH_START = {
  anthony: { push: "Push-up", pull: "Pull-up", dip: "Dip", row: "Inverted Row", squat: "Bulgarian Split Squat", hinge: "Single-Leg Romanian Deadlift",
    hips: "Cossack Squat", hipflex: "Standing Band March",
    overhead: "Pike Push-up", core: "Hanging Knee Raise", handstand: "Box Pike Hold", lsit: "Dip Support Hold", muscleup: "Chest-to-Bar Pull-up" },
  her: { push: "Incline Push-up", pull: "Band-Assisted Pull-up", dip: "Bench Dip", row: "Band Row", squat: "Split Squat", hinge: "Single-Leg Glute Bridge",
    hips: "Lateral Lunge", hipflex: "Lying Band March",
    overhead: "Incline Pike Push-up", core: "Dead Bug", handstand: "Box Pike Hold", lsit: "Dip Support Hold", muscleup: "Chest-to-Bar Pull-up" }
};
var STEP_NOTES = { "Inverted Row": "Under your dip bars or a low bar", "Bent-Knee Inverted Row": "Under your dip bars, knees bent",
  "Feet-Elevated Inverted Row": "Under the dip bars, feet on a bench", "Band Row": "Band around a post or door anchor",
  "Bench Dip": "Hands on a bench or sturdy chair", "Band-Assisted Pull-up": "Band looped on the bar", "Assisted Squat": "Hold a doorframe or counter",
  "Short Copenhagen Plank": "Top knee on a bench", "Full Copenhagen Plank": "Top foot on a bench", "Lying Band March": "Small loop band around your feet",
  "Standing Band March": "Small loop band around your feet", "Weighted Knee Raise": "Foot through a kettlebell handle" };

/* ---------- the new moves: catalog, drawings, cues ---------- */
// noPlan: only used on a path, never picked by the "Add a person" plan generator (which would also reshuffle plans already made)
EX_DB.push(
  { name: "Short Copenhagen Plank", pat: "hip", eq: "bw", flags: [], noPlan: 1 }, { name: "Full Copenhagen Plank", pat: "hip", eq: "bw", flags: [], noPlan: 1 },
  { name: "Weighted Cossack Squat", pat: "hip", eq: "kb", flags: [], noPlan: 1 }, { name: "Lying Band March", pat: "hip", eq: "band", flags: [], noPlan: 1 },
  { name: "Standing Band March", pat: "hip", eq: "band", flags: [], noPlan: 1 }, { name: "Standing Knee Hold", pat: "hip", eq: "bw", flags: [], noPlan: 1 },
  { name: "Weighted Knee Raise", pat: "hip", eq: "kb", flags: [], noPlan: 1 },
  { name: "Wall Push-up", pat: "pushH", eq: "bw", flags: [] }, { name: "Archer Push-up", pat: "pushH", eq: "bw", flags: [] },
  { name: "Pseudo Planche Push-up", pat: "pushH", eq: "bw", flags: [] }, { name: "Assisted One-Arm Push-up", pat: "pushH", eq: "bw", flags: [] },
  { name: "One-Arm Push-up", pat: "pushH", eq: "bw", flags: [] },
  { name: "Chest-to-Bar Pull-up", pat: "pullV", eq: "bar", flags: ["overhead"] }, { name: "L-Sit Pull-up", pat: "pullV", eq: "bar", flags: ["overhead"] },
  { name: "Archer Pull-up", pat: "pullV", eq: "bar", flags: ["overhead"] }, { name: "One-Arm Negative", pat: "pullV", eq: "bar", flags: ["overhead"] },
  { name: "Explosive Pull-up", pat: "pullV", eq: "bar", flags: ["overhead"] },
  { name: "Dip Support Hold", pat: "pushH", eq: "dip", flags: [] }, { name: "Negative Dip", pat: "pushH", eq: "dip", flags: [] },
  { name: "Russian Dip", pat: "pushH", eq: "dip", flags: [] }, { name: "Straight Bar Dip", pat: "pushH", eq: "bar", flags: [] },
  { name: "Bent-Knee Inverted Row", pat: "pullH", eq: "bar", flags: [] }, { name: "Archer Row", pat: "pullH", eq: "bar", flags: [] },
  { name: "Tuck Front Lever Row", pat: "pullH", eq: "bar", flags: [] },
  { name: "Assisted Squat", pat: "squat", eq: "bw", flags: [] }, { name: "Shrimp Squat", pat: "squat", eq: "bw", flags: ["knee"] },
  { name: "Box Pistol", pat: "squat", eq: "bw", flags: ["knee"] }, { name: "Pistol Squat", pat: "squat", eq: "bw", flags: ["knee"] },
  { name: "Weighted Pistol Squat", pat: "squat", eq: "kb", flags: ["knee"] }, { name: "Nordic Negative", pat: "hinge", eq: "bw", flags: [] },
  { name: "Incline Pike Push-up", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Wall Handstand Push-up Negative", pat: "pushV", eq: "bw", flags: ["overhead"] }, { name: "Wall Handstand Push-up", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Box Pike Hold", pat: "pushV", eq: "bw", flags: ["overhead"] }, { name: "Wall Walk", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Chest-to-Wall Handstand", pat: "pushV", eq: "bw", flags: ["overhead"] }, { name: "Wall Handstand Shoulder Taps", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Handstand Kick-up", pat: "pushV", eq: "bw", flags: ["overhead"] }, { name: "Freestanding Handstand", pat: "pushV", eq: "bw", flags: ["overhead"] },
  { name: "Tuck Hollow Hold", pat: "core", eq: "bw", flags: ["floor"] }, { name: "Hollow Hold", pat: "core", eq: "bw", flags: ["floor"] },
  { name: "Hanging Knee Raise", pat: "core", eq: "bar", flags: [] }, { name: "Hanging Leg Raise", pat: "core", eq: "bar", flags: [] },
  { name: "Toes-to-Bar", pat: "core", eq: "bar", flags: [] }, { name: "Dragon Flag Negative", pat: "core", eq: "bw", flags: [] },
  { name: "Dragon Flag", pat: "core", eq: "bw", flags: [] },
  { name: "Tuck L-Sit", pat: "core", eq: "dip", flags: [] }, { name: "One-Leg L-Sit", pat: "core", eq: "dip", flags: [] },
  { name: "L-Sit", pat: "core", eq: "dip", flags: [] }, { name: "V-Sit", pat: "core", eq: "dip", flags: [] },
  { name: "Jumping Muscle-up", pat: "pullV", eq: "bar", flags: [] }, { name: "Negative Muscle-up", pat: "pullV", eq: "bar", flags: [] },
  { name: "Band-Assisted Muscle-up", pat: "pullV", eq: "bar", flags: [] }, { name: "Muscle-up", pat: "pullV", eq: "bar", flags: [] }
);
Object.assign(POSE_OF, {
  "Short Copenhagen Plank": "copenhagen", "Full Copenhagen Plank": "copenhagenFull", "Weighted Cossack Squat": "weightedCossack",
  "Lying Band March": "lyingMarch", "Standing Band March": "standingMarch", "Standing Knee Hold": "kneeHold", "Weighted Knee Raise": "weightedKneeRaise",
  "Wall Push-up": "wallPushUp", "Incline Push-up": "inclinePushUp", "Archer Push-up": "archerPushUp", "Pseudo Planche Push-up": "pseudoPlanche",
  "Assisted One-Arm Push-up": "oneArmPushUp", "One-Arm Push-up": "oneArmPushUp",
  "Chest-to-Bar Pull-up": "pullUp", "L-Sit Pull-up": "lsitPullUp", "Archer Pull-up": "pullUp", "One-Arm Negative": "pullUp", "Explosive Pull-up": "pullUp",
  "Dip Support Hold": "dip", "Negative Dip": "dip", "Russian Dip": "dip", "Straight Bar Dip": "muscleUp",
  "Bent-Knee Inverted Row": "invertedRowBent", "Archer Row": "invertedRow", "Tuck Front Lever Row": "tuckFrontLever",
  "Assisted Squat": "squat", "Shrimp Squat": "shrimpSquat", "Box Pistol": "boxPistol", "Pistol Squat": "pistol", "Weighted Pistol Squat": "weightedPistol",
  "Nordic Negative": "nordicCurl", "Incline Pike Push-up": "downDog", "Wall Handstand Push-up Negative": "wallHandstand", "Wall Handstand Push-up": "wallHandstand",
  "Box Pike Hold": "downDog", "Wall Walk": "wallHandstand", "Chest-to-Wall Handstand": "wallHandstand", "Wall Handstand Shoulder Taps": "wallHandstand",
  "Handstand Kick-up": "handstand", "Freestanding Handstand": "handstand",
  "Tuck Hollow Hold": "hollowTuck", "Hollow Hold": "hollow", "Hanging Knee Raise": "hangKnee", "Hanging Leg Raise": "hangLeg", "Toes-to-Bar": "hangLeg",
  "Dragon Flag Negative": "dragonFlag", "Dragon Flag": "dragonFlag",
  "Tuck L-Sit": "lsitTuck", "One-Leg L-Sit": "lsitOneLeg", "L-Sit": "lsit", "V-Sit": "vsit",
  "Jumping Muscle-up": "muscleUp", "Negative Muscle-up": "muscleUp", "Band-Assisted Muscle-up": "muscleUp", "Muscle-up": "muscleUp"
});
var PATH_CUES = {
  "short copenhagen plank": ["Side plank on your forearm, top knee on a bench", "Lift your hips into a straight line, bottom leg off the floor", "Press the top knee down into the bench"],
  "full copenhagen plank": ["Side plank on your forearm, top foot on a bench", "Both legs straight, hips lifted", "Press the top foot down into the bench"],
  "weighted cossack squat": ["Hold a kettlebell at your chest, feet very wide", "Sit into one leg, the other straight with toes up", "Push back up and switch sides"],
  "lying band march": ["Lie on your back, small loop band around your feet", "Pull one knee toward your chest, the other leg straight", "Return slowly — low back stays down"],
  "standing band march": ["Stand tall, small loop band around your feet", "Drive one knee up past your hip, toes up", "Lower slowly — hold a wall if you need to"],
  "standing knee hold": ["Stand on one leg, tall and steady", "Lift the other knee as high as you can, hands off it", "Hold it there. Too easy? Keep the band on your feet"],
  "weighted knee raise": ["Hold a wall, hook one foot through a kettlebell handle", "Toes up, lift the knee to hip height", "Lower slowly, stay tall"],
  "wall push-up": ["Hands on a wall at shoulder height, feet back", "Body straight, chest to the wall", "Push away until your arms are straight"],
  "incline push-up": ["Hands on a bench, counter or sturdy chair", "Body in one straight line", "Chest to the edge, press back up"],
  "archer push-up": ["Hands very wide", "Lower toward one hand, the other arm goes straight", "Push back up and switch sides"],
  "pseudo planche push-up": ["Hands by your waist, fingers turned out", "Lean your shoulders forward past your hands", "Keep the lean as you lower and press"],
  "assisted one-arm push-up": ["One hand under your chest, the other on a ball or block out to the side", "Feet wide for balance", "Do most of the work with the main arm"],
  "one-arm push-up": ["Feet wide, one hand under your chest", "Brace hard — hips square to the floor", "Lower slowly, press back up"],
  "chest-to-bar pull-up": ["Pull until your chest touches the bar", "Elbows drive down and back", "Lower all the way, under control"],
  "l-sit pull-up": ["Hold your legs straight out in front", "Pull up without letting the legs drop", "Lower slowly"],
  "archer pull-up": ["Wide grip on the bar", "Pull toward one hand while the other arm straightens", "Lower and switch sides"],
  "one-arm negative": ["Pull up with both arms", "Let go with one hand at the top", "Lower as slowly as you can on one arm"],
  "explosive pull-up": ["Pull as fast and high as you can", "Aim to get your chest to the bar", "Lower under control"],
  "dip support hold": ["Arms locked straight on the bars", "Shoulders pushed down, away from your ears", "Stay tall and breathe"],
  "negative dip": ["Start at the top with straight arms", "Lower slowly for 3–5 seconds", "Step or jump back to the top"],
  "russian dip": ["Lower into a dip", "Drop onto your forearms on the bars", "Press back up to your hands, then to straight arms"],
  "straight bar dip": ["Hands on top of a straight bar, arms straight", "Lean forward and lower your chest toward the bar", "Press back up to straight arms"],
  "bent-knee inverted row": ["Under the bar, knees bent, feet flat", "Body straight from shoulders to knees", "Pull your chest to the bar"],
  "archer row": ["Wide grip under the bar", "Pull toward one hand while the other arm straightens", "Lower and switch sides"],
  "tuck front lever row": ["Hang, then tuck your knees and lean back flat", "Pull the bar to your belly keeping the tuck", "Lower slowly"],
  "assisted squat": ["Hold a doorframe or counter", "Sit back and down as far as is comfortable", "Use your arms only as much as you need"],
  "shrimp squat": ["Stand on one leg, the other foot behind you", "Lower until the back knee touches the floor", "Stand back up — hold something to help at first"],
  "box pistol": ["Stand in front of a box on one leg, the other straight out", "Sit down to the box under control", "Stand back up without rocking"],
  "pistol squat": ["One leg straight out in front", "Sit all the way down on the other leg", "Arms forward for balance, stand back up"],
  "weighted pistol squat": ["Hold a kettlebell out in front", "Sit all the way down on one leg", "The weight helps you balance — stand back up"],
  "nordic negative": ["Ankles locked under something sturdy", "Lower forward as slowly as you can", "Catch yourself with your hands, push back up"],
  "incline pike push-up": ["Hands on a bench, hips high in a pike", "Lower your head toward the bench", "Press back up"],
  "wall handstand push-up negative": ["Kick up into a handstand facing away from the wall", "Lower your head to the floor as slowly as you can", "Come down and reset"],
  "wall handstand push-up": ["Handstand with your back to the wall", "Lower until your head touches the floor", "Press back up to straight arms"],
  "box pike hold": ["Feet on a box, hands on the floor, hips stacked over shoulders", "Push the floor away", "Hold and breathe"],
  "wall walk": ["Start in a push-up, feet at the wall", "Walk your feet up and your hands in", "Walk back down under control"],
  "chest-to-wall handstand": ["Walk up the wall so your chest faces it", "Hands close to the wall, body in one line", "Squeeze glutes and push tall"],
  "wall handstand shoulder taps": ["In a chest-to-wall handstand", "Shift your weight and tap one shoulder", "Alternate hands, stay tall"],
  "handstand kick-up": ["Hands down, kick one leg up", "Bring the other leg to meet it", "Find balance, then step down"],
  "freestanding handstand": ["Kick up away from the wall", "Balance with your fingers", "Body in one tight line"],
  "tuck hollow hold": ["Low back pressed into the floor", "Knees tucked, shoulders lifted", "Arms reach toward your knees — breathe"],
  "hollow hold": ["Low back pressed into the floor", "Legs straight and low, arms overhead", "Bend your knees if your back lifts"],
  "hanging knee raise": ["Hang from the bar, shoulders active", "Lift your knees to hip height", "Lower slowly — no swinging"],
  "hanging leg raise": ["Hang from the bar", "Lift straight legs to hip height", "Lower slowly — no swinging"],
  "toes-to-bar": ["Hang from the bar", "Lift straight legs until your toes touch the bar", "Lower under control"],
  "dragon flag negative": ["Lie on a bench, hold it behind your head", "Lift your body up on your shoulders, straight as a board", "Lower as slowly as you can"],
  "dragon flag": ["Lie on a bench, hold it behind your head", "Raise and lower your body as one straight line", "Only your shoulders stay on the bench"],
  "tuck l-sit": ["Arms locked on the bars or floor", "Lift your hips and tuck your knees to your chest", "Shoulders down, hold"],
  "one-leg l-sit": ["Support on straight arms", "One leg straight out, the other tucked", "Hold, then switch legs"],
  "l-sit": ["Support on straight arms", "Both legs straight out in front, toes pointed", "Push down hard through your hands"],
  "v-sit": ["From an L-sit, lift your legs higher", "Push your hips forward and up", "Hold for a few seconds"],
  "jumping muscle-up": ["Use a jump to start the pull", "Pull high and lean your chest over the bar", "Press up to straight arms"],
  "negative muscle-up": ["Start on top of the bar", "Lower through the transition slowly", "Finish in a dead hang"],
  "band-assisted muscle-up": ["Band looped on the bar under your feet or knees", "Pull high, then turn over the bar", "Press up to straight arms"],
  "muscle-up": ["Pull explosively to your chest", "Turn your wrists over the bar", "Press up to straight arms"]
};
Object.assign(CUE_LIB, PATH_CUES);
Object.keys(PATH_CUES).forEach(function (k) { VIDEO_LIB[k] = []; });
// their own demo videos (they used to borrow the plain push-up / split squat / hip thrust one)
Object.assign(VIDEO_LIB, {
  "diamond push-up": ["ocrasqz9bMA"],
  "feet-elevated push-up": ["4aUUcfwyfE0"],
  "bulgarian split squat": ["VPhhE6bBzZE"],
  "single-leg hip thrust": ["jIO6wGeBLHE"],
  "cossack squat": ["j-595dZdDkA"],
  "weighted cossack squat": ["rSaWYv37zzE"],
  "short copenhagen plank": ["tP6EDVk1f0E"],
  "full copenhagen plank": ["aGuAemGeyvA"],
  "lying band march": ["oJ-RjwjTywE"],
  "standing band march": ["C7abjfzbpV4"],
  "standing knee hold": ["PI4nnpMh5Hk"],
  "weighted knee raise": ["VV-CDrY5GUs"]
});

/* ---------- where you are ---------- */
function stepIndexOf(p, name) { var st = PATHS[p].steps; for (var i = 0; i < st.length; i++) if (st[i].name === name) return i; return -1; }
function stepIndex(id, p) {
  var i = stepIndexOf(p, (cfgGet(id).steps || {})[p]);
  if (i !== -1) return i;
  i = stepIndexOf(p, (PATH_START[id] || {})[p]);
  return i === -1 ? 0 : i;
}
function currentStep(id, p) { return PATHS[p].steps[stepIndex(id, p)]; }
function setStep(id, p, name) { var c = cfgGet(id); c.steps = c.steps || {}; c.steps[p] = name; cfgSet(id, c); }
function stepScheme(st, sets) { return (sets || 3) + ' × ' + (st.hold ? st.hold + 's' : st.reps) + (st.side ? ' / side' : ''); }
function topReps(st) { return String(st.reps || '').split('–').pop(); }
// what unlocks the next step, in words
function stepGoal(st, sets) {
  if (st.hold) return (sets || 3) + ' × ' + st.hold + 's' + (st.side ? ' / side' : '') + ' in ' + HOLD_SESSIONS + ' workouts';
  return (sets || 3) + ' × ' + topReps(st) + (st.side ? ' / side' : '');
}
// a plan item that names a path becomes the person's current step on it
function pathItem(id, raw) {
  var st = currentStep(id, raw.path);
  return { name: st.name, scheme: stepScheme(st, raw.sets), note: STEP_NOTES[st.name] || '', path: raw.path };
}
// skills pinned on the Progress tab (at most 2) get practised right after the warm-up
function skillsPinned(id) { return (cfgGet(id).skills || []).filter(function (p) { return PATHS[p] && PATHS[p].skill; }); }
function toggleSkill(id, p) {
  var c = cfgGet(id), s = (c.skills || []).filter(function (x) { return x !== p; });
  if (s.length === (c.skills || []).length) { s.push(p); if (s.length > 2) s.shift(); }
  c.skills = s; cfgSet(id, c);
}
function skillGroup(id) {
  return { label: "Skill practice", title: "Skill practice", items: skillsPinned(id).map(function (p) { return { path: p, sets: 3, name: currentStep(id, p).name }; }) };
}

/* ---------- unlocking: called when a plan workout is finished ---------- */
// doneIds: the items you actually did (not skipped, not after "Finish now")
function pathUnlocks(id, rd, doneIds) {
  var today = todayISO(), sets = setsGet(id), out = [], seen = {}, c = cfgGet(id);
  c.holdDone = c.holdDone || {};
  rd.groups.forEach(function (g) {
    g.items.forEach(function (it) {
      if (!it.path || it.swapped || seen[it.path] || (doneIds && doneIds.indexOf(it.id) === -1)) return;
      seen[it.path] = 1;
      var steps = PATHS[it.path].steps, i = stepIndex(id, it.path), st = steps[i], next = steps[i + 1];
      if (!next || st.name !== it.name) return;
      var ok = false;
      if (st.hold) {
        var k = it.path + '|' + st.name, hd = c.holdDone[k] || { n: 0, d: '' };
        if (hd.d !== today) { hd.n++; hd.d = today; }
        c.holdDone[k] = hd; ok = hd.n >= HOLD_SESSIONS;
      } else {
        var p = parseScheme(it.scheme); if (p.kind !== 'reps') return;
        var hist = (sets[it.name] || {}).hist || [], h = hist[hist.length - 1];
        ok = !!h && h.d === today && h.sets >= (p.sets || 1) && (h.min != null ? h.min : h.r) >= p.hi;
      }
      if (ok) out.push({ path: it.path, from: st.name, to: next.name });
    });
  });
  cfgSet(id, c);
  out.forEach(function (u) { setStep(id, u.path, u.to); });
  return out;
}

/* ---------- one-time move from the earlier easier/harder versions ---------- */
function migratePaths() {
  var MAP = { pullup: 'pull', dip: 'dip', pushup: 'push', row: 'row', squat: 'squat', split: 'squat', hinge: 'hinge', bridge: 'hinge', pike: 'overhead' };
  peopleIds().forEach(function (pid) {
    var c = cfgGet(pid); if (c.pathsV >= 1) return;
    c.steps = c.steps || {};
    Object.keys(c.rungs || {}).forEach(function (lad) {
      var p = MAP[lad], name = c.rungs[lad];
      if (p && stepIndexOf(p, name) !== -1 && (!c.steps[p] || stepIndexOf(p, name) > stepIndexOf(p, c.steps[p]))) c.steps[p] = name;
    });
    c.pathsV = 1; cfgSet(pid, c);
    // the A/B days were rebuilt, so swaps saved against their old layout no longer line up
    var m = modsGet(pid), changed = false;
    Object.keys(m).forEach(function (k) { if (/^f[ab]\|/.test(k)) { delete m[k]; changed = true; } });
    if (changed) modsSave(pid, m);
  });
}
