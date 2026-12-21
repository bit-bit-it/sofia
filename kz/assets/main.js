// Сайт работает и без этого скрипта: все кнопки — обычные ссылки на Telegram.
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');

  // Плавающая кнопка Telegram появляется после первого экрана.
  var floatBtn = document.querySelector('.float-tg');
  var hero = document.querySelector('.hero');
  if (floatBtn && hero && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        floatBtn.classList.toggle('is-visible', !entry.isIntersecting);
      });
    });
    io.observe(hero);
  } else if (floatBtn) {
    floatBtn.classList.add('is-visible');
  }

  // Текущий год в подвале.
  var year = document.querySelector('[data-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
