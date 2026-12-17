<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Swaying Title</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background-color: #1e1e2e;
      font-family: sans-serif;
    }

    #sway-title {
      color: #cdd6f4;
      font-size: 3rem;
      transform-origin: center top;
    }
  </style>
</head>
<body>

  <h1 id="sway-title">Welcome to My Site!</h1>

  <script>
    const title = document.getElementById('sway-title');
    const maxAngle = 10;
    const speed = 0.003;

    function animateSway(time) {
      const angle = Math.sin(time * speed) * maxAngle;
      title.style.transform = `rotate(${angle}deg)`;
      requestAnimationFrame(animateSway);
    }

    requestAnimationFrame(animateSway);
  </script>

</body>
</html>
