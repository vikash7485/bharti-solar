/* Shree Bharati Infratech — site interactions
   - Hindi / English toggle (remembered)
   - Mobile menu
   - Subsidy & savings calculator
   - Enquiry form → WhatsApp
   - Reveal-on-scroll, header shadow
*/
(function () {
  'use strict';

  var root = document.documentElement;
  var WA_OFFICE = '918294466135';

  /* ---------- Language ---------- */
  var TITLES = {
    hi: 'Shree Bharati Infratech | समस्तीपुर में रूफटॉप सोलर | PM सूर्य घर सब्सिडी',
    en: 'Shree Bharati Infratech | Rooftop Solar in Samastipur, Bihar | PM Surya Ghar Subsidy'
  };

  function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'hi'; }

  function applyLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    document.title = TITLES[l];
    document.querySelectorAll('[data-ph-' + l + ']').forEach(function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + l));
    });
    document.querySelectorAll('option[data-' + l + ']').forEach(function (o) {
      o.textContent = o.getAttribute('data-' + l);
    });
    try { localStorage.setItem('sbi-lang', l); } catch (e) {}
    updateCalc();
  }

  document.querySelector('.lang-toggle').addEventListener('click', function () {
    applyLang(lang() === 'hi' ? 'en' : 'hi');
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Header on scroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Calculator ----------
     Figures follow the client's own published price chart.
     Central (PM Surya Ghar): ₹30k/kW up to 2 kW, ₹18k for 3rd kW, max ₹78k.
     Bihar top-up: ₹10k/kW, max ₹20k. */
  var PLANS = {
    1: { cost: 70000,  central: 30000, state: 10000, lo: 4,  hi: 5 },
    2: { cost: 140000, central: 60000, state: 20000, lo: 8,  hi: 10 },
    3: { cost: 198000, central: 78000, state: 20000, lo: 12, hi: 15 },
    4: { cost: 260000, central: 78000, state: 20000, lo: 16, hi: 20 },
    5: { cost: 325000, central: 78000, state: 20000, lo: 20, hi: 25 }
  };
  var RATE = 7;              // ₹ per unit (approx.)
  var UNITS_PER_KW = 135;    // units / month / kW (~4.5 per day)

  var bill = document.getElementById('bill');
  var billOut = document.getElementById('billOut');
  var suggestTag = document.getElementById('suggestTag');
  var kwInputs = document.querySelectorAll('input[name="kw"]');
  var manualKw = false;

  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }
  function $(id) { return document.getElementById(id); }

  function suggestedKw(b) {
    var units = b / RATE;
    return Math.max(1, Math.min(5, Math.round(units / UNITS_PER_KW)));
  }

  function selectedKw() {
    var c = document.querySelector('input[name="kw"]:checked');
    return c ? +c.value : 2;
  }

  function updateCalc() {
    if (!bill) return;
    var b = +bill.value;
    var l = lang();
    billOut.textContent = inr(b) + (b >= 8000 ? '+' : '');
    bill.style.setProperty('--fill', ((b - bill.min) / (bill.max - bill.min) * 100) + '%');

    var sug = suggestedKw(b);
    if (!manualKw) {
      kwInputs.forEach(function (i) { i.checked = (+i.value === sug); });
    }
    var kw = selectedKw();
    suggestTag.classList.toggle('off', kw !== sug);

    var p = PLANS[kw];
    var subsidy = p.central + p.state;
    var pay = p.cost - subsidy;
    var consumption = b / RATE;
    var generation = kw * UNITS_PER_KW;
    var monthlySave = Math.min(generation, consumption) * RATE;
    var payback = pay / (monthlySave * 12);

    $('rPay').textContent = inr(pay);
    $('rCost').textContent = inr(p.cost);
    $('rCentral').textContent = inr(p.central);
    $('rState').textContent = inr(p.state);
    $('rUnits').textContent = p.lo + '–' + p.hi + (l === 'hi' ? ' यूनिट' : ' units');
    $('rSave').textContent = inr(monthlySave);
    $('rPayback').textContent = (payback < 1 ? '< 1' : payback.toFixed(1)) + (l === 'hi' ? ' साल' : ' years');

    var msg = l === 'hi'
      ? 'नमस्ते Shree Bharati Infratech! मुझे ' + kw + ' kW सोलर सिस्टम का कोटेशन चाहिए। मेरा मासिक बिजली बिल लगभग ' + inr(b) + ' है। कृपया फ्री साइट विज़िट के लिए संपर्क करें।'
      : 'Hello Shree Bharati Infratech! I would like a quote for a ' + kw + ' kW solar system. My monthly electricity bill is about ' + inr(b) + '. Please contact me for a free site visit.';
    $('calcWa').href = 'https://wa.me/' + WA_OFFICE + '?text=' + encodeURIComponent(msg);
  }

  if (bill) {
    bill.addEventListener('input', function () { manualKw = false; updateCalc(); });
    kwInputs.forEach(function (i) {
      i.addEventListener('change', function () { manualKw = true; updateCalc(); });
    });
  }

  /* ---------- Enquiry form → WhatsApp ---------- */
  var form = document.getElementById('leadForm');
  var errBox = document.getElementById('formError');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var l = lang();
    var f = form.elements;
    var nameEl = f.namedItem('name'), phoneEl = f.namedItem('phone');
    var name = nameEl.value.trim();
    var phoneRaw = phoneEl.value.replace(/\D/g, '');
    var phone = phoneRaw.length > 10 ? phoneRaw.slice(-10) : phoneRaw;
    var area = f.namedItem('area').value.trim();
    var billEl = f.namedItem('bill'), needEl = f.namedItem('need');
    var billSel = billEl.options[billEl.selectedIndex];
    var need = needEl.options[needEl.selectedIndex].textContent;

    nameEl.classList.toggle('invalid', !name);
    var phoneOk = /^[6-9]\d{9}$/.test(phone);
    phoneEl.classList.toggle('invalid', !phoneOk);

    if (!name || !phoneOk) {
      errBox.textContent = l === 'hi'
        ? 'कृपया अपना नाम और सही 10 अंकों का मोबाइल नंबर भरें।'
        : 'Please enter your name and a valid 10-digit mobile number.';
      errBox.hidden = false;
      (!name ? nameEl : phoneEl).focus();
      return;
    }
    errBox.hidden = true;

    var billTxt = billSel && billSel.value !== '' ? billSel.textContent : (l === 'hi' ? 'नहीं बताया' : 'Not specified');
    var lines = l === 'hi'
      ? ['नमस्ते Shree Bharati Infratech! 🙏', 'मुझे फ्री साइट विज़िट चाहिए।', '', 'नाम: ' + name, 'मोबाइल: ' + phone, 'एरिया: ' + (area || '-'), 'मासिक बिल: ' + billTxt, 'ज़रूरत: ' + need]
      : ['Hello Shree Bharati Infratech! 🙏', 'I would like a free site visit.', '', 'Name: ' + name, 'Mobile: ' + phone, 'Area: ' + (area || '-'), 'Monthly bill: ' + billTxt, 'Requirement: ' + need];

    window.open('https://wa.me/' + WA_OFFICE + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Misc ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  applyLang(lang());
})();
