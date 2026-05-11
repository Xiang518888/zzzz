function openLetter() {
  let letter = document.getElementById("letter");
  let flowerBtn = document.getElementById("flowerBtn");

  flowerBtn.style.display = "inline-block";
  letter.style.display = "block";

  // 💌 letter text
  let text = "I just want to say... you mean so much to me ❤️ Every moment with you feels special 😊";
  let i = 0;
  letter.innerHTML = "";

  let typing = setInterval(() => {
    letter.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(typing);
  }, 50);

  // ❤️ heart animation
  setInterval(createHeart, 300);
}

function openFlowers() {
  window.open("https://digibouquet.vercel.app/bouquet/921932c5-0918-4d30-a0f9-44a921fadfc6", "_blank");
}

// ❤️ floating hearts
function createHeart() {
  let heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}