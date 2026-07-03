let bike = document.getElementById("bike");
let leftBtn = document.getElementById("left");
let rightBtn = document.getElementById("right");
let scoreText = document.getElementById("score");

let position = 130;
let score = 0;

leftBtn.onclick = () => {
  if (position > 30) {
    position -= 50;
    bike.style.left = position + "px";
  }
};

rightBtn.onclick = () => {
  if (position < 230) {
    position += 50;
    bike.style.left = position + "px";
  }
};

setInterval(() => {
  score++;
  scoreText.innerHTML = "Score: " + score;
}, 1000);