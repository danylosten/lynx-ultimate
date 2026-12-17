const video = document.querySelector('.motion__video');
const toggle = document.querySelector('.motion__toggle');
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

video.addEventListener('loadeddata', () => {
  toggle.hidden = preference.matches;
  toggle.textContent = video.paused ? 'Play background video' : 'Pause background video';
});

video.addEventListener('play', () => { toggle.textContent = 'Pause background video'; });
video.addEventListener('pause', () => { toggle.textContent = 'Play background video'; });

toggle.addEventListener('click', async () => {
  if (!video.paused) {
    video.pause();
    return;
  }
  try {
    await video.play();
  } catch {
    toggle.hidden = true;
  }
});

preference.addEventListener('change', () => {
  if (preference.matches) {
    video.pause();
    toggle.hidden = true;
    return;
  }
  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    toggle.hidden = false;
  } else {
    video.load();
  }
});
