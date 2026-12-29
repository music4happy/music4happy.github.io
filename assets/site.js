/* 착한이웃교회 홈페이지 공통 동작 */
(function () {
  /* 모바일 메뉴 */
  var btn = document.querySelector('.menu-btn'), gnb = document.querySelector('.gnb');
  if (btn && gnb) btn.addEventListener('click', function () { var o = gnb.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); btn.textContent = o ? '✕' : '☰'; });

  /* 메인 슬라이드 */
  var slides = document.querySelectorAll('.slide'), dots = document.querySelector('.dots'), cur = 0, timer;
  if (slides.length && dots) {
    slides.forEach(function (s, i) { var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', (i + 1) + '번째 소식'); d.addEventListener('click', function () { go(i); restart(); }); dots.appendChild(d); });
    function go(i) { slides[cur].classList.remove('on'); dots.children[cur].classList.remove('on'); cur = (i + slides.length) % slides.length; slides[cur].classList.add('on'); dots.children[cur].classList.add('on'); }
    function restart() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6000); }
    go(0); restart();
    var x0 = null, hero = document.querySelector('.hero');
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); } x0 = null; });
  }

  /* 사진 크게 보기 */
  var lb = document.getElementById('lightbox');
  if (lb) {
    document.querySelectorAll('[data-zoom]').forEach(function (el) { el.addEventListener('click', function () { lb.querySelector('img').src = el.getAttribute('data-zoom') || el.src; lb.classList.add('on'); }); });
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
  }

  /* 앱(홈 화면 추가) */
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });

  /* 온라인 헌금 */
  var ACC = '농협 351-1208-0675-83', HOLDER = '착한이웃교회';
  var gm = document.createElement('div'); gm.id = 'giveModal'; gm.className = 'give-modal'; gm.setAttribute('role', 'dialog'); gm.setAttribute('aria-label', '온라인 헌금');
  gm.innerHTML = '<div class="give-sheet"><p class="sec-label">온라인 헌금</p><h3>감사의 마음을 드립니다</h3><div class="acc"><span>농협</span><b>351-1208-0675-83</b><small>예금주 착한이웃교회</small></div><button type="button" class="btn btn-gold" id="giveCopy">계좌번호 복사하기</button><p class="gnote">복사한 뒤 사용하시는 은행 앱에서 붙여 넣어 보내 주세요. 주일 예배에는 헌금 시간이 따로 없고, 예배당 헌금함을 이용하실 수 있습니다.</p><button type="button" class="btn btn-line" id="giveClose">닫기</button></div>';
  document.body.appendChild(gm);
  function openGive(e) { if (e) e.preventDefault(); gm.classList.add('on'); }
  document.querySelectorAll('[data-give]').forEach(function (a) { a.addEventListener('click', openGive); });
  if (location.hash === '#give') openGive();
  gm.addEventListener('click', function (e) { if (e.target === gm) gm.classList.remove('on'); });
  document.getElementById('giveClose').addEventListener('click', function () { gm.classList.remove('on'); });
  document.getElementById('giveCopy').addEventListener('click', function () {
    var t = '351-1208-0675-83', b = this;
    var done = function () { b.textContent = '복사했어요! 은행 앱에서 붙여 넣으세요'; setTimeout(function () { b.textContent = '계좌번호 복사하기'; }, 2500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { prompt('계좌번호를 복사해 주세요', t); }); else prompt('계좌번호를 복사해 주세요', t);
  });
})();

/* 대림절 말씀선포 (2026.11.29 ~ 12.24): 메뉴 링크 + 홈 배너 */
(function () {
  var END = '2026-12-27';
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
  if (today > END) return;
  var ul = document.querySelector('.gnb ul');
  if (ul && !ul.querySelector('a[href="/advent2026/"]')) {
    var li = document.createElement('li');
    li.innerHTML = '<a href="/advent2026/" style="color:#e3b54a">대림절 말씀선포<small>Advent</small></a>';
    var after = ul.querySelector('a[href="/goodneighbor-after/"]');
    if (after) after.parentNode.after(li); else ul.insertBefore(li, ul.firstChild);
  }
  var path = location.pathname;
  var hero = document.querySelector('section.hero');
  if ((path === '/' || path === '/index.html') && hero && !document.getElementById('adventBanner')) {
    var a = document.createElement('a');
    a.id = 'adventBanner'; a.href = '/advent2026/';
    a.setAttribute('style', 'display:flex;align-items:center;gap:14px;max-width:1080px;margin:16px auto 0;padding:16px 20px;border-radius:16px;background:#3a2457;color:#fff;text-decoration:none;box-sizing:border-box;width:calc(100% - 32px)');
    a.innerHTML = '<span style="font-size:30px;color:#e3b54a;line-height:1">★</span><span style="flex:1;line-height:1.45"><small style="display:block;color:#e3b54a;font-size:12px">11/29 ~ 12/24 · 매일 한 문장</small><b style="font-size:17px">2026 착한이웃 대림절 말씀선포</b><span style="display:block;font-size:13px;color:#d9cbe8">오늘의 말씀을 다섯 번 선포하고 별을 색칠해요</span></span><span style="font-size:14px;font-weight:700;color:#e3b54a;white-space:nowrap">시작하기 →</span>';
    hero.after(a);
  }
})();

/* 2027 호담완애 말씀선포 (2027.1.3 ~ 1.30): 메뉴 링크 + 홈 배너. 1/3 0시 오픈 전에는 '오픈 예정'으로 보입니다 */
(function () {
  var END = '2027-02-06';
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
  if (today > END) return;
  var before = today < '2027-01-03';
  var ul = document.querySelector('.gnb ul');
  if (ul && !ul.querySelector('a[href="/hodam2027/"]')) {
    var li = document.createElement('li');
    li.innerHTML = '<a href="/hodam2027/" style="color:#e5566b">호담완애 말씀선포<small>' + (before ? '1/3 0시 오픈' : 'Declare') + '</small></a>';
    var after = ul.querySelector('a[href="/goodneighbor-after/"]');
    if (after) after.parentNode.after(li); else ul.insertBefore(li, ul.firstChild);
  }
  var path = location.pathname;
  var hero = document.querySelector('section.hero');
  if ((path === '/' || path === '/index.html') && hero && !document.getElementById('hodamBanner')) {
    var a = document.createElement('a');
    a.id = 'hodamBanner'; a.href = '/hodam2027/';
    a.setAttribute('style', 'display:flex;align-items:center;gap:14px;max-width:1080px;margin:16px auto 0;padding:16px 20px;border-radius:16px;background:#1b2347;color:#fff;text-decoration:none;box-sizing:border-box;width:calc(100% - 32px)');
    a.innerHTML = '<span style="font-size:32px;color:#e5566b;line-height:1">♥</span><span style="flex:1;line-height:1.45"><small style="display:block;color:#d9b36a;font-size:12px">' + (before ? '1월 3일(주일) 0시 오픈 · 1/3 ~ 1/30 · 28일' : '1/3 ~ 1/30 · 매일 한 문장') + '</small><b style="font-size:17px">2027 착한이웃 호담완애 말씀선포</b><span style="display:block;font-size:13px;color:#d3dbeb">오늘의 말씀을 다섯 번 선포하고 하트를 채워요</span></span><span style="font-size:14px;font-weight:700;color:#f08a98;white-space:nowrap">' + (before ? '미리 보기 →' : '시작하기 →') + '</span>';
    hero.after(a);
  }
})();

/* 예수님 소개 메뉴 링크 (모든 페이지 공통) */
(function () {
  var ul = document.querySelector('.gnb ul');
  if (!ul || ul.querySelector('a[href="/jesus.html"]')) return;
  var li = document.createElement('li');
  li.innerHTML = '<a href="/jesus.html">예수님 소개<small>Meet Jesus</small></a>';
  var about = ul.querySelector('a[href="/about.html"]');
  if (about) about.parentNode.after(li); else ul.insertBefore(li, ul.firstChild);
})();
