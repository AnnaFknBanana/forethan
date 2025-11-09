// scrapbook.js - simple two-page scrapbook (6 images total)
const Scrapbook = (function(){
  const images = [
    'sprites/boy_cat_idle.png',
    'sprites/girl_cat_idle.png',
    'sprites/heart.png',
    'sprites/boy_cat_walk.png',
    'sprites/girl_cat_angry.png',
    'sprites/heart.png'
  ];
  let pageIndex = 0;
  function render(){
    const container = document.getElementById('pageContents');
    container.innerHTML = '';
    const start = pageIndex*3;
    for (let i=0;i<3;i++){
      const src = images[start+i];
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'scrap-image';
      img.addEventListener('click', ()=> {
        img.style.transform = 'scale(1.08)';
        setTimeout(()=> img.style.transform = '', 180);
      });
      container.appendChild(img);
    }
  }
  function next(){
    if ((pageIndex+1)*3 >= images.length) return;
    pageIndex++;
    Sounds.pageflip.currentTime = 0;
    Sounds.pageflip.play();
    render();
  }
  function prev(){
    if (pageIndex === 0) return;
    pageIndex--;
    Sounds.pageflip.currentTime = 0;
    Sounds.pageflip.play();
    render();
  }
  function init(){
    document.getElementById('nextPage').addEventListener('click', next);
    document.getElementById('prevPage').addEventListener('click', prev);
    render();
  }
  return { init, next, prev };
})();