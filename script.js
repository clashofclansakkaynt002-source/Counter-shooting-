const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 120;

let score = 0;
const scoreEl = document.getElementById("score");

// Гравець
const player = { x: canvas.width/2, y: canvas.height/2, size: 20, speed: 5 };
const bullets = [];
const enemies = [];

// Рух гравця
const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// Стрільба
function shoot() { bullets.push({ x: player.x, y: player.y, dx:0, dy:-8 }); }
window.addEventListener("keydown", e => { if(e.key===" ") shoot(); });
canvas.addEventListener("touchstart", shoot);

// Створення ворогів
setInterval(()=>{ enemies.push({ x:Math.random()*canvas.width, y:-20, size:20, speed:2+Math.random()*2 }); },1000);

// Оновлення гри
function update() {
  // Рух гравця
  if(keys["ArrowUp"]||keys["w"]) player.y-=player.speed;
  if(keys["ArrowDown"]||keys["s"]) player.y+=player.speed;
  if(keys["ArrowLeft"]||keys["a"]) player.x-=player.speed;
  if(keys["ArrowRight"]||keys["d"]) player.x+=player.speed;
  player.x = Math.max(0, Math.min(canvas.width, player.x));
  player.y = Math.max(0, Math.min(canvas.height, player.y));

  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Гравець
  ctx.fillStyle="blue";
  ctx.beginPath();
  ctx.arc(player.x,player.y,player.size,0,Math.PI*2);
  ctx.fill();

  // Кулі
  ctx.fillStyle="yellow";
  bullets.forEach((b,i)=>{
    b.y+=b.dy;
    ctx.fillRect(b.x-2,b.y-10,4,10);
    if(b.y<0) bullets.splice(i,1);
  });

  // Вороги
  ctx.fillStyle="red";
  enemies.forEach((en,ei)=>{
    // Рух на гравця
    const angle=Math.atan2(player.y-en.y,player.x-en.x);
    en.x+=Math.cos(angle)*en.speed;
    en.y+=Math.sin(angle)*en.speed;

    ctx.beginPath();
    ctx.arc(en.x,en.y,en.size,0,Math.PI*2);
    ctx.fill();

    // Попадання
    bullets.forEach((b,bi)=>{
      if(Math.hypot(en.x-b.x,en.y-b.y)<en.size){
        enemies.splice(ei,1);
        bullets.splice(bi,1);
        score++;
        scoreEl.innerText=score;
      }
    });

    // Програш
    if(Math.hypot(player.x-en.x,player.y-en.y)<player.size+en.size){
      alert("💀 Ти програв! Рахунок: "+score);
      location.reload();
    }
  });

  requestAnimationFrame(update);
}

update();
