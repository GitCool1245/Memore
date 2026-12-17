const title = document.createElement('h1');
title.textContent = 'Memore!';

document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.height = '100vh';
document.body.style.margin = '0';
document.body.style.backgroundColor = '#1e1e2e';
document.body.style.fontFamily = 'sans-serif';

title.style.color = '#cdd6f4';
title.style.fontSize = '3rem';
title.style.transformOrigin = 'center top';

document.body.appendChild(title);

const maxAngle = 10;
const speed = 0.004;

function animateSway(time) {
  const angle = Math.sin(time * speed) * maxAngle;
  title.style.transform = `rotate(${angle}deg)`;
  requestAnimationFrame(animateSway);
}
