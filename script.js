/* ===== Simba's Café – JavaScript puro ===== */
(function () {
  'use strict';

  // Troque pelo número real (formato: 55 + DDD + número) para os pedidos via WhatsApp
  var WHATSAPP = '5514997600897';
  var U = 'https://images.unsplash.com/';
  var Q = '?auto=format&fit=crop&w=700&q=75';

  /* ---------- Dados ilustrativos ---------- */
  var featured = [
    { n: 'Cappuccino', d: 'Espresso, leite vaporizado e uma camada macia de espuma.', p: 14, i: 'photo-1534778101976-62847782c213' },
    { n: 'Café Latte', d: 'Cremoso e suave, com arte de leite feita à mão.', p: 15, i: 'photo-1572442388796-11668a67e53d' },
    { n: 'Mocha', d: 'Espresso com chocolate belga e chantilly.', p: 17, i: 'photo-1578314675249-a6910f80cc4e' },
    { n: 'Cold Brew', d: 'Extraído a frio por 18 horas, servido com gelo.', p: 16, i: 'photo-1461023058943-07fcbe16d735' },
    { n: 'Croissant', d: 'Folhado, amanteigado e assado toda manhã.', p: 12, i: 'photo-1555507036-ab1f4038808a' },
    { n: 'Cheesecake', d: 'Cremoso, com calda de frutas vermelhas.', p: 19, i: 'photo-1533134242443-d4fd215305ad' }
  ];
  var best = [
    { n: 'Croissant de manteiga', d: 'O queridinho da casa.', p: 12, i: 'photo-1555507036-ab1f4038808a' },
    { n: 'Bolo de chocolate', d: 'Fatia generosa, massa úmida.', p: 18, i: 'photo-1578985545062-69928b1d9587' },
    { n: 'Cappuccino', d: 'Nosso clássico, sempre no ponto.', p: 14, i: 'photo-1534778101976-62847782c213' }
  ];
  var reviews = [
    { n: 'Mariana Souza', t: 'Café maravilhoso e ambiente muito aconchegante. Virou meu lugar favorito para trabalhar.', a: 47 },
    { n: 'Rafael Lima', t: 'O croissant é o melhor que já comi. Atendimento atencioso e sem pressa.', a: 12 },
    { n: 'Camila Rocha', t: 'Cheesecake perfeito e o cold brew é sensacional. Voltarei sempre!', a: 32 }
  ];

  var money = function (v) { return 'R$ ' + v.toFixed(2).replace('.', ','); };

  /* ---------- Cards de produtos ---------- */
  function render(id, list) {
    var el = document.getElementById(id);
    el.innerHTML = list.map(function (x, k) {
      return '<article class="card"><div class="imgwrap"><img loading="lazy" width="700" height="525" src="' + U + x.i + Q +
        '" alt="' + x.n + '"></div><div class="card-body"><div class="card-top"><h3>' + x.n +
        '</h3><span class="price">' + money(x.p) + '</span></div><p>' + x.d +
        '</p><button class="btn btn-outline" data-item="' + x.n + '" data-price="' + money(x.p) + '">Pedir</button></div></article>';
    }).join('');
  }
  render('featured', featured);
  render('best', best);

  // Imagem quebrada: mantém o card elegante com a cor de fundo
  document.addEventListener('error', function (e) {
    if (e.target.tagName === 'IMG') { e.target.style.visibility = 'hidden'; }
  }, true);

  /* ---------- Menu mobile ---------- */
  var btn = document.getElementById('menuBtn'), menu = document.getElementById('menu');
  function closeMenu() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  /* ---------- Link ativo conforme a rolagem ---------- */
  var links = menu.querySelectorAll('a:not(.btn)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'cardapio', 'sobre', 'localizacao', 'contato'].forEach(function (id) {
      var s = document.getElementById(id); if (s) io.observe(s);
    });
  }

  /* ---------- "Conheça nossa história" ---------- */
  var story = document.getElementById('story'), sb = document.getElementById('storyBtn');
  sb.addEventListener('click', function (e) {
    e.preventDefault();
    story.hidden = !story.hidden;
    sb.textContent = story.hidden ? 'Conheça nossa história' : 'Ocultar história';
  });

  /* ---------- Depoimentos ---------- */
  var cur = 0, quote = document.getElementById('quote'), timer;
  function show(i) {
    cur = (i + reviews.length) % reviews.length;
    var r = reviews[cur];
    quote.style.animation = 'none'; quote.offsetHeight; quote.style.animation = '';
    quote.innerHTML = '<img width="84" height="84" alt="Foto de ' + r.n + '" src="https://i.pravatar.cc/120?img=' + r.a +
      '"><div><div class="stars" aria-label="5 estrelas">★★★★★</div><blockquote>“' + r.t + '”</blockquote><figcaption>' + r.n + '</figcaption></div>';
  }
  function auto() { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 6000); }
  document.getElementById('prev').addEventListener('click', function () { show(cur - 1); auto(); });
  document.getElementById('next').addEventListener('click', function () { show(cur + 1); auto(); });
  show(0); auto();

  /* ---------- Modal de pedido ---------- */
  var modal = document.getElementById('modal');
  function openOrder(item, price) {
    var msg = item ? 'Olá! Quero pedir: ' + item + ' (' + price + ').' : 'Olá! Gostaria de fazer um pedido.';
    document.getElementById('mTitle').textContent = item || 'Faça seu pedido';
    document.getElementById('mText').textContent = item ? 'Valor: ' + price + '. Finalize pelo WhatsApp em poucos toques.' : 'Escolha seus itens e finalize pelo WhatsApp.';
    document.getElementById('mWhats').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-item]');
    if (b) { openOrder(b.dataset.item, b.dataset.price); return; }
    var o = e.target.closest('[data-order]');
    if (o) { e.preventDefault(); closeMenu(); openOrder(); }
  });
  document.getElementById('mClose').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

  /* ---------- Newsletter ---------- */
  document.getElementById('news').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = document.getElementById('email'), m = document.getElementById('newsMsg');
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value);
    m.textContent = ok ? 'Pronto! Você vai receber nossas novidades.' : 'Digite um e-mail válido, como nome@email.com.';
    if (ok) f.value = '';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
