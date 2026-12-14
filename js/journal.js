/* Weekly Journal page: folders -> weeks -> entry, plus likes and comments */
(function () {
  var $ = function (s) { return document.querySelector(s); };

  var TOTAL = 15, CURRENT = 6;
  var folders = [
    { from: 1, to: 1, name: 'Settling in' },
    { from: 2, to: 2, name: 'First calls' },
    { from: 3, to: 3, name: 'Monthly reports' },
    { from: 4, to: 4, name: 'Meetings and notes' },
    { from: 5, to: 5, name: 'A mistake I learned from' },
    { from: 6, to: 6, name: 'My first solo task' },
    { from: 7, to: 7, name: 'Coming up' },
    { from: 8, to: 8, name: 'Coming up' },
    { from: 9, to: 9, name: 'Coming up' },
    { from: 10, to: 10, name: 'Coming up' },
    { from: 11, to: 11, name: 'Coming up' },
    { from: 12, to: 12, name: 'Coming up' },
    { from: 13, to: 13, name: 'Coming up' },
    { from: 14, to: 14, name: 'Coming up' },
    { from: 15, to: 15, name: 'Coming up' }
  ];
  var entries = [
    { t: 'Settling in and learning the filing system', s: 'The first week was about learning where everything lives and why the naming rules matter.', b: ['Most of my day went to sorting and labelling. I started a cheat sheet for the folder names, which helped me stop asking the same question.', 'I also learned that a quick check before saving saves a lot of cleanup later.'] },
    { t: 'First calls and the front desk', s: 'Answering the phone was harder than I expected, but the routine became easier by Friday.', b: ['I wrote down the questions that came up most and practised short, clear answers.', 'When I did not know something, I took a message and passed it on instead of guessing.'] },
    { t: 'Working with the monthly reports', s: 'I helped check the numbers in the monthly summary and learned to trace each figure back to its source.', b: ['Tracing numbers back to their source took longer than I expected, but it made the final totals easier to trust.', 'My supervisor pointed out two places where a formula had been copied incorrectly.'] },
    { t: 'Meetings, minutes and taking notes', s: 'This week I took notes in a team meeting and learned to separate decisions from discussion.', b: ['Writing minutes forced me to listen for what was actually decided.', 'I sent the draft to my supervisor for review before sharing it with the team.'] },
    { t: 'A mistake I learned from', s: 'I sent a file to the wrong folder. Fixing it taught me to check the destination before I click save.', b: ['Nothing was lost, but the mistake took half a morning to undo.', 'Now I confirm the folder path out loud before I move anything.'] },
    { t: 'Handling my first request on my own', s: 'I drafted and sent a routine reply without help, and it went out the same day.', b: ['The request was a simple records check, but I still went through the steps in order and checked my work twice.', 'Doing it on my own made me realise how much of the process I now understand.'] }
  ];
  var selected = CURRENT;
  var openFolder = 0;
  var foldersEl = $('#folders');

  function folderFor(n) {
    for (var i = 0; i < folders.length; i++) {
      if (n >= folders[i].from && n <= folders[i].to) { return i; }
    }
    return 0;
  }

  function renderFolders() {
    foldersEl.innerHTML = '';
    folders.forEach(function (f, i) {
      var locked = f.from > CURRENT;
      var b = document.createElement('button');
      b.className = 'folder f' + ((i % 4) + 1);
      b.disabled = locked;
      b.setAttribute('aria-label', 'Weeks ' + f.from + ' to ' + f.to + ', ' + f.name + (locked ? ', locked' : ''));
      var label = f.from === f.to ? 'Week ' + f.from : 'Weeks ' + f.from + '–' + f.to;
      b.innerHTML =
        '<span class="paper"><span class="ph">' + label + ' picture</span></span>' +
        '<span class="tab"></span>' +
        '<span class="body">' +
          '<span class="range">' + label + '</span>' +
          '<span class="name">' + f.name + '</span>' +
          '<span class="open">' + (locked ? 'Unlocks at week ' + f.from : 'Open this folder →') + '</span>' +
        '</span>';
      b.addEventListener('click', function () { selectWeek(f.from); showFolderView(); });
      foldersEl.appendChild(b);
    });
  }

  function showFolderView() {
    $('#folder-list').hidden = true;
    $('#folder-view').hidden = false;
    window.scrollTo(0, 0);
  }

  function showFolderList() {
    $('#folder-view').hidden = true;
    $('#folder-list').hidden = false;
    window.scrollTo(0, 0);
  }

  function renderWeeks() {
    var f = folders[openFolder];
    $('#fv-range').textContent = f.from === f.to ? 'Week ' + f.from : 'Weeks ' + f.from + '–' + f.to;
    $('#fv-title').textContent = f.name;
    var box = $('#weeks');
    box.innerHTML = '';
    box.hidden = f.from === f.to;
    for (var n = f.from; n <= f.to; n++) {
      (function (n) {
        var b = document.createElement('button');
        b.className = 'week';
        b.textContent = n;
        b.setAttribute('aria-label', 'Week ' + n + (n > CURRENT ? ', locked' : ''));
        b.setAttribute('aria-current', n === selected ? 'true' : 'false');
        b.disabled = n > CURRENT;
        b.addEventListener('click', function () { selectWeek(n); });
        box.appendChild(b);
      })(n);
    }
  }

  function selectWeek(n) {
    selected = n;
    openFolder = folderFor(n);
    var e = entries[n - 1];
    $('#entry-date').textContent = '[Date]';
    $('#entry-title').textContent = 'Week ' + n + ': ' + e.t;
    $('#entry-summary').textContent = e.s;
    var body = $('#entry-body');
    body.innerHTML = '';
    e.b.forEach(function (txt) {
      var p = document.createElement('p');
      p.textContent = txt;
      body.appendChild(p);
    });
    $('#week-prev').disabled = n <= 1;
    $('#week-next').disabled = n >= CURRENT;
    updateActions(n);
    renderWeeks();
  }

  /* Entry actions: views, likes, comments (kept until the page is reloaded) */
  var stats = {}, commentsByWeek = {};
  function getStat(n) {
    if (!stats[n]) { stats[n] = { views: 8 + n * 2, hearts: 2 + (n % 4), liked: false }; }
    return stats[n];
  }
  function refreshActions(n) {
    var s = getStat(n);
    $('#act-heart').setAttribute('aria-pressed', s.liked ? 'true' : 'false');
    $('#heart-count').textContent = s.hearts;
    $('#view-count').textContent = s.views;
    var list = commentsByWeek[n] || [];
    $('#comment-count').textContent = list.length;
    var ul = $('#comment-list');
    ul.innerHTML = '';
    list.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
  }
  function updateActions(n) {
    getStat(n).views += 1;
    $('#comments').hidden = true;
    $('#act-comment').setAttribute('aria-expanded', 'false');
    refreshActions(n);
  }
  $('#act-heart').addEventListener('click', function () {
    var s = getStat(selected);
    s.liked = !s.liked;
    s.hearts += s.liked ? 1 : -1;
    refreshActions(selected);
  });
  $('#act-comment').addEventListener('click', function () {
    var box = $('#comments');
    var opening = box.hidden;
    box.hidden = !opening;
    this.setAttribute('aria-expanded', opening ? 'true' : 'false');
    if (opening) { $('#comment-text').focus(); }
  });
  $('#comment-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var field = $('#comment-text');
    var text = field.value.trim();
    if (!text) { return; }
    (commentsByWeek[selected] = commentsByWeek[selected] || []).push(text);
    field.value = '';
    refreshActions(selected);
  });

  $('#back').addEventListener('click', showFolderList);
  $('#week-prev').addEventListener('click', function () { if (selected > 1) selectWeek(selected - 1); });
  $('#week-next').addEventListener('click', function () { if (selected < CURRENT) selectWeek(selected + 1); });
  renderFolders();
})();
