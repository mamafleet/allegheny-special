// Sound toggle for the background video.
// Browsers require autoplay videos to start muted — this button
// is the visitor's easy way to turn the sound on/off.
(function () {
  var video = document.getElementById('bg-video');
  var btn = document.getElementById('sound-toggle');
  var icon = btn.querySelector('.sound-icon');
  var label = btn.querySelector('.sound-label');

  function render() {
    if (video.muted) {
      icon.textContent = '🔇';
      label.textContent = 'Sound Off';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Turn sound on');
    } else {
      icon.textContent = '🔊';
      label.textContent = 'Sound On';
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Turn sound off');
    }
  }

  btn.addEventListener('click', function () {
    video.muted = !video.muted;
    if (!video.muted) {
      video.play().catch(function () { /* playback continues muted if blocked */ });
    }
    render();
  });

  render();
})();

// Scroll arrow: scrolls one screen down; on the last page it flips
// to an up arrow and takes you back to the top.
(function () {
  var arrow = document.getElementById('scroll-arrow');
  if (!arrow) return;

  function atEnd() {
    return window.innerHeight + window.scrollY >= document.body.scrollHeight - window.innerHeight * 0.5;
  }
  function render() {
    var end = atEnd();
    arrow.classList.toggle('at-end', end);
    arrow.setAttribute('aria-label', end ? 'Back to top' : 'Scroll down');
  }
  arrow.addEventListener('click', function () {
    if (atEnd()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  });
  window.addEventListener('scroll', render, { passive: true });
  render();
})();
