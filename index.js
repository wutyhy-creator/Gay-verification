const circle = document.getElementById('circle');
let isHovering = false;
const coords = document.getElementById("coords");
const movecircle = document.getElementById("button-movecircle");
const resetcircle = document.getElementById("button-resetcircle");
let tx =0;
let ty =0;
let animId= null;
circle.addEventListener("mouseenter", () => {
  isHovering = true;
  coords.textContent ="currently hovering"
});

function moveanim(dx, dy) {
  if (animId !== null) {
    cancelAnimationFrame(animId);
  }
  const startTx = tx;
  const startTy = ty;
  const targetTx = tx+dx;
  const targetTy = tx+dy;
  const diration = 150;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime)/duration, 1);
    tx = startTx + (targetTx - startTx) * progress;
    ty = startTy + (targetTy - startTy) * progress;
    circle.style.transform = `translate(${tx}px, ${ty}px)`;
    if (progress < 1) {
      animId = requestAnimationFrame(step);
    } else {
      animId=null;
    }
  }
  animId = requestAnimationFrame(step);
};

circle.addEventListener("mousemove", (event) => {
  const mouseX = event.clientX;
  const mouseY = event.clientY;
  const rect = circle.getBoundingClientRect();
  const centerX = rect.left + rect.width/2;
  const centerY = rect.top + rect.height/2;
  const panjang = Math.abs(centerX-mouseX)
  const lebar = Math.abs(centerY-mouseY)
  const miring = Math.sqrt((panjang**2)+(lebar**2))
  const scale = miring === 0 ? 0.05: ((miring+5)/miring)-1
  if (centerX < mouseX) {
    tx-= panjang*scale;
    ty+= centerY < mouseY ? -(lebar*scale):(lebar*scale);
  } else {
    tx+= panjang*scale;
    ty+= centerY < mouseY ? -(lebar*scale):(lebar*scale);
  }
  circle.style.transform = `translate(${tx}px, ${ty}px)`;
  coords.textContent = (`Hovering at: ${mouseX}, ${mouseY}`);
});

circle.addEventListener("mouseleave", () => {
  isHovering = false;
});

resetcircle.addEventListener("click", (event) => {
  tx=0;
  ty=0;
  circle.style.transform = `translate(${tx}px, ${ty}px)`;
});
function movehorizontal() {
  if (animId !== null) {
    cancelAnimationFrame(animId);
  }
  const startTx = tx;
  const targetTx = tx+400;
  const duration = 200;
  const startTime = performance.now();
  
  function step(now) {
    const progress = Math.min((now - startTime)/duration, 1);
    tx = startTx + (targetTx - startTx) * progress;
    circle.style.transform = `translate(${tx}px, ${ty}px)`;
    if (progress < 1) {
      animId = requestAnimationFrame(step);
    } else {
      animId=null;
    }
  }
  animId = requestAnimationFrame(step);
};


movecircle.addEventListener("click", movehorizontal);