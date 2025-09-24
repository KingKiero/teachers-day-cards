// Interactive fox logic
const foxSVG = `<svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="50" rx="18" ry="7" fill="#e0a96d"/><ellipse cx="30" cy="30" rx="20" ry="18" fill="#f9c784"/><ellipse cx="20" cy="28" rx="5" ry="7" fill="#fff"/><ellipse cx="40" cy="28" rx="5" ry="7" fill="#fff"/><ellipse cx="20" cy="28" rx="2" ry="3" fill="#333"/><ellipse cx="40" cy="28" rx="2" ry="3" fill="#333"/><ellipse cx="30" cy="40" rx="7" ry="4" fill="#fff"/><ellipse cx="30" cy="40" rx="3" ry="2" fill="#e17b93"/><polygon points="10,20 20,10 22,22" fill="#f9c784"/><polygon points="50,20 40,10 38,22" fill="#f9c784"/><ellipse cx="12" cy="22" rx="2" ry="4" fill="#fff"/><ellipse cx="48" cy="22" rx="2" ry="4" fill="#fff"/></svg>`;

function randomFoxPosition() {
  const fox = document.getElementById('fox');
  if (!fox) return;
  const margin = 20;
  const maxX = window.innerWidth - 60 - margin;
  const maxY = window.innerHeight - 60 - margin;
  const x = Math.random() * maxX + margin;
  const y = Math.random() * maxY + margin;
  fox.style.left = x + 'px';
  fox.style.top = y + 'px';
}

// Show a speech bubble above the fox
function showFoxSpeech(msg) {
  let fox = document.getElementById('fox');
  let speech = document.getElementById('fox-speech');
  if (!fox) return;
  if (!speech) {
    speech = document.createElement('div');
    speech.id = 'fox-speech';
    speech.style.position = 'fixed';
    speech.style.zIndex = 1003;
    speech.style.background = 'rgba(255,255,255,0.97)';
    speech.style.border = '2px solid #e17b93';
    speech.style.borderRadius = '16px';
    speech.style.padding = '8px 18px';
    speech.style.fontFamily = 'Century Gothic, sans-serif';
    speech.style.fontSize = '15px';
    speech.style.color = '#e17b93';
    speech.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
    speech.style.pointerEvents = 'none';
    speech.style.transition = 'opacity 0.2s';
    document.body.appendChild(speech);
  }
  speech.textContent = msg;
  // Position above fox
  const foxRect = fox.getBoundingClientRect();
  speech.style.left = (foxRect.left + foxRect.width/2 - 70) + 'px';
  speech.style.top = (foxRect.top - 38) + 'px';
  speech.style.opacity = 1;
  speech.style.display = 'block';
  setTimeout(() => {
    speech.style.opacity = 0;
    setTimeout(() => { speech.style.display = 'none'; }, 200);
  }, 1600);
}

function setupFox() {
  let fox = document.getElementById('fox');
  if (!fox) {
    fox = document.createElement('div');
    fox.id = 'fox';
    fox.innerHTML = foxSVG;
    fox.style.position = 'fixed';
    fox.style.width = '60px';
    fox.style.height = '60px';
    fox.style.zIndex = 1001;
    fox.style.cursor = 'pointer';
    fox.style.transition = 'left 0.5s cubic-bezier(.68,-0.55,.27,1.55), top 0.5s cubic-bezier(.68,-0.55,.27,1.55)';
    document.body.appendChild(fox);
    randomFoxPosition();
  }
  let clickCount = 0;
  let holdTimeout = null;
  fox.onmousedown = function(e) {
    holdTimeout = setTimeout(() => {
      showFoxSpeech('Stop Clicking me!');
      clickCount = 0;
    }, 900);
  };
  fox.onmouseup = function(e) {
    clearTimeout(holdTimeout);
  };
  fox.onclick = function(e) {
    clickCount++;
    randomFoxPosition();
    if (clickCount === 3) {
      showFoxSpeech('Hey! That tickles!');
    } else if (clickCount === 6) {
      showFoxSpeech('Why do you keep clicking me?');
    } else if (clickCount === 10) {
      showFoxSpeech('Okay, I give up!');
      clickCount = 0;
    }
  };
}

document.addEventListener('DOMContentLoaded', setupFox);
window.addEventListener('resize', randomFoxPosition);
