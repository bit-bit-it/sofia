// Сайт работает и без этого скрипта: все кнопки — обычные ссылки.
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  var hasIO = 'IntersectionObserver' in window;

  // Плавающая кнопка и нижняя панель появляются после первого экрана.
  var floaters = document.querySelectorAll('.float-tg, .mobile-bar');
  var hero = document.querySelector('.hero');
  function setVisible(v) { for (var i = 0; i < floaters.length; i++) { floaters[i].classList.toggle('is-visible', v); } }
  if (hero && hasIO) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { setVisible(!entry.isIntersecting); });
    }).observe(hero);
  } else { setVisible(true); }

  // Плавное появление блоков при прокрутке.
  var items = document.querySelectorAll('.reveal');
  if (hasIO) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    for (var i = 0; i < items.length; i++) { io.observe(items[i]); }
  } else {
    for (var j = 0; j < items.length; j++) { items[j].classList.add('is-in'); }
  }

  // Текущий год в подвале.
  var year = document.querySelector('[data-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
