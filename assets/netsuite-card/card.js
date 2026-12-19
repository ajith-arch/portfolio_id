/* NetSuite training card: live on hover (desktop) or while in view (touch).
   Cross-fades five frames from the publishing workflow the training supports. */
(function () {
  'use strict';
  var card = document.querySelector('[data-nsc]');
  if (!card) return;
  var imgs = Array.prototype.slice.call(card.querySelectorAll('.nsc-stage img'));
  var label = card.querySelector('.nsc-step span'), count = card.querySelector('.nsc-step b');
  if (!label || !count || imgs.length < 2) {
    card.addEventListener('mouseenter', function () { card.classList.add('is-live'); });
    card.addEventListener('mouseleave', function () { card.classList.remove('is-live'); });
    card.addEventListener('focus', function () { card.classList.add('is-live'); });
    card.addEventListener('blur', function () { card.classList.remove('is-live'); });
    return;
  }
  var names = [
    'Open the item record',
    'Check classification before publishing',
    'Complete the product details',
    'Review the publishing fields',
    'Finish the publishing steps'
  ];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0, timer = 0, loaded = false;

  function load() {
    if (loaded) return; loaded = true;
    imgs.forEach(function (im) { if (!im.getAttribute('src')) im.src = im.dataset.src; });
  }
  function show(n) {
    imgs.forEach(function (im, j) { im.classList.toggle('is-on', j === n); });
    count.textContent = (n + 1) + '/5';
    label.classList.add('is-swap');
    setTimeout(function () { label.textContent = names[n]; label.classList.remove('is-swap'); }, 180);
  }
  function start() {
    if (card.classList.contains('is-live')) return;
    load(); card.classList.add('is-live');
    if (reduce) return;
    timer = setInterval(function () { i = (i + 1) % imgs.length; show(i); }, 1700);
  }
  function stop() {
    card.classList.remove('is-live');
    clearInterval(timer); timer = 0;
  }

  var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hover) {
    card.addEventListener('mouseenter', start);
    card.addEventListener('mouseleave', stop);
    card.addEventListener('focus', start);
    card.addEventListener('blur', stop);
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { setTimeout(load, 800); o.disconnect(); } }, { rootMargin: '200px 0px' }).observe(card);
  } else {
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { threshold: .5 }).observe(card);
  }
})();
