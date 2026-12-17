(function () {
  var B = {
    dec: { cls: '', html: 'Congratulations to America\u2019s food banks on a historic investment in ending hunger. We are proud to stand with you. <a href="first-time-buyers.html">New to I Deal Specialties? Start here</a>' },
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

  // Contact forms (preview only)
  var ST = {AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
  var st = document.getElementById('st');
  if (st) Object.keys(ST).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = ST[k]; st.appendChild(o); });
  ['lf', 'cf'].forEach(function (id) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = document.getElementById('ok'); ok.hidden = false;
      ok.textContent = 'Thank you. A member of the I Deal Specialties team will be in touch soon. (Preview only. In the live version this goes straight to Mark\u2019s inbox.)';
    });
  });
})();
