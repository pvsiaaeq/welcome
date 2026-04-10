
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Audio Player</title>

  <style>
    body {
      background: #2b0a3d;
      color: white;
      font-family: Arial, sans-serif;
      text-align: center;
      margin-top: 100px;
    }

    .username {
      font-size: 50px; /* tutaj zmieniasz wielkość nicku */
      font-weight: bold;
      margin-bottom: 20px;
    }

    button {
      font-size: 30px;
      padding: 10px 20px;
      border-radius: 10px;
      border: none;
      cursor: pointer;
    }

    audio {
      display: none; /* ukrywa domyślny player */
    }
  </style>
</head>
<body>

  <div class="username">pvsiaaeq</div>

  <button id="playBtn">▶</button>

  <audio id="audio">
    <source src="twoja-muzyka.mp3" type="audio/mpeg">
  </audio>

  <script>
    const audio = document.getElementById("audio");
    const btn = document.getElementById("playBtn");

    let isPlaying = false;

    btn.addEventListener("click", function () {
      if (!isPlaying) {
        audio.play();
        btn.textContent = "⏸";
        isPlaying = true;
      } else {
        audio.pause();
        btn.textContent = "▶";
        isPlaying = false;
      }
    });


  </script>
<script>
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();

    star.y += star.speed;

    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawStars);
}

drawStars();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
</script>
</body>
</html>