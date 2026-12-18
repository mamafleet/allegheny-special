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
