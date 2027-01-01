/* Weekly Journal page: folders -> weeks -> entry */
(function () {
  var $ = function (s) { return document.querySelector(s); };

  var TOTAL = 15, CURRENT = 15;
  var folders = [
    { from: 1, to: 1, name: "Where the Work Began" },
    { from: 2, to: 2, name: "From Paperwork to Participation" },
    { from: 3, to: 3, name: "Between Meetings and Paperwork" },
    { from: 4, to: 4, name: "The Usual Workday" },
    { from: 5, to: 5, name: "Finding My Rhythm" },
    { from: 6, to: 6, name: "From Office to Fieldwork" },
    { from: 7, to: 7, name: "The Ongoing Routine" },
    { from: 8, to: 8, name: "Learning Through Unexpected Situations" },
    { from: 9, to: 9, name: "Keeping the Work Moving" },
    { from: 10, to: 10, name: "Supporting the Preparations" },
    { from: 11, to: 11, name: "Continuing the Office Work" },
    { from: 12, to: 12, name: "A Week of Encoding" },
    { from: 13, to: 13, name: "Preparing for the Next Sporting Event" },
    { from: 14, to: 14, name: "Preparing Records and Resources" },
    { from: 15, to: 15, name: "From First Day to Last" }
  ];
  /* Dummy collage photos. To use your own, replace dummyPhotos(...) in an entry
     with a list of paths, e.g. photos: ['images/week1/1.webp', 'images/week1/2.webp', 'images/week1/3.webp'] */
  function dummyPhotos(week, count) {
    var list = [];
    for (var k = 1; k <= count; k++) { list.push('https://picsum.photos/seed/intern-w' + week + '-' + k + '/800/600'); }
    return list;
  }
  var entries = [
    {
      t: "Where the Work Began",
      s: '',
      b: [
        "The first week of my On-the-Job Training began with meeting our supervisor and getting introduced to the employees of the Curriculum Implementation Division (CID). It was our first opportunity to become familiar with the people and the working environment. Since we were still adjusting to the workplace, we started with basic tasks while receiving instructions about the responsibilities we would eventually handle.",
        "As our training progressed, we were assigned to the Cabid-an office, where our supervisor introduced us to the tasks we would be working on. Upon arriving, we were entrusted with a large volume of important documents that would become part of our initial assignments. This gave us our first glimpse of the responsibilities involved in the office and marked the transition from simply getting acquainted with the workplace to taking part in its actual operations.",
        "Although it was only the beginning of our training, the week gave me an opportunity to meet the people I would be working with, understand our initial responsibilities, and prepare for the tasks ahead."
      ],
      photos: ['images/week1/1.webp', 'images/week1/2.webp', 'images/week1/3.webp', 'images/week1/4.webp', 'images/week1/5.webp']
    },
    {
      t: "From Paperwork to Participation",
      s: '',
      b: [
        "During my second week of On-the-Job Training, we began handling the Obligation Requests for the individuals involved in the upcoming City Meet. Our task involved reviewing, correcting, and organizing the documents to ensure that all information was accurate, complete, and properly arranged before they were forwarded to the City Hall. We carefully checked the names and other details indicated in the records to identify any inconsistencies that needed correction.",
        "On August 27, we prepared and arranged the documents for submission to the City Hall. However, upon presenting them, we were informed that some required documents were still missing. As a result, the documents were returned to our office for further completion and preparation. This experience gave us a better understanding of the importance of checking document requirements and ensuring that all necessary records are complete before submission.",
        "Another significant part of the week took place on August 29, when our supervisor assigned us to assist in a preparatory meeting at the SPES school for the upcoming City Meet. The discussion covered the responsibilities of coaches, the expected behavior of athletes, and other important matters concerning the event. We assisted by monitoring the attendance of participants, documenting the meeting, and handling the food arrangements, including purchasing and preparing food for those in attendance.",
        "Throughout the week, I became more familiar with administrative responsibilities and the preparations involved in organizing a school sports event. It was also an opportunity to experience how office tasks extend beyond document processing and involve coordination and assistance during actual activities."
      ],
      photos: ['images/week2/1.webp', 'images/week2/2.webp', 'images/week2/3.webp', 'images/week2/4.webp', 'images/week2/5.webp', 'images/week2/6.webp']
    },
    {
      t: "Between Meetings and Paperwork",
      s: '',
      b: [
        "During my third week of On-the-Job Training, we continued supporting the preparations for the upcoming City Meet. On September 1, we assisted with another meeting related to the event, where we helped with the necessary arrangements, including preparing snacks for the participants. This gave us another opportunity to take part in the preparations and provide assistance during an important office activity.",
        "On the following days, September 2 and 3, we continued working on the Obligation Requests and other assigned documents. We focused on reviewing, correcting, and organizing the records to ensure that the necessary information was properly arranged. As we continued handling these documents, we became more familiar with the process and the attention required when preparing records for official use.",
        "Although the tasks were a continuation of our previous assignments, each activity allowed us to become more accustomed to the responsibilities entrusted to us. It was another week of learning through actual office work and contributing to the preparations for the upcoming City Meet."
      ],
      photos: ['images/week3/1.webp', 'images/week3/2.webp', 'images/week3/4.webp', 'images/week3/6.webp']
    },
    {
      t: "The Usual Workday",
      s: '',
      b: [
        "During my fourth week of On-the-Job Training, we continued handling the administrative documents related to the upcoming City Meet. Our responsibilities remained focused on reviewing, correcting, and organizing the records to ensure that the information was accurate and properly arranged for further processing.",
        "As we worked on the assigned documents, we became more accustomed to the process and the responsibilities involved in handling official records. Although the activities were similar to those of the previous weeks, they allowed us to develop consistency in our work and become more attentive to the details required when preparing important documents.",
        "This week was a continuation of the work we had started, giving us more opportunities to practice accuracy, patience, and organization in carrying out our assigned responsibilities."
      ],
      photos: ['images/week4/1.webp', 'images/week4/2.webp']
    },
    {
      t: "Finding My Rhythm",
      s: '',
      b: [
        "During my fifth week of On-the-Job Training, we continued assisting with the office's administrative work, particularly in handling the documents assigned to us. As we became more familiar with the tasks, we were able to follow the workflow more comfortably and carry out our responsibilities with greater familiarity.",
        "Working with these documents required us to remain attentive and organized throughout the process. Although the nature of our assignments remained similar to the previous weeks, each task gave us another opportunity to practice what we had learned and become more accustomed to the demands of the workplace.",
        "As the training progressed, I began to understand that becoming familiar with a task also meant learning to perform it with consistency and care."
      ],
      photos: ['images/week5/1.webp', 'images/week5/2.webp']
    },
    {
      t: "From Office to Fieldwork",
      s: '',
      b: [
        "During my sixth week of On-the-Job Training, we were given an opportunity to work on a task that was different from our usual document-related assignments. On September 24, our supervisor asked us to prepare a design template intended for a tarpaulin for the upcoming SDO Sports Clinic. This gave us the chance to work on a more creative task and apply our skills in preparing a visual layout. Although the proposed design was not eventually used, it was still a different experience that allowed us to explore another type of responsibility.",
        "On September 26 and 27, we were assigned to assist during a meeting of coaches and other individuals involved in the upcoming City Meet at SPES Elementary School. We helped facilitate the attendance process by assisting those present at the registration table and ensuring that their attendance was properly recorded. We also helped prepare and organize the food for the attendees. Through these responsibilities, we gained experience in assisting with meeting arrangements and coordinating with different individuals involved in the preparation of the sporting event.",
        "This week gave me the opportunity to take on different responsibilities, from preparing a design template to assisting with meeting arrangements. It reminded me that OJT involves being open to different tasks and learning to adapt to the needs of the workplace."
      ],
      photos: ['images/week6/3.webp', 'images/week6/4.webp', 'images/week6/5.webp', 'images/week6/6.webp', 'images/week6/7.webp', 'images/week6/8.webp']
    },
    {
      t: "The Ongoing Routine",
      s: '',
      b: [
        "During my seventh week of On-the-Job Training, we continued working on the administrative documents assigned to us at the office. Our responsibilities mainly involved reviewing and arranging records, making sure that the information was properly checked and organized for further processing.",
        "As we continued handling these documents, we became more familiar with the office's document-processing procedures and the importance of maintaining accuracy in every task. Although the activities were similar to those of the previous weeks, they allowed us to practice consistency, patience, and attention to detail while carrying out our assigned responsibilities."
      ],
      photos: ['images/week7/3.webp']
    },
    {
      t: "Learning Through Unexpected Situations",
      s: '',
      b: [
        "During my eighth week of On-the-Job Training, we returned to the Burabod office to continue our assigned responsibilities. One of our tasks was encoding the names of coaches and other individuals involved in the SDO Sorsogon City Live-Out Sports Clinic. This involved entering the necessary information into the designated records as part of the preparations for the upcoming activity.",
        "On October 7, we were assigned to assist with a medical activity at Balogo Elementary School for the young athletes. We helped take the children's vital signs and provided assistance to the nurses during the activity. The following day, October 8, we went to Bacon to assist with another medical activity. These assignments allowed us to participate in activities outside our usual office responsibilities and work alongside healthcare personnel in providing assistance to the young athletes.",
        "During these medical activities, I also encountered situations that reminded me that working with different individuals requires patience and understanding. There were instances when some coaches did not follow the instructions given by the healthcare personnel. One incident that particularly stayed with me involved a coach who became upset with a nurse after being advised not to participate in the activity due to her high blood pressure. Despite the coach's reaction, the nurse had to prioritize her health and safety. Witnessing this situation made me realize that health-related instructions should be taken seriously and respected. It also taught me that professionalism involves not only carrying out our responsibilities but also showing respect and understanding toward others, especially when decisions are made to protect our health and safety.",
        "Overall, this week gave me the opportunity to experience different responsibilities, from encoding information for an upcoming sports activity to assisting during school-based medical activities. More importantly, it taught me that being part of a workplace also means learning how to deal with different people, respect professional decisions, and understand the importance of following instructions."
      ],
      photos: ['images/week8/1.webp', 'images/week8/2.webp', 'images/week8/3.webp', 'images/week8/4.webp']
    },
    {
      t: "Keeping the Work Moving",
      s: '',
      b: [
        "During my ninth week of On-the-Job Training, we returned to our office responsibilities, particularly encoding data related to the SDO Sorsogon City Live-Out Sports Clinic. We also handled other encoding tasks assigned to us as part of the office's ongoing administrative work.",
        "As we worked on the different records, we continued practicing accuracy and attention to detail when entering information. Although we had already become familiar with encoding tasks from our previous assignments, this week gave us more opportunities to improve our skills and become more comfortable handling different sets of information.",
        "This week was another opportunity to strengthen the skills we had been developing throughout our training. It reminded me that even familiar tasks require focus, consistency, and responsibility to ensure that the work is properly completed."
      ],
      photos: ['images/week9/1.webp', 'images/week9/2.webp']
    },
    {
      t: "Supporting the Preparations",
      s: '',
      b: [
        "During my tenth week of On-the-Job Training, we continued assisting with the medical activities for the young athletes. On October 21, we went to another school in Bacon to assist with the medical activity, which lasted from morning until afternoon. The following day, October 22, we were assigned to assist with another medical activity at Sorsogon National High School (SNHS).",
        "Aside from the medical activities, we were also given tasks related to the preparations for the upcoming City Meet. On the afternoon of October 22, we went to the DepEd Supply Office in Cabid-an to collect medals and other supplies that would be used for the event. During the following days, we worked on preparing and printing certificates needed for the City Meet. On October 25, we delivered the certificates to SNHS and once again assisted in distributing food to the coaches.",
        "By October 26, our assigned activities had become lighter, and we no longer had major tasks to work on. Nevertheless, the responsibilities we handled throughout the week allowed us to contribute to different aspects of the event preparations.",
        "This week gave me another opportunity to experience the work involved in organizing a school sports event. From assisting with medical activities to preparing certificates and organizing supplies, I learned that even tasks performed behind the scenes play an important role in making an event possible."
      ],
      photos: ['images/week10/1.webp', 'images/week10/2.webp', 'images/week10/3.webp', 'images/week10/4.webp', 'images/week10/5.webp', 'images/week10/6.webp', 'images/week10/7.webp']
    },
    {
      t: "Continuing the Office Work",
      s: '',
      b: [
        "After several weeks of assisting with the preparations and activities for the City Meet, we spent November 3 and 4 returning to our usual office responsibilities. Most of our time was devoted to attending to paperwork and handling the documents assigned to us.",
        "It was a quieter part of our OJT journey compared to the previous weeks, which involved medical activities and event preparations. This time, we focused on the tasks waiting for us at the office and continued with the work entrusted to our team."
      ],
      photos: ['images/week11/1.webp', 'images/week11/2.webp']
    },
    {
      t: "A Week of Encoding",
      s: '',
      b: [
        "During my twelfth week of On-the-Job Training, our assigned responsibilities mainly involved encoding. We spent the week entering information into office records and working on the data assigned to us. Aside from our encoding tasks, we also assisted during a meeting, helping with the preparations and other tasks needed throughout the activity.",
        "Compared to the previous week, which focused more on handling paperwork, this week allowed us to experience both office encoding responsibilities and assisting during an office meeting. It was another productive week that gave us more opportunities to contribute and learn through our assigned tasks."
      ],
      photos: ['images/week12/1.webp', 'images/week12/2.webp']
    },
    {
      t: "Preparing for the Next Sporting Event",
      s: '',
      b: [
        "During my thirteenth week of On-the-Job Training, our tasks focused on preparing and organizing documents for the athletes who would be involved in the upcoming Palarong Bicol. We spent the week printing and processing the necessary documents, as well as checking the requirements submitted by the athletes to ensure that they were correct and complete.",
        "This task required us to go through the submitted documents carefully and identify any missing or incorrect requirements that needed attention. It was another part of the preparations for a major sporting event, allowing us to contribute to the administrative work needed before the athletes could participate."
      ],
      photos: ['images/week13/3.webp', 'images/week13/2.webp', 'images/week13/1.webp']
    },
    {
      t: "Preparing Records and Resources",
      s: '',
      b: [
        "During my fourteenth week of On-the-Job Training, we were assigned tasks related to the preparations for the upcoming Palarong Bicol. One of our responsibilities was to locate important certificates from the previous event. This involved going through existing records to find the specific documents needed by the office.",
        "We were also tasked with encoding the supplies that would be used for Palarong Bicol. Through this assignment, we helped organize and record the necessary resources for the upcoming event. Although our tasks were mostly administrative, they were part of the preparations that needed to be completed before the event could take place."
      ],
      photos: ['images/week14/1.webp', 'images/week14/2.webp', 'images/week14/3.webp']
    },
    {
      t: "From First Day to Last",
      s: '',
      b: [
        "As my On-the-Job Training came to an end, my final week was spent completing another set of administrative responsibilities. On December 7, I accompanied Ma'am Isabella and Sir Patrick to the Cabid-an office for additional tasks. One of our main responsibilities was reconstructing attendance records needed for the Division Office's liquidation. This included reviewing records related to T-shirt distribution and identifying attendees with missing meeting attendance. We also prepared the necessary documents for submission to the Division Office in Burabod.",
        "On December 9, I accompanied Ma'am Isabella to the City Hall to submit the prepared documents. It was one of my final assignments during the training and marked my last day as an OJT trainee. After weeks of handling different responsibilities and experiencing various office activities, I finally completed my required training.",
        "Looking back, my OJT journey gave me experiences beyond what I initially expected. From encoding and processing documents to assisting during meetings, medical activities, and sporting event preparations, I was able to experience different aspects of the working environment.",
        "I am especially grateful to our supervisor, Sir Ruel Frago, together with Ma'am Isabella and Sir Patrick, for their guidance, patience, and support throughout our training. They entrusted us with different responsibilities and gave us opportunities to learn through actual workplace experiences. I truly appreciate everything they have taught us and the chance to work alongside them.",
        "December 9 marked the end of my OJT journey, but the experiences, memories, and lessons I gained will remain with me as I take my next steps beyond college."
      ],
      photos: ['images/week15/4.webp', 'images/week15/1.webp', 'images/week15/2.webp', 'images/week15/3.webp']
    }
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

  /* Sneak peek shown on hover: the week's first photo and its opening lines */
  function escapeHtml(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function peekHtml(week) {
    var e = entries[week - 1];
    if (!e) { return ''; }
    var img = e.photos && e.photos.length ? '<img src="' + e.photos[0] + '" alt="" loading="lazy">' : '';
    return img + '<span class="peek">' + escapeHtml(e.b[0] || '') + '</span>';
  }

  /* Fade the old view out, make the change, then fade the new view in */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var swapping = false;
  function fadeSwap(outEl, change, inEl) {
    if (reduceMotion) { change(); return; }
    if (swapping) { return; }
    swapping = true;
    outEl.classList.add('fade-out');
    setTimeout(function () {
      outEl.classList.remove('fade-out');
      change();
      inEl.classList.remove('fade-in');
      void inEl.offsetWidth;
      inEl.classList.add('fade-in');
      swapping = false;
    }, 220);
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
        '<span class="paper" aria-hidden="true">' + peekHtml(f.from) + '</span>' +
        '<span class="tab"></span>' +
        '<span class="body">' +
          '<span class="range">' + label + '</span>' +
          '<span class="name">' + f.name + '</span>' +
          (locked ? '<span class="open">Unlocks at week ' + f.from + '</span>' : '') +
        '</span>';
      b.addEventListener('click', function () {
        fadeSwap($('#folder-list'), function () { selectWeek(f.from); showFolderView(); }, $('#folder-view'));
      });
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
  }

  /* Click-to-enlarge photo viewer */
  var vw = document.createElement('div');
  vw.className = 'viewer';
  vw.hidden = true;
  vw.innerHTML = '<button class="v-close" aria-label="Close">&times;</button><button class="v-prev" aria-label="Previous photo">&#8249;</button><img alt=""><button class="v-next" aria-label="Next photo">&#8250;</button><span class="v-count"></span>';
  document.body.appendChild(vw);
  var vList = [], vIdx = 0, vWeek = 0;
  var vTimer;
  function showViewer(animate) {
    var im = vw.querySelector('img');
    var apply = function () {
      im.src = vList[vIdx];
      im.alt = 'Week ' + vWeek + ' photo ' + (vIdx + 1);
      vw.querySelector('.v-count').textContent = (vIdx + 1) + ' / ' + vList.length;
      vw.querySelector('.v-prev').hidden = vw.querySelector('.v-next').hidden = vList.length < 2;
      im.classList.remove('swap');
    };
    if (!animate) { apply(); return; }
    im.classList.add('swap');
    clearTimeout(vTimer);
    vTimer = setTimeout(apply, 180);
  }
  function openViewer(list, i, week) {
    clearTimeout(vTimer);
    vList = list; vIdx = i; vWeek = week; showViewer(false);
    vw.hidden = false;
    document.body.style.overflow = 'hidden';
    void vw.offsetWidth;
    vw.classList.add('open');
  }
  function closeViewer() {
    vw.classList.remove('open');
    document.body.style.overflow = '';
    clearTimeout(vTimer);
    vTimer = setTimeout(function () { vw.hidden = true; }, 280);
  }
  function stepViewer(d) { vIdx = (vIdx + d + vList.length) % vList.length; showViewer(true); }
  vw.addEventListener('click', function (ev) { if (ev.target === vw || ev.target.className === 'v-close') { closeViewer(); } });
  vw.querySelector('.v-prev').addEventListener('click', function () { stepViewer(-1); });
  vw.querySelector('.v-next').addEventListener('click', function () { stepViewer(1); });
  document.addEventListener('keydown', function (ev) {
    if (vw.hidden) { return; }
    if (ev.key === 'Escape') { closeViewer(); }
    else if (ev.key === 'ArrowLeft' && vList.length > 1) { stepViewer(-1); }
    else if (ev.key === 'ArrowRight' && vList.length > 1) { stepViewer(1); }
  });

  function selectWeek(n) {
    selected = n;
    openFolder = folderFor(n);
    var e = entries[n - 1];
    $('#entry').setAttribute('data-week', n);
    $('#entry-summary').textContent = e.s;
    $('#entry-summary').hidden = !e.s;
    var photos = $('#entry-photos');
    photos.innerHTML = '';
    photos.setAttribute('data-count', e.photos.length);
    e.photos.forEach(function (src, k) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = 'Week ' + n + ' photo ' + (k + 1);
      img.loading = 'lazy';
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', function () { openViewer(e.photos, k, n); });
      img.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openViewer(e.photos, k, n); } });
      photos.appendChild(img);
    });
    var words = e.b.join(' ').split(/\s+/).length;
    $('#read-time').textContent = Math.max(1, Math.round(words / 200)) + ' min read';
    var body = $('#entry-body');
    body.innerHTML = '';
    e.b.forEach(function (txt) {
      var p = document.createElement('p');
      p.textContent = txt;
      body.appendChild(p);
    });
    $('#week-prev').disabled = n <= 1;
    $('#week-next').disabled = n >= CURRENT;
    renderWeeks();
  }

  $('#back').addEventListener('click', function () { fadeSwap($('#folder-view'), showFolderList, $('#folder-list')); });
  $('#week-prev').addEventListener('click', function () {
    if (selected > 1) { fadeSwap($('#entry'), function () { selectWeek(selected - 1); window.scrollTo(0, 0); }, $('#entry')); }
  });
  $('#week-next').addEventListener('click', function () {
    if (selected < CURRENT) { fadeSwap($('#entry'), function () { selectWeek(selected + 1); window.scrollTo(0, 0); }, $('#entry')); }
  });
  renderFolders();
})();
