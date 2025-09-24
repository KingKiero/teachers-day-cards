// Flying birds animation (realistic bird)
const birdSVG = `<svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <ellipse cx="16" cy="20" rx="10" ry="6" fill="#444"/>
    <ellipse cx="32" cy="20" rx="10" ry="6" fill="#444"/>
    <ellipse cx="24" cy="16" rx="12" ry="8" fill="#5c8fa7"/>
    <ellipse cx="24" cy="14" rx="7" ry="5" fill="#fff"/>
    <ellipse cx="28" cy="13" rx="1.2" ry="1.2" fill="#222"/>
    <polygon points="36,18 44,16 36,22" fill="#f9c784"/>
    <ellipse cx="13" cy="25" rx="2" ry="1" fill="#222"/>
    <ellipse cx="35" cy="25" rx="2" ry="1" fill="#222"/>
  </g>
</svg>`;

function createBird() {
  const bird = document.createElement('div');
  bird.classList.add('flying-bird');
  bird.innerHTML = birdSVG;
  const startY = 30 + Math.random() * (window.innerHeight * 0.4);
  bird.style.top = startY + 'px';
  bird.style.left = '-60px';
  bird.style.zIndex = 2;
  bird.style.position = 'fixed';
  bird.style.pointerEvents = 'none';
  bird.style.opacity = 0.92;
  bird.style.transform = `scale(${0.7 + Math.random() * 0.5}) rotate(${Math.random() > 0.5 ? 0 : 10}deg)`;
  document.body.appendChild(bird);
  // Animate
  const duration = 7000 + Math.random() * 4000;
  bird.animate([
    { left: '-60px', top: startY + 'px' },
    { left: window.innerWidth + 60 + 'px', top: (startY + (Math.random() * 40 - 20)) + 'px' }
  ], {
    duration: duration,
    easing: 'linear',
    fill: 'forwards'
  });
  setTimeout(() => bird.remove(), duration);
}

setInterval(createBird, 3500);
