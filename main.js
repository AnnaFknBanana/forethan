// main.js - main interactions for index and general behaviors

document.addEventListener('DOMContentLoaded', () => {
  // Attach bgMusic element if present
  const bgEls = document.querySelectorAll('#bgMusic');
  bgEls.forEach(el => {
    // sync with Sounds.bgMusic
    el.src = 'sounds/background.mp3';
    el.loop = true;
    el.volume = 0.4;
    // try to play on user gesture
    document.body.addEventListener('pointerdown', () => {
      el.play().catch(()=>{});
    }, { once:true });
  });

  // index play button logic
  const playBtn = document.getElementById('playBtn');
  if (playBtn) {
    playBtn.addEventListener('mouseenter', () => {
      Sounds.hover.currentTime = 0;
      Sounds.hover.play();
      playBtn.style.transform = 'scale(1.06)';
    });
    playBtn.addEventListener('mouseleave', () => {
      playBtn.style.transform = '';
    });
    playBtn.addEventListener('click', () => {
      Sounds.click.currentTime = 0;
      Sounds.click.play();
      fadeTo('meadow.html', 700);
    });
  }

  // generic icon buttons (meadow icons)
  document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      Sounds.hover.currentTime = 0;
      Sounds.hover.play();
      btn.style.transform = 'scale(1.08)';
    });
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      Sounds.click.currentTime = 0;
      Sounds.click.play();
      const url = btn.dataset.target;
      if (url) slideLeftTo(url, 700);
    });
  });
});