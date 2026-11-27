document.addEventListener('DOMContentLoaded', function () {
    // Mobile nav toggle
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('nav.main');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
    }

    // Project category tabs & Direct Link Handling (#kiswa, #carpets, #museums)
    var tabBtns = document.querySelectorAll('.tab-btn');
    if (tabBtns.length > 0) {
        function activateTab(cat) {
            var targetBtn = document.querySelector('.tab-btn[data-cat="' + cat + '"]');
            var targetPanel = document.getElementById('panel-' + cat);
            if (targetBtn && targetPanel) {
                document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
                document.querySelectorAll('.cat-panel').forEach(function (p) { p.classList.remove('active'); });
                targetBtn.classList.add('active');
                targetPanel.classList.add('active');
            }
        }

        tabBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var cat = btn.getAttribute('data-cat');
                activateTab(cat);
            });
        });

        window.addEventListener('hashchange', function () { var h = window.location.hash.replace('#', ''); if (h) activateTab(h); });

        // Check URL Hash on page load
        var hash = window.location.hash.replace('#', '');
        if (hash) {
            activateTab(hash);
        }
    }

    // Gallery lightbox (prev/next, keyboard, swipe)
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightbox-img');
    if (lb && lbImg) {
        var list = [], idx = 0;
        var cnt = lb.querySelector('.lb-count');
        function show() {
            lbImg.src = list[idx];
            if (cnt) cnt.textContent = (idx + 1) + ' / ' + list.length;
            lb.classList.toggle('multi', list.length > 1);
        }
        function openGallery(l, i) { list = l; idx = Math.max(0, i || 0); show(); lb.classList.add('open'); }
        function step(d) { if (list.length > 1) { idx = (idx + d + list.length) % list.length; show(); } }
        function closeLightbox() { lb.classList.remove('open'); lbImg.src = ''; }
        function abs(u) { var a = document.createElement('a'); a.href = u; return a.href; }

        document.querySelectorAll('.piece').forEach(function (piece) {
            var l = [];
            try { l = JSON.parse(piece.getAttribute('data-gallery') || '[]'); } catch (e) { l = []; }
            piece.querySelectorAll('.imgs img').forEach(function (img) {
                img.addEventListener('click', function () {
                    var cur = l.length ? l : [img.getAttribute('src')];
                    var i = 0, here = abs(img.getAttribute('src'));
                    cur.forEach(function (u, k) { if (abs(u) === here) i = k; });
                    openGallery(cur, i);
                });
            });
            var more = piece.querySelector('.more-btn');
            if (more) more.addEventListener('click', function () { openGallery(l, 0); });
        });

        lb.addEventListener('click', function (e) {
            if (e.target === lb || e.target.classList.contains('close')) closeLightbox();
            else if (e.target.classList.contains('lb-prev')) step(-1);
            else if (e.target.classList.contains('lb-next')) step(1);
        });
        document.addEventListener('keydown', function (e) {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') step(-1);
            else if (e.key === 'ArrowRight') step(1);
        });
        var sx = null;
        lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
        lb.addEventListener('touchend', function (e) {
            if (sx === null) return;
            var dx = e.changedTouches[0].clientX - sx;
            if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
            sx = null;
        });
    }

    // Research page: tabs + live search
    var rBtns = document.querySelectorAll('.rtab-btn');
    if (rBtns.length) {
        var rSearch = document.getElementById('rsearch');
        var rEmpty = document.querySelector('.rempty');
        function applyFilter() {
            var q = (rSearch && rSearch.value || '').trim().toLowerCase();
            var panel = document.querySelector('.rpanel.active');
            if (!panel) return;
            var items = panel.querySelectorAll('[data-search]'), shown = 0;
            items.forEach(function (el) {
                var ok = !q || el.getAttribute('data-search').indexOf(q) !== -1;
                el.style.display = ok ? '' : 'none';
                if (ok) shown++;
            });
            if (rEmpty) rEmpty.hidden = shown !== 0;
        }
        function activateR(name) {
            var b = document.querySelector('.rtab-btn[data-r="' + name + '"]');
            var p = document.getElementById('rp-' + name);
            if (!b || !p) return;
            rBtns.forEach(function (x) { x.classList.remove('active'); });
            document.querySelectorAll('.rpanel').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active'); p.classList.add('active');
            applyFilter();
        }
        rBtns.forEach(function (b) { b.addEventListener('click', function () { activateR(b.getAttribute('data-r')); }); });
        if (rSearch) rSearch.addEventListener('input', applyFilter);
        if (window.location.hash) activateR(window.location.hash.replace('#', ''));
    }

    // Contact form -> Formspree (Direct AJAX submit)
    var form = document.querySelector('form.contact');
    if (form) {
        var statusEl = form.querySelector('.form-status');
        var btn = form.querySelector('button[type=submit]');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var okMsg = form.getAttribute('data-ok') || 'تم الإرسال بنجاح!';
            var errMsg = form.getAttribute('data-err') || 'حدث خطأ، يرجى المحاولة لاحقاً.';
            var sendingMsg = form.getAttribute('data-sending') || 'جاري الإرسال...';
            var sendMsg = form.getAttribute('data-send') || 'إرسال الرسالة';

            btn.disabled = true;
            btn.textContent = sendingMsg;
            if (statusEl) statusEl.textContent = '';

            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(function (res) {
                if (res.ok) {
                    if (statusEl) {
                        statusEl.style.color = '#1a7f4a';
                        statusEl.textContent = okMsg;
                    }
                    form.reset();
                } else {
                    if (statusEl) {
                        statusEl.style.color = '#c0392b';
                        statusEl.textContent = errMsg;
                    }
                }
            }).catch(function () {
                if (statusEl) {
                    statusEl.style.color = '#c0392b';
                    statusEl.textContent = errMsg;
                }
            }).finally(function () {
                btn.disabled = false;
                btn.textContent = sendMsg;
            });
        });
    }
});