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
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); syncType(); return '문의가 접수되었습니다. 확인 후 연락드리겠습니다.'; })
        .catch(function () { return '전송에 실패했습니다. 잠시 후 다시 시도하거나 전화로 연락해 주세요.'; })
        .then(function (m) { var n = document.getElementById('form-result'); n.hidden = false; n.textContent = m; n.focus(); });
    });
  }
})();
