(function() {
  const ids = ['candle', 'travel', 'poker'];
  const btn = document.getElementById('switch-btn');

  btn.addEventListener('click', () => {
    const srcs = ids.map(id =>
      document.getElementById(id).getAttribute('src')
    );
    srcs.unshift(srcs.pop());
    ids.forEach((id, i) => {
      document.getElementById(id).setAttribute('src', srcs[i]);
    });
  });
})();

const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark-theme');
    });
    const topBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
      topBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
    });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
	
	function clearAndDrawCanvasFace(obj) {
  const ctx = obj.getContext('2d');
  const width = obj.width;
  const height = obj.height;
  ctx.clearRect(0, 0, width, height);
  const size = Math.min(width, height) - 2;
}

function drawCanvasBorder(obj) {
  const ctx = obj.getContext('2d');
  const width = obj.width;
  const height = obj.height;
  const size = Math.min(width, height);
  const endpos = parseFloat(obj.dataset.endpos);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.strokeStyle = obj.dataset.borderColor;
  ctx.arc(width / 2, height / 2, size / 2, 0, endpos, false);
  ctx.stroke();
}

function drawCanvasOnTimer(obj) {
  clearAndDrawCanvasFace(obj);
  drawCanvasBorder(obj);
  let endpos = parseFloat(obj.dataset.endpos);
  const mode = parseInt(obj.dataset.mode);
  const d_angle = Math.PI * 2.0 / 100.0;

  if (mode === 1) {
    endpos = Math.min(Math.PI * 2.0, endpos + d_angle);
    if (endpos >= Math.PI * 2.0) {
      obj.dataset.mode = 2;
    }
  } else if (mode === 2) {
    endpos = Math.max(0.0, endpos - d_angle);
    if (endpos <= 0.0) {
      clearInterval(parseInt(obj.dataset.drawTimer));
      obj.dataset.drawTimer = '0';
    }
  }

  obj.dataset.endpos = String(endpos);
}

function initAvatarAnimation() {
  const canvas = document.querySelector('.avatar-ring');
  const img = document.querySelector('.avatar');

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  canvas.dataset.endpos = '0';
  canvas.dataset.mode = '0';
  canvas.dataset.drawTimer = '0';

  canvas.dataset.borderColor = canvas.dataset.borderColor || 'rgba(120,190,150,1.0)';
  canvas.dataset.fillColor = canvas.dataset.fillColor || 'rgba(120,190,150,0.2)';

  img.addEventListener('mouseenter', () => {
    if (canvas.dataset.drawTimer !== '0') return;
    canvas.dataset.mode = '1';
    canvas.dataset.drawTimer = String(setInterval(drawCanvasOnTimer, 10, canvas));
  });

  img.addEventListener('mouseleave', () => {
    canvas.dataset.mode = '2';
  });
}

window.addEventListener('load', initAvatarAnimation);