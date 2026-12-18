function scrollToLetter() {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
}

function showMessage() {
  document.getElementById("surprise").classList.toggle("show");
}

const hearts = document.getElementById("hearts");

function makeHeart() {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > 0.5 ? "♡" : "✿";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 18 + "px";
  heart.style.animationDuration = 7 + Math.random() * 7 + "s";
  hearts.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

setInterval(makeHeart, 700);
