// Populate the document-control date using the visitor's local date.
(function () {
  var el = document.getElementById('doc-date');
  if (!el) return;

  var months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  var d = new Date();
  var formatted = String(d.getDate()).padStart(2, '0') + ' ' +
    months[d.getMonth()] + ' ' + d.getFullYear();

  el.textContent = 'DATE: ' + formatted;
})();

// Reveal the title block with a typewriter effect.
(function () {
  var lines = Array.prototype.slice.call(document.querySelectorAll('[data-type]'));
  if (!lines.length) return;

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var originals = lines.map(function (el) { return el.textContent; });

  lines.forEach(function (el) { el.textContent = ''; });

  var CHAR_DELAY = 22;
  var LINE_PAUSE = 160;

  function typeLine(index) {
    if (index >= lines.length) return;

    var el = lines[index];
    var cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    if (prefersReducedMotion) cursor.classList.add('typing-cursor--static');
    el.appendChild(cursor);

    var text = originals[index];
    var charIndex = 0;

    function typeChar() {
      if (charIndex < text.length) {
        cursor.insertAdjacentText('beforebegin', text.charAt(charIndex));
        charIndex++;
        window.setTimeout(typeChar, CHAR_DELAY);
      } else {
        cursor.classList.add('typing-cursor--done');
        window.setTimeout(function () { typeLine(index + 1); }, LINE_PAUSE);
      }
    }
    typeChar();
  }

  typeLine(0);
})();
