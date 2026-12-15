/* SOYANG RICE LAB — 공통 스크립트 (외부 라이브러리 없음) */
(function () {
  document.documentElement.classList.add('js');

  // 모바일 햄버거 메뉴
  var burger = document.querySelector('.burger');
  var mnav = document.querySelector('.mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // COMPANY 버튼 → 사업자 정보 패널
  var coBtn = document.getElementById('co-btn');
  var co = document.getElementById('co');
  if (coBtn && co) {
    coBtn.addEventListener('click', function () {
      co.hidden = !co.hidden;
      coBtn.setAttribute('aria-expanded', co.hidden ? 'false' : 'true');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !co.hidden) { co.hidden = true; coBtn.setAttribute('aria-expanded', 'false'); coBtn.focus(); } });
  }

  // HOME 캐러셀: 자동 전환 + 장수 표시
  document.querySelectorAll('.carousel').forEach(function (c) {
    var imgs = c.querySelectorAll('.slides img'), dots = c.querySelectorAll('.dot'), cnt = c.querySelector('.count b');
    var i = 0, n = imgs.length, timer = null;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(k) {
      i = (k + n) % n;
      imgs.forEach(function (im, j) { im.classList.toggle('on', j === i); });
      dots.forEach(function (d, j) { d.classList.toggle('on', j === i); if (j === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      if (cnt) cnt.textContent = (i + 1 < 10 ? '0' : '') + (i + 1);
    }
    function play() { if (!still) { stop(); timer = setInterval(function () { go(i + 1); }, 4000); } }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    dots.forEach(function (d, j) { d.addEventListener('click', function () { go(j); play(); }); });
    var pv = c.querySelector('.prev'), nx = c.querySelector('.next');
    if (pv) pv.addEventListener('click', function () { go(i - 1); play(); });
    if (nx) nx.addEventListener('click', function () { go(i + 1); play(); });
    c.addEventListener('mouseenter', stop); c.addEventListener('mouseleave', play);
    c.addEventListener('focusin', stop); c.addEventListener('focusout', play);
    play();
  });

  // ABOUT: 스크롤 위치에 따라 왼쪽 사진 교체
  var pics = document.querySelectorAll('.sc-pics img');
  if (pics.length && 'IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        pics.forEach(function (im) { im.classList.toggle('on', im.getAttribute('data-for') === id); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.panel').forEach(function (p) { po.observe(p); });
  }

  // 스크롤 페이드인 (절제된 효과)
  var fades = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    fades.forEach(function (el) { io.observe(el); });
  } else {
    fades.forEach(function (el) { el.classList.add('in'); });
  }

  // 카테고리 필터 (MENU, PROJECTS)
  document.querySelectorAll('[data-filter-group]').forEach(function (tabs) {
    var target = document.getElementById(tabs.getAttribute('data-filter-group'));
    if (!target) return;
    var btns = tabs.querySelectorAll('button[data-filter]');
    function apply(cat) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === cat ? 'true' : 'false'); });
      target.querySelectorAll('[data-cat]').forEach(function (el) {
        el.hidden = !(cat === 'all' || el.getAttribute('data-cat') === cat);
      });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
    var hash = (location.hash || '').replace('#', '');
    var preset = tabs.querySelector('button[data-filter="' + hash + '"]');
    apply(preset ? hash : 'all');
  });

  // 문의 폼: 제품명 자동 입력 · 유형별 항목 · 유효성 검사
  var form = document.getElementById('inquiry');
  if (form) {
    var params = new URLSearchParams(location.search);
    var product = params.get('product');
    if (product) {
      form.elements.product.value = product;
      if (!form.elements.type.value) form.elements.type.value = '일반 구매문의';
    }
    var bulk = form.querySelectorAll('[data-bulk]');
    function syncType() {
      var t = form.elements.type.value;
      var show = t === '단체 및 대량주문' || t === '기업 및 기관 납품' || t === '일반 구매문의';
      bulk.forEach(function (el) { el.hidden = !show; });
    }
    form.elements.type.addEventListener('change', syncType);
    syncType();

    form.addEventListener('submit', function (ev) {
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (el) {
        var box = el.closest('.fld, .agree');
        var msg = box && box.querySelector('.err');
        var bad = el.type === 'checkbox' ? !el.checked : !el.value.trim();
        if (msg) msg.textContent = bad ? '필수 항목입니다.' : '';
        if (bad && ok) { el.focus(); ok = false; }
      });
      if (!ok) { ev.preventDefault(); return; }
      var endpoint = form.getAttribute('action');
      if (!endpoint || endpoint === '#') {
        ev.preventDefault();
        var n = document.getElementById('form-result');
        n.hidden = false;
        n.textContent = '문의 접수 기능은 준비 중입니다. 급한 문의는 전화 또는 이메일로 연락해 주세요.';
        return;
      }
      ev.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = '보내는 중…';
      var E = form.elements, fd = {};
      fd.access_key = E.access_key.value;
      fd.from_name = E.from_name.value;
      fd.botcheck = !!(E.botcheck && E.botcheck.checked);
      fd.subject = '[소양라이스랩 문의] ' + (E.type.value || '홈페이지 문의') + ' - ' + E.name.value.trim();
      if (E.email.value.trim()) fd.replyto = E.email.value.trim();
      [['type', '문의 유형'], ['name', '성함'], ['company', '기업·기관명'], ['phone', '연락처'], ['email', '이메일'], ['product', '문의 제품'], ['qty', '희망 수량'], ['date', '희망 납품일'], ['message', '문의 내용']].forEach(function (f) {
        var el = E[f[0]]; if (!el) return;
        var box = el.closest('[data-bulk]'); if (box && box.hidden) return;
        var v = el.value.trim(); if (v) fd[f[1]] = v;
      });
      fd['개인정보 수집·이용 동의'] = E.agree.checked ? '동의함' : '';
      /* 한글 항목명이 깨지지 않도록 JSON(UTF-8)으로 전송 */
      fetch(endpoint, { method: 'POST', body: JSON.stringify(fd), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === false) throw new Error(); }); })
        .then(function () { form.reset(); syncType(); return '문의가 접수되었습니다. 확인 후 연락드리겠습니다.'; })
        .catch(function () { return '전송에 실패했습니다. 잠시 후 다시 시도하거나 전화로 연락해 주세요.'; })
        .then(function (m) { btn.disabled = false; btn.textContent = '문의 보내기'; var n = document.getElementById('form-result'); n.hidden = false; n.textContent = m; n.focus(); });
    });
  }
})();

/* 개인정보 처리방침 팝업 */
(function(){
  var d=document.getElementById('privacy'); if(!d||!d.showModal)return;
  function open(){ if(!d.open) d.showModal(); }
  document.querySelectorAll('[data-open="privacy"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open();});});
  d.querySelector('.pp-x').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
  if(location.hash==='#privacy') open();
})();
