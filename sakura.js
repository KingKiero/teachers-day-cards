// Sakura petal SVG path for drawing sakura leaves
const sakuraPetalSVG = `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 2 Q18 10 28 10 Q20 15 25 28 Q15 22 5 28 Q10 15 2 10 Q12 10 15 2 Z" fill="#f9b9c3" stroke="#e17b93" stroke-width="1"/></svg>`;

function createSakuraPetal() {
  const petal = document.createElement('div');
  petal.classList.add('sakura-petal');
  petal.innerHTML = sakuraPetalSVG;
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (5 + Math.random() * 5) + 's';
  petal.style.opacity = 0.7 + Math.random() * 0.3;
  petal.style.transform = `scale(${0.7 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 10000);
}

setInterval(createSakuraPetal, 300);
