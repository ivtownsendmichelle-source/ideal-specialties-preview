(function () {
  var B = {
    dec: { cls: '', html: 'Congratulations to America\u2019s food banks on a historic investment in ending hunger. We are proud to stand with you. <a href="first-time-buyers.html">New to buying food? Start here</a>' },
    jan: { cls: 'jan', html: 'Ready to put new funding to work? Get delivered pricing on full truckloads of the food your programs need. <a href="start-here.html">Start here</a>' }
  };
  var ban = document.getElementById('ids-banner');
  var mode = 'dec';
  try { mode = localStorage.getItem('ids-banner') || 'dec'; } catch (e) {}
  function setBanner(k) {
    mode = k;
    try { localStorage.setItem('ids-banner', k); } catch (e) {}
    ban.className = 'ids-banner ' + B[k].cls;
    ban.innerHTML = B[k].html;
    void ban.offsetWidth; ban.classList.add('fade');
    var bs = document.querySelectorAll('.preview-switch button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].dataset.b === k);
  }
  var sw = document.createElement('div');
  sw.className = 'preview-switch';
  sw.innerHTML = 'Preview banner: <button type="button" data-b="dec">December</button><button type="button" data-b="jan">January</button>';
  sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setBanner(b.dataset.b); });
  document.body.appendChild(sw);
  setBanner(mode);

  // Booking page
  var st = document.getElementById('st');
  if (!st) return;
  var ST = {AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
  var WEST = ['WA','OR','CA','ID','NV','UT','AZ','MT','WY','CO','NM','AK','HI'];
  var REP = {
    ari: { first: 'Ariel', name: 'Ariel Fradin', role: 'Vice President of Sales, US West', tz: 'Pacific time', cal: 'Ariel\u2019s', pic: '<img class="rep-photo" src="ariel-gradient.webp" alt="Ariel Fradin">', slots: ['9:00 AM','10:30 AM','1:00 PM','2:30 PM'] },
    lorie: { first: 'Lorie', name: 'Lorie Gelb', role: 'President, with 30 years of experience sourcing food for hunger relief', tz: 'Eastern time', cal: 'Lorie\u2019s', pic: '<img class="rep-photo" src="../assets/lorie-gradient.webp" alt="Lorie Gelb">', slots: ['10:00 AM','11:30 AM','2:00 PM','3:30 PM'] }
  };
  var days = ['Mon Jan 5','Tue Jan 6','Wed Jan 7','Thu Jan 8'];
  var rep = null, d = 0, s = -1;
  var dEl = document.getElementById('days'), sEl = document.getElementById('slots'), ok = document.getElementById('ok');
  Object.keys(ST).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = ST[k]; st.appendChild(o); });
  function draw() {
    dEl.innerHTML = days.map(function (x, i) { return '<button type="button" data-d="' + i + '" aria-pressed="' + (i === d) + '">' + x + '</button>'; }).join('');
    sEl.innerHTML = rep.slots.map(function (x, i) { return '<button type="button" data-s="' + i + '" aria-pressed="' + (i === s) + '">' + x + '</button>'; }).join('');
  }
  st.addEventListener('change', function () {
    var w = document.getElementById('bkwrap'); ok.hidden = true;
    if (!st.value) { w.hidden = true; return; }
    rep = REP[WEST.indexOf(st.value) > -1 ? 'ari' : 'lorie']; s = -1;
    document.getElementById('who').innerHTML = rep.pic + '<p class="meta">Phone call \u00b7 30 minutes</p><p class="name">Your contact: ' + rep.first + '</p><p class="title">' + rep.name + '<br>' + rep.role + '</p><p class="row">' + rep.first + ' will call you at the time you pick to talk through your programs, delivery setup, and what you need most this year. No commitment.</p>';
    document.getElementById('tz').textContent = 'Times shown in ' + rep.tz + '. Only open times on ' + rep.cal + ' calendar appear.';
    w.hidden = false; draw();
  });
  dEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { d = +b.dataset.d; s = -1; draw(); } });
  sEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { s = +b.dataset.s; draw(); } });
  document.getElementById('bk').addEventListener('submit', function (e) {
    e.preventDefault(); ok.hidden = false;
    ok.textContent = s < 0 ? 'Pick a time first.' : 'Preview only. In the live version this books ' + days[d] + ' at ' + rep.slots[s] + ' ' + rep.tz + ' on ' + rep.cal + ' Outlook calendar. You get a confirmation email and a reminder the day before, and ' + rep.first + ' calls you at that time.';
  });
})();
