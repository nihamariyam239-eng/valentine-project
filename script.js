let messageIndex = 0;

const messages = [
  "No 😢",
  "Are you sure? 😭",
  "Think again 💔",
  "Pleaseee 🥺",
  "You can’t say no forever 😈"
];

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

  yesButton.style.fontSize = `${currentSize * 1.3}px`;
}

function handleYesClick() {
  document.body.innerHTML = `
    <div style="
      display:flex;
      justify-content:center;
      align-items:center;
      height:100vh;
      font-size:40px;
      background:#ff5f9e;
      color:white;
    ">
      💖 Yay! Best Valentine Ever 💖
    </div>
  `;
}