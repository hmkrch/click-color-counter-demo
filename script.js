// Variabel

const myButtons = document.querySelectorAll(".color-btn");
const clearGame = document.getElementById("clearGame");

// console.log(myButtons);

// myButtons.forEach((button) => {
//   button.onclick = () => console.log(button.value);
// });

const timeClick = { red: 0, yellow: 0, blue: 0 };

for (const button of myButtons) {
  timeClick[button.value];
  button.style.fontSize = "20px";
  button.onclick = () => {
    button.textContent = timeClick[button.value] += 1;
    if (timeClick[button.value] <= 10) {
      button.textContent = timeClick[button.value];
    } else {
      button.textContent = "MAX";
    }
  };
}

const clearFunc = () => {
  myButtons.forEach((button) => {
    button.innerText = " ";
    timeClick[button.value] = 0;
  });
};

clearGame.onclick = () => clearFunc();
