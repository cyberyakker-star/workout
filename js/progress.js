/* Progress tab and path sheets: see every path, where you are on it, and jump to any step. */
function pathDotsHTML(p, cur) {
  return '<span class="pdots" aria-hidden="true">' + PATHS[p].steps.map(function (s, k) {
    return '<i class="' + (k < cur ? 'done' : k === cur ? 'cur' : '') + '"></i>';
  }).join('') + '</span>';
}
// the next step's goal, in words ("12 reps on every set", "hold 20s in 3 workouts")
function goalWords(st) {
  return st.hold ? 'hold ' + st.hold + 's' + (st.side ? ' per side' : '') + ' in ' + HOLD_SESSIONS + ' workouts'
    : topReps(st) + ' reps' + (st.side ? ' per side' : '') + ' on every set';
}
// short goal shown under a path move in a workout
function pathGoalShort(id, it) {
  if (!it.path || typeof PATHS === 'undefined') return '';
  var i = stepIndexOf(it.path, it.name), steps = PATHS[it.path].steps;
  if (i === -1) return '';
  if (!steps[i + 1]) return ' · top of the path';
  var st = steps[i];
  return st.hold ? ' · next step after ' + HOLD_SESSIONS + ' workouts' : ' · next step at ' + stepGoal(st, parseScheme(it.scheme).sets);
}
// the path block inside a move's sheet
function pathSummaryHTML(id, p, sets) {
  var i = stepIndex(id, p), steps = PATHS[p].steps, next = steps[i + 1];
  return '<h3 style="font-size:17px;margin:18px 0 6px">' + esc(PATHS[p].title) + ' path</h3>' + pathDotsHTML(p, i) +
    '<p class="muted" style="font-size:15px;margin:8px 0 2px">' + (next ? 'Next: <b style="color:var(--ink)">' + esc(next.name) + '</b> when you hit ' + esc(stepGoal(steps[i], sets)) :
      'You’re at the top of this path.') + '</p>' +
    '<button class="opt" data-act="path">' + I.chev + 'See the whole path</button>';
}
// every step of a path; tap one to make it your step.
// The sheet updates in place (no reopening), so it keeps its scroll and a quick second tap lands where you aimed.
function openPath(p, onChange) {
  var id = App.id, el = Sheet.open('<div data-pbody></div>'), lastTap = 0;
  function render() {
    var i = stepIndex(id, p), steps = PATHS[p].steps, pinned = skillsPinned(id).indexOf(p) !== -1;
    var body = $('[data-pbody]', el), y = el.scrollTop;
    body.innerHTML = '<h2>' + esc(PATHS[p].title) + '</h2>' + pathDotsHTML(p, i) +
      '<p class="muted" style="font-size:14px;margin:6px 0 4px">Tap any step to switch to it.</p><div class="plist">' +
      steps.map(function (s, k) {
        var state = k < i ? 'done' : k === i ? 'cur' : 'locked';
        return '<button class="pstep ' + state + '" data-step="' + k + '">' + figHTML(s.name, 44, id) + '<span class="grow"><b>' + esc(s.name) + '</b><small>' +
          (state === 'done' ? 'Done' : state === 'cur' ? 'You’re here' + (steps[k + 1] ? ' · next at ' + esc(goalWords(s)) : '') :
            esc(s.hold ? 'Hold ' + s.hold + 's' + (s.side ? ' per side' : '') : s.reps + ' reps' + (s.side ? ' per side' : ''))) + '</small></span>' +
          '<span class="pmark">' + (state === 'done' ? I.check : state === 'cur' ? '' : I.lock) + '</span></button>';
      }).join('') + '</div>' +
      (PATHS[p].skill ? '<button class="btn ' + (pinned ? 'soft' : '') + ' sm" style="margin-top:14px" data-act="pin">' +
        (pinned ? 'Stop practising in my workouts' : 'Practise this in my workouts') + '</button>' +
        '<p class="muted" style="font-size:13px;margin:6px 0 0;text-align:center">Up to 2 skills, right after the warm-up.</p>' : '') +
      '<button class="btn soft sm" style="margin-top:12px" data-act="close">Done</button>';
    el.scrollTop = y;
    on(body, '[data-step]', 'click', function (e, b) {
      var now = Date.now(); if (now - lastTap < 400) return; lastTap = now;      // ignore an accidental double tap
      var k = +b.dataset.step, prev = steps[i].name; if (k === i) return;
      setStep(id, p, steps[k].name); render(); if (onChange) onChange();
      toast('Now on ' + steps[k].name, 'Undo', function () { setStep(id, p, prev); if (Sheet.cur && Sheet.cur.el === el) render(); if (onChange) onChange(); });
    });
    on(body, '[data-act="pin"]', 'click', function () {
      toggleSkill(id, p); render(); if (onChange) onChange();
      toast(skillsPinned(id).indexOf(p) !== -1 ? PATHS[p].title + ' added to your workouts' : PATHS[p].title + ' removed from your workouts');
    });
    on(body, '[data-act="close"]', 'click', function () { Sheet.close(); });
  }
  render();
}
function renderProgress(v) {
  var id = App.id, pinned = skillsPinned(id);
  function card(p) {
    var i = stepIndex(id, p), steps = PATHS[p].steps, st = steps[i], next = steps[i + 1];
    return '<button class="card pcard" data-path="' + p + '">' + figHTML(st.name, 64, id) + '<span class="grow"><span class="cap">' + esc(PATHS[p].title) +
      (pinned.indexOf(p) !== -1 ? ' · practising' : '') + '</span><b>' + esc(st.name) + '</b>' + pathDotsHTML(p, i) +
      '<small>' + (next ? 'Next: ' + esc(next.name) + ' — ' + esc(goalWords(st)) : 'Top of the path') + '</small></span></button>';
  }
  var done = 0, total = 0;
  PATH_ORDER.concat(SKILL_ORDER).forEach(function (p) { done += stepIndex(id, p); total += PATHS[p].steps.length - 1; });
  v.innerHTML = '<div class="top"><div class="hello"><small>' + esc(personName(id)) + '’s</small><b>Progress</b></div></div>' +
    '<p class="nudge">' + done + ' of ' + total + ' steps unlocked. Hit a step’s goal in a workout and the next one unlocks.</p>' +
    '<div class="sec"><h2>Strength paths</h2></div><div class="plist-cards">' + PATH_ORDER.map(card).join('') + '</div>' +
    '<div class="sec"><h2>Skills</h2></div><p class="muted" style="font-size:14px;margin:-4px 4px 10px">Tap a skill to practise it in your workouts.</p>' +
    '<div class="plist-cards">' + SKILL_ORDER.map(card).join('') + '</div>';
  on(v, '[data-path]', 'click', function (e, b) { openPath(b.dataset.path, function () { renderTab(); }); });
}
