// sound.js - central audio manager
const Sounds = (function(){
  // Note: In repo these files are provided under /sounds. We also set up Audio elements to control volumes.
  const click = new Audio('sounds/click.wav');
  const hover = new Audio('sounds/hover.wav');
  const chime = new Audio('sounds/chime.wav');
  const heart = new Audio('sounds/heart.wav');
  const pageflip = new Audio('sounds/pageflip.wav');
  const kiss = new Audio('sounds/kiss.wav');
  const bgMusic = new Audio('sounds/background.mp3');

  bgMusic.loop = true;
  bgMusic.volume = 0.4;
  // don't autoplay in constructor - allow pages to attempt play on user gesture.
  const autoPlayMusic = () => {
    bgMusic.play().catch(()=>{ /* user interaction required - will be attempted later */ });
  };

  return {
    click, hover, chime, heart, pageflip, kiss, bgMusic, autoPlayMusic
  };
})();

window.addEventListener('DOMContentLoaded', () => {
  // attempt to start background music on first user interaction
  function startMusicOnce(){
    Sounds.autoPlayMusic();
    window.removeEventListener('pointerdown', startMusicOnce);
  }
  window.addEventListener('pointerdown', startMusicOnce);
});