/* Digitação do título da Hero (home /design). Cada caractere é revelado em
   sequência, com cursor piscando. O texto completo fica no aria-label do h1 e os
   caracteres são aria-hidden, então leitores de tela leem a frase inteira. */
(function () {
  var h = document.querySelector('.hero__display');
  if (!h) return;
  var root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if(sessionStorage.getItem('rl-design-hero-introduced-v5')==='1') return;

    if(sessionStorage.getItem('rl-area-navbar-v5-design')==='1')root.classList.add('nav-go');
  } catch(e){}
  root.classList.add('js-type');

  var label = h.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  h.setAttribute('aria-label', label);

  // reconstrói: palavras (nowrap) > caracteres; <br> preservado
  var chars = [];
  var nodes = Array.prototype.slice.call(h.childNodes);
  h.textContent = '';
  nodes.forEach(function (n) {
    if (n.nodeName === 'BR') { h.appendChild(document.createElement('br')); return; }
    n.textContent.split(/(\s+)/).forEach(function (part) {
      if (!part) return;
      if (/^\s+$/.test(part)) { h.appendChild(document.createTextNode(' ')); return; }
      var w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      part.split('').forEach(function (ch) {
        var c = document.createElement('span');
        c.className = 'c';
        c.textContent = ch;
        w.appendChild(c);
        chars.push(c);
      });
      h.appendChild(w);
    });
  });

  var caret = document.createElement('span');
  caret.className = 'hero__caret is-hidden';
  caret.setAttribute('aria-hidden', 'true');
  chars[0].parentNode.insertBefore(caret, chars[0]);
  h.classList.add('is-ready');

  var i = 0;
  var START = 2400;     // começa depois do logotype do menu (escrita termina em ~2,0s); cursor entra em 1,5s
  var CARET_LEAD = 900; // cursor entra em 1,5s (START - CARET_LEAD), piscando até a digitação começar
  var STEP = 85;        // ms por caractere
  var PAUSE_WORD = 260; // pausa extra entre palavras, como quem pensa

  function next() {
    if (i >= chars.length) { finish(); return; }
    var c = chars[i++];
    c.classList.add('on');
    caret.classList.remove('is-blinking');
    var word = c.parentNode;
    var last = !c.nextSibling;
    // cursor vai para depois do caractere; no fim da palavra, sai do span (sem quebrar a linha)
    if (last) word.parentNode.insertBefore(caret, word.nextSibling);
    else word.insertBefore(caret, c.nextSibling);
    if (i >= chars.length) { finish(); return; } // último caractere: segue sem esperar
    var delay = STEP + Math.random() * 60;
    if (last) delay += PAUSE_WORD;
    setTimeout(next, delay);
  }

  function finish() {
    var since = document.getElementById('since');
    if (!since) { var i0 = document.querySelector('.hero__intro'); if (i0) i0.classList.add('is-in'); root.classList.add('nav-go'); setTimeout(function(){root.classList.add('hero-done');document.dispatchEvent(new Event('hero:done'));},1000); }
    if (since) {
      (function () {
        since.classList.add('is-writing');
        var total = parseFloat(since.getAttribute('data-total')) || 2.5;
        // parágrafo e menu entram assim que o último traço termina (0s de espera)
        setTimeout(function () {
          var intro = document.querySelector('.hero__intro');
          if (intro) intro.classList.add('is-in'); // slideInUp
          root.classList.add('nav-go');
          setTimeout(function(){root.classList.add('hero-done');document.dispatchEvent(new Event('hero:done'));},1000); // tabs e botões do menu, junto com o parágrafo
        }, total * 1000);
        // remove a máscara da escrita (desenho final = vetor original), sem efeito visível
        setTimeout(function () { since.classList.add('is-done'); try{sessionStorage.setItem('rl-design-hero-introduced-v5','1')}catch(e){} }, (total + 0.3) * 1000);
      })();
    }
    caret.classList.add('is-blinking');
    setTimeout(function () { caret.classList.add('is-done'); }, 1000); // 1 piscada (aceso 0,5s + apagado 0,5s)
  }

  setTimeout(function () {
    caret.classList.remove('is-hidden');
    caret.classList.add('is-blinking');
  }, START - CARET_LEAD);
  setTimeout(next, START);
})();
