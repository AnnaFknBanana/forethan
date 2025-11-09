// Cat Animation Logic for Meadow Scene
// Replaces previous meadow cat logic with the new precise sequence.

(function () {
  const boyCat = document.getElementById('boyCat');
  const girlCat = document.getElementById('girlCat');
  const heartContainer = document.getElementById('heartContainer');
  const iconMenu = document.getElementById('iconMenu');

  // sounds - ensure files exist at /sounds/
  const heartSound = new Audio('sounds/heart.wav');
  const laughSound = new Audio('sounds/click.wav'); // using click.wav for laugh/click sound

  // Safety: don't throw if elements aren't found
  if (!boyCat || !girlCat || !heartContainer || !iconMenu) {
    console.warn('catLogic: missing expected DOM elements (boyCat/girlCat/heartContainer/iconMenu).');
    return;
  }

  // Ensure icon menu starts hidden
  iconMenu.classList.add('hidden');
  iconMenu.classList.remove('show');

  // On window load kick off intro
  window.addEventListener('load', playIntroSequence);

  function playIntroSequence() {
    // Use walking gif while moving
    boyCat.src = 'sprites/boy_cat_walk.gif';
    // starting left is set in CSS (10%). We'll animate using percentage *based* movement.
    // Read computed left and convert to numeric percent relative to viewport width.
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);

    // Compute current left in pixels, target near the girlCat
    const girlRect = girlCat.getBoundingClientRect();
    const boyRect = boyCat.getBoundingClientRect();

    // target X: stop so that boy's right is about 10px left of girl's left
    let currentLeftPx = boyRect.left;
    const targetLeftPx = Math.max(12, girlRect.left - boyRect.width - 12);

    // animate with requestAnimationFrame for smoothness
    let animId = null;
    const speedPxPerFrame = 2.4; // approximate speed

    function step() {
      const dx = targetLeftPx - currentLeftPx;
      if (Math.abs(dx) <= 1.2) {
        // arrived
        cancelAnimationFrame(animId);
        boyCat.style.left = (targetLeftPx) + 'px';
        boyCat.src = 'sprites/boy_cat_idle.png';
        // small pause then jump together
        setTimeout(() => jumpTogether(), 500);
        return;
      }
      const stepPx = Math.sign(dx) * Math.min(Math.abs(dx), speedPxPerFrame);
      currentLeftPx += stepPx;
      boyCat.style.left = currentLeftPx + 'px';
      animId = requestAnimationFrame(step);
    }

    // Start the frame loop
    animId = requestAnimationFrame(step);
  }

  function jumpTogether() {
    // add jump class (animation defined in CSS)
    boyCat.classList.add('jump');
    girlCat.classList.add('jump');

    // play heart sound
    try { heartSound.currentTime = 0; heartSound.play(); } catch (e) { /* autoplay may be blocked until gesture */ }

    // spawn multiple hearts
    for (let i = 0; i < 6; i++) {
      setTimeout(spawnHeart, i * 120);
    }

    // After hearts finish, remove jump and show icons
    setTimeout(() => {
      boyCat.classList.remove('jump');
      girlCat.classList.remove('jump');
      showIcons();
    }, 2000);
  }

  function spawnHeart() {
    const heart = document.createElement('img');
    heart.src = 'sprites/heart.png';
    heart.className = 'floating-heart';

    // place heart above cats area - pick a random horizontal position between boy and girl
    const boyRect = boyCat.getBoundingClientRect();
    const girlRect = girlCat.getBoundingClientRect();

    const minX = Math.min(boyRect.left, girlRect.left);
    const maxX = Math.max(boyRect.left + boyRect.width, girlRect.left + girlRect.width);
    const randX = (minX + Math.random() * (maxX - minX));

    // Convert pixel left to percentage relative to heartContainer (absolute positioning)
    const containerRect = heartContainer.getBoundingClientRect();
    const leftPx = randX - containerRect.left + (Math.random() * 40 - 20);
    heart.style.left = Math.max(0, Math.min(containerRect.width - 24, leftPx)) + 'px';
    heart.style.bottom = '80px';

    heartContainer.appendChild(heart);

    // remove heart after animation duration
    setTimeout(() => {
      if (heart && heart.parentNode) heart.parentNode.removeChild(heart);
    }, 2000);
  }

  // Girl click angry + boy laugh sequence
  let angryTimer = null;
  girlCat.addEventListener('click', () => {
    // If already angry, ignore repeated clicks
    if (girlCat.dataset.state === 'angry') return;

    // switch sprites
    girlCat.dataset.prevSrc = girlCat.src;
    boyCat.dataset.prevSrc = boyCat.src;

    girlCat.src = 'sprites/girl_cat_angry.png';
    boyCat.src = 'sprites/boy_cat_laugh.png';

    // mark angry
    girlCat.dataset.state = 'angry';

    // play laugh/click sound
    try { laughSound.currentTime = 0; laughSound.play(); } catch (e) {}

    // clear any previous timer
    if (angryTimer) clearTimeout(angryTimer);

    // after 4 seconds revert to normal idle sprites
    angryTimer = setTimeout(() => {
      girlCat.src = 'sprites/girl_cat_normal.png';
      boyCat.src = 'sprites/boy_cat_idle.png';
      girlCat.dataset.state = 'normal';
      angryTimer = null;
    }, 4000);
  });

  function showIcons() {
    // reveal icon menu (remove hidden and fade in)
    iconMenu.classList.remove('hidden');
    // small delay then add show class to animate opacity
    setTimeout(() => iconMenu.classList.add('show'), 80);
  }
})();