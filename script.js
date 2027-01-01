// script.js: ganti screenshot di hero, dan satu FAQ terbuka pada satu waktu.
(function () {
    'use strict';
    var img = document.getElementById('layar');
    var tabs = document.querySelectorAll('.tabs button');
    tabs.forEach(function (b) {
        b.addEventListener('click', function () {
            img.src = b.dataset.src; img.alt = b.dataset.alt;
            tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        });
    });
    var items = document.querySelectorAll('.faq details');
    items.forEach(function (d) {
        d.addEventListener('toggle', function () {
            if (d.open) { items.forEach(function (x) { if (x !== d) { x.open = false; } }); }
        });
    });
})();
