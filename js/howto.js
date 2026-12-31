/* The "How to" view for any move: demo on top, what it works and what you need,
   numbered steps, and the one mistake to avoid. Shared by the move sheet, the
   in-workout info button and the exercise library. */

/* ---------- what it works ---------- */
var MUSCLES_BY_PAT = {
  squat: 'Quads · Glutes', lunge: 'Quads · Glutes', hinge: 'Hamstrings · Glutes · Lower back', hip: 'Glutes',
  pushH: 'Chest · Triceps · Shoulders', pushV: 'Shoulders · Triceps', pullH: 'Upper back · Biceps', pullV: 'Lats · Biceps',
  core: 'Core', calf: 'Calves', cond: 'Legs · Core · Heart', arms: 'Arms', warm: 'Mobility'
};
// more specific than the movement pattern, checked in order
var MUSCLE_RULES = [
  [/lying band march/i, 'Hip flexors · Core'], [/lateral lunge|cossack/i, 'Inner thighs · Glutes · Quads'], [/band march|standing knee hold|weighted knee raise/i, 'Hip flexors · Core · Balance'],
  [/muscle-up/i, 'Lats · Chest · Triceps'], [/front lever/i, 'Lats · Core'], [/l-sit|v-sit|hollow|dragon flag|leg raise|knee raise|toes-to-bar|pike leg lift/i, 'Core · Hip flexors'],
  [/handstand|wall walk|box pike/i, 'Shoulders · Core'], [/pike push-up/i, 'Shoulders · Triceps'],
  [/diamond|close-grip/i, 'Triceps · Chest'], [/\bdips?\b|dip support/i, 'Chest · Triceps · Shoulders'],
  [/face pull|pull-apart|rear/i, 'Rear shoulders · Upper back'], [/curl(?!.*nordic)/i, 'Biceps'], [/nordic/i, 'Hamstrings'], [/tricep/i, 'Triceps'],
  [/carry|suitcase march/i, 'Grip · Core'], [/halo/i, 'Shoulders · Core'], [/chop|anti-rotation|pallof|twist/i, 'Core (obliques)'],
  [/copenhagen/i, 'Inner thighs · Core'], [/clamshell|abduction|lateral walk|side step|fire hydrant/i, 'Side glutes'],
  [/kickback|donkey/i, 'Glutes'], [/bridge|thrust/i, 'Glutes · Hamstrings'], [/tibialis/i, 'Shins'], [/calf/i, 'Calves'],
  [/pistol|shrimp/i, 'Quads · Glutes · Balance'], [/step-down|patrick|poliquin/i, 'Quads · Knees'], [/plank|dead bug|bird dog|bear crawl/i, 'Core'],
  [/pogo|skip|hop|jump|broad/i, 'Calves · Legs · Power']
];
var STRETCH_RULES = [
  [/cossack/i, 'Inner thighs · Glutes · Quads'],
  [/hip flexor|couch|world/i, 'Hip flexors · Quads'], [/hamstring|fold|elephant|pancake|jefferson|straddle|downward/i, 'Hamstrings · Back of legs'],
  [/pigeon|figure-4|90\/90|happy baby|butterfly|deep squat|cossack|horse/i, 'Hips · Glutes'], [/quad/i, 'Quads'], [/calf/i, 'Calves'],
  [/pec|doorway/i, 'Chest · Shoulders'], [/neck|chin/i, 'Neck'], [/wrist/i, 'Wrists · Forearms'], [/wall angel|arm circle/i, 'Shoulders · Upper back'],
  [/thoracic|thread|open book|cat-cow|twist|child|sphinx|knees to chest|pelvic|side stretch/i, 'Back · Spine'], [/breath|legs up/i, 'Relaxation']
];
function musclesOf(name) {
  var rules = STRETCHES[name] ? STRETCH_RULES : MUSCLE_RULES;
  for (var i = 0; i < rules.length; i++) if (rules[i][0].test(name)) return rules[i][1];
  if (STRETCHES[name]) return 'Mobility';
  var p = typeof patOf === 'function' ? patOf(name) : null;
  return MUSCLES_BY_PAT[p] || 'Full body';
}

/* ---------- the one mistake to avoid ---------- */
var AVOID = {
  "Wall Push-up": "letting your hips sag toward the wall", "Incline Push-up": "hips sagging or piking up",
  "Kneeling Push-up": "bending at the hips — keep a straight line from knees to head", "Push-up": "hips sagging or elbows flaring out wide",
  "Diamond Push-up": "elbows flaring out — keep them back along your sides", "Feet-Elevated Push-up": "hips sagging — squeeze your glutes",
  "Archer Push-up": "twisting your hips — keep them square to the floor", "Pseudo Planche Push-up": "losing the forward lean as you lower",
  "Assisted One-Arm Push-up": "leaning on the helping hand", "One-Arm Push-up": "rotating your hips open",
  "Dead Hang": "shoulders creeping up to your ears", "Scap Pull-up": "bending your elbows — only the shoulder blades move",
  "Band-Assisted Pull-up": "bouncing off the band at the bottom", "Negative Pull-up": "dropping fast — take 3 to 5 seconds down",
  "Pull-up": "swinging, or stopping before your chin clears the bar", "Chin-up": "swinging, or stopping before your chin clears the bar",
  "Chest-to-Bar Pull-up": "craning your neck to reach the bar", "Weighted Pull-up": "adding weight before your reps are clean",
  "L-Sit Pull-up": "letting your legs drop as you pull", "Archer Pull-up": "bending the straight arm", "One-Arm Negative": "dropping — stop when you lose control",
  "Bench Dip": "shoulders rolling forward — keep your chest up", "Dip Support Hold": "shrugging — push the bars away",
  "Negative Dip": "dropping into the bottom", "Band-Assisted Dip": "going so deep your shoulders complain",
  "Dip": "sinking too deep or shrugging your shoulders", "Weighted Dip": "cutting the depth to move more weight", "Russian Dip": "crashing onto your forearms",
  "Band Row": "shrugging — pull with your back, not your neck", "Bent-Knee Inverted Row": "hips dropping toward the floor",
  "Inverted Row": "hips sagging or your chin poking toward the bar", "Feet-Elevated Inverted Row": "hips sagging", "Archer Row": "twisting your body",
  "Tuck Front Lever Row": "hips dropping out of the tuck", "Assisted Squat": "pulling yourself up with your arms", "Box Squat": "plopping down onto the box",
  "Bodyweight Squat": "knees caving in or heels lifting", "Goblet Squat": "knees caving in or heels lifting", "Split Squat": "front knee caving in",
  "Bulgarian Split Squat": "front foot too close, so the heel lifts", "Shrimp Squat": "falling forward — go slow", "Box Pistol": "dropping onto the box",
  "Pistol Squat": "heel lifting or knee caving in", "Weighted Pistol Squat": "rounding your back to reach the bottom",
  "Glute Bridge": "arching your lower back at the top", "Single-Leg Glute Bridge": "hips tipping to one side",
  "Single-Leg Hip Thrust": "hips tipping or your back arching", "DB Hip Thrust": "arching your lower back at the top",
  "Single-Leg Romanian Deadlift": "hips opening up — keep them square to the floor", "Nordic Negative": "bending at the hips", "Nordic Curl": "bending at the hips",
  "Incline Pike Push-up": "hips dropping out of the pike", "Pike Push-up": "lowering your chest instead of your head",
  "Feet-Elevated Pike Push-up": "hips dropping", "Wall Handstand Push-up Negative": "dropping onto your head", "Wall Handstand Push-up": "elbows flaring wide",
  "Dead Bug": "your lower back lifting off the floor", "Tuck Hollow Hold": "your lower back lifting off the floor",
  "Hollow Hold": "your lower back lifting — bend your knees if it does", "Hanging Knee Raise": "swinging", "Hanging Leg Raise": "swinging",
  "Toes-to-Bar": "kipping to get there", "Dragon Flag Negative": "bending at the hips", "Dragon Flag": "bending at the hips",
  "Box Pike Hold": "rounding your back — stack your hips over your shoulders", "Wall Walk": "arching your back",
  "Chest-to-Wall Handstand": "arching your back — squeeze your glutes", "Wall Handstand Shoulder Taps": "hips shifting side to side",
  "Handstand Kick-up": "kicking too hard and going over", "Freestanding Handstand": "bending your arms", "Tuck L-Sit": "shrugging your shoulders",
  "One-Leg L-Sit": "the straight leg sagging", "L-Sit": "bent knees — straight legs, toes pointed", "V-Sit": "rounding your shoulders",
  "Explosive Pull-up": "swinging", "Straight Bar Dip": "shrugging", "Jumping Muscle-up": "letting the jump do all the work",
  "Negative Muscle-up": "dropping through the transition", "Band-Assisted Muscle-up": "one arm getting over before the other",
  "Muscle-up": "one arm getting over before the other",
  "Arm Circles": "rushing — make them smooth", "Band Pull-Apart": "shrugging your shoulders", "World's Greatest Stretch": "your back knee dropping to the floor",
  "Farmer Carry": "leaning or shrugging", "Suitcase Carry": "leaning toward the weight", "Half-Kneeling Band Chop": "twisting your hips",
  "KB Halo": "arching your back", "Pogo Hops": "landing on your heels", "Broad Jump": "landing with your knees caving in",
  "Plank": "hips sagging or piking up", "Side Plank": "hips dropping toward the floor", "Bird Dog": "hips tipping as the leg lifts",
  "Mountain Climber": "hips bouncing up and down", "Bear Crawl": "hips rising too high", "Couch Stretch": "arching your lower back",
  "Pigeon Stretch": "letting your weight fall onto one hip", "Cossack Squat": "the bent knee caving in", "Weighted Cossack Squat": "the bent knee caving in",
  "Lateral Lunge": "the bent knee caving in", "Short Copenhagen Plank": "hips sagging or your butt poking back", "Full Copenhagen Plank": "hips sagging or your butt poking back",
  "Lying Band March": "your lower back lifting off the floor", "Standing Band March": "leaning back to get the knee up",
  "Standing Knee Hold": "leaning back or rounding your lower back", "Weighted Knee Raise": "swinging the weight or leaning back", "Jefferson Curl": "going heavy before it feels easy",
  "Weighted Jefferson Curl": "going heavy before it feels easy"
};
var AVOID_BY_PAT = {
  squat: "knees caving in or heels lifting", lunge: "the front knee caving in — slow down", hinge: "rounding your lower back",
  hip: "arching your lower back at the top", pushH: "elbows flaring out wide — keep them at about 45°", pushV: "arching your lower back",
  pullH: "shrugging or jerking the weight", pullV: "swinging or half reps", core: "holding your breath or arching your lower back",
  calf: "bouncing — pause at the top", cond: "getting sloppy — slow down when your form slips", arms: "swinging or letting your elbows drift",
  warm: "rushing — move smoothly"
};
function avoidFor(name) {
  if (AVOID[name]) return AVOID[name];
  if (/baby|peekaboo/i.test(name)) return "lifting or twisting quickly — slow and steady with baby";
  if (STRETCHES[name]) return "bouncing or forcing it — ease in and breathe";
  var p = typeof patOf === 'function' ? patOf(name) : null;
  return AVOID_BY_PAT[p] || "rushing — control every rep";
}

/* ---------- the view ---------- */
function howToHTML(id, name, item) {
  var cues = cuesFor(item || { name: name }) || [], v = videoFor(name);
  var o = '<div class="ht-demo">' + (v ? videoHTML(v) : '<div class="ht-fig">' + figHTML(name, 150, id) +
    '<a class="link" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' how to') + '">Find a video</a></div>') + '</div>';
  o += '<div class="ht-facts"><span class="fact"><b>Works</b>' + esc(musclesOf(name)) + '</span>' +
    '<span class="fact"><b>Needs</b>' + esc(typeof eqLabel === 'function' ? eqLabel(name) : 'No equipment') + '</span></div>';
  if (cues.length) o += '<ol class="ht-steps">' + cues.map(function (c, i) { return '<li><i>' + (i + 1) + '</i><span>' + esc(c) + '</span></li>'; }).join('') + '</ol>';
  o += '<p class="ht-avoid"><span class="x" aria-hidden="true">✕</span><span><b>Avoid:</b> ' + esc(avoidFor(name)) + '</span></p>';
  return o;
}
