/* How progress on a path is shown: a vertical path (finished steps folded away,
   your step as a card with a "how close" bar, the next steps locked below),
   a small ring on workout rows, and the Progress tab. */

// the next step's goal, in words ("12 reps on every set", "hold 20s in 3 workouts")
function goalWords(st) {
  return st.hold ? 'hold ' + st.hold + 's' + (st.side ? ' per side' : '') + ' in ' + HOLD_SESSIONS + ' workouts'
    : topReps(st) + ' reps' + (st.side ? ' per side' : '') + ' on every set';
}
// how close you are to unlocking the next step, from your last workout on this step
function stepProgress(id, p) {
  var st = currentStep(id, p), next = PATHS[p].steps[stepIndex(id, p) + 1];
  if (!next) return { frac: 1, text: 'Top of the path — keep it strong', top: true };
  if (st.hold) {
    var hd = ((cfgGet(id).holdDone || {})[p + '|' + st.name] || {}).n || 0;
    return { frac: Math.min(1, hd / HOLD_SESSIONS), text: hd + ' of ' + HOLD_SESSIONS + ' workouts done · hold ' + st.hold + 's' + (st.side ? ' per side' : '') };
  }
  var top = +topReps(st), hist = (setsGet(id)[st.name] || {}).hist || [], h = hist[hist.length - 1];
  if (!h) return { frac: 0, text: 'Not tried yet · goal: ' + top + ' reps on every set' };
  var lo = h.min != null ? h.min : h.r, hi = h.r;
  return { frac: Math.max(0, Math.min(1, lo / top)), text: 'Last time: ' + (lo === hi ? hi : lo + '–' + hi) + ' reps · goal: ' + top + ' on every set' };
}
function barHTML(frac) { return '<span class="pbar" aria-hidden="true"><i style="width:' + Math.round(frac * 100) + '%"></i></span>'; }
// small ring next to a path move's sets in a workout list
function pathRingHTML(id, it) {
  if (!it.path || it.swapped || typeof PATHS === 'undefined' || stepIndexOf(it.path, it.name) === -1) return '';
  var f = stepProgress(id, it.path).frac, C = 2 * Math.PI * 7;
  return '<svg class="pring" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7"/>' +
    (f > 0.02 ? '<circle class="v" cx="9" cy="9" r="7" stroke-dasharray="' + (C * f).toFixed(1) + ' ' + C.toFixed(1) + '"/>' : '') + '</svg>';
}
// the vertical path
function pathViewHTML(id, p) {
  var steps = PATHS[p].steps, i = stepIndex(id, p), st = steps[i], pr = stepProgress(id, p);
  var o = '<div class="pv">';
  if (i > 0) {
    o += '<button class="pv-done" data-showdone>' + I.check + '<span>' + i + (i === 1 ? ' step' : ' steps') + ' done</span>' + I.down + '</button>' +
      '<div class="pv-donelist" hidden>' + steps.slice(0, i).map(function (s, k) {
        return '<button class="pv-row done" data-step="' + k + '">' + figHTML(s.name, 40, id) + '<span class="grow"><b>' + esc(s.name) + '</b></span>' + I.check + '</button>';
      }).join('') + '</div>';
  }
  o += '<div class="pv-cur">' + figHTML(st.name, 64, id) + '<span class="grow"><span class="cap">You’re here</span><b>' + esc(st.name) + '</b>' +
    barHTML(pr.frac) + '<small>' + esc(pr.text) + '</small></span></div>';
  o += steps.slice(i + 1).map(function (s, j) {
    var k = i + 1 + j;
    return '<button class="pv-row locked" data-step="' + k + '">' + figHTML(s.name, 40, id) + '<span class="grow"><b>' + esc(s.name) + '</b>' +
      (j === 0 ? '<small>Unlocks at ' + esc(goalWords(st)) + '</small>' : '') + '</span>' + I.lock + '</button>';
  }).join('');
  return o + '</div>';
}
var _lastPathTap = 0;     // shared, so it survives the view redrawing after a tap
function wirePathView(root, p, onPick) {
  on(root, '[data-showdone]', 'click', function (e, b) {
    var list = $('.pv-donelist', root); list.hidden = !list.hidden; b.classList.toggle('open', !list.hidden);
  });
  on(root, '[data-step]', 'click', function (e, b) {
    var now = Date.now(); if (now - _lastPathTap < 400) return; _lastPathTap = now;     // ignore an accidental double tap
    var k = +b.dataset.step; if (k === stepIndex(App.id, p)) return;
    onPick(k);
  });
}
// a whole path on its own (from the Progress tab); tap a step to switch to it
function openPath(p, onChange) {
  var id = App.id, el = Sheet.open('<div data-pbody></div>');
  function render() {
    var pinned = skillsPinned(id).indexOf(p) !== -1, body = $('[data-pbody]', el), y = el.scrollTop;
    body.innerHTML = '<h2>' + esc(PATHS[p].title) + '</h2>' + pathViewHTML(id, p) +
      '<p class="muted" style="font-size:13px;margin:10px 2px 0">Tap any step to switch to it.</p>' +
      (PATHS[p].skill ? '<button class="btn ' + (pinned ? 'soft' : '') + ' sm" style="margin-top:14px" data-act="pin">' +
        (pinned ? 'Stop practising in my workouts' : 'Practise this in my workouts') + '</button>' +
        '<p class="muted" style="font-size:13px;margin:6px 0 0;text-align:center">Up to 2 skills, right after the warm-up.</p>' : '') +
      '<button class="btn soft sm" style="margin-top:12px" data-act="close">Done</button>';
    el.scrollTop = y;
    wirePathView(body, p, function (k) {
      var steps = PATHS[p].steps, prev = currentStep(id, p).name;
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
    var i = stepIndex(id, p), steps = PATHS[p].steps, st = steps[i], next = steps[i + 1], pr = stepProgress(id, p);
    return '<button class="card pcard" data-path="' + p + '">' + figHTML(st.name, 64, id) + '<span class="grow"><span class="cap">' + esc(PATHS[p].title) +
      (pinned.indexOf(p) !== -1 ? ' · practising' : '') + '</span><b>' + esc(st.name) + '</b>' + barHTML(pr.frac) +
      '<small>' + (next ? 'Next: ' + esc(next.name) : 'Top of the path') + '</small></span><span class="chev">' + I.chev + '</span></button>';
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
