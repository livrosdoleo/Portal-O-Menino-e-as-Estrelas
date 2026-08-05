document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const stars = [];
  const starCount = 120;

  canvas.className = 'starfield';
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '0';
  hero.appendChild(canvas);

  const resize = () => {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    createStars();
  };

  const createStars = () => {
    stars.length = 0;
    for (let i = 0; i < starCount; i += 1) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.2 + 0.6,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.05 + 0.02,
      });
    }
  };

  const drawStars = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const updateStars = () => {
    stars.forEach((star) => {
      star.y -= star.speed;
      if (star.y < 0) star.y = canvas.height;
    });
  };

  const animateStars = () => {
    updateStars();
    drawStars();
    requestAnimationFrame(animateStars);
  };

    document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('active');
  });

  //resize();
  //animateStars();
  window.addEventListener('resize', resize);
});
