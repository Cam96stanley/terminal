const inputEl = document.getElementById("input");
const outputEl = document.getElementById("output");

let currentInput = "";

document.addEventListener("keydown", (e) => {
  if (e.key.length === 1) {
    currentInput += e.key;
  }

  if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  }

  if (e.key === "Enter") {
    outputEl.innerHTML += `
    <p>cstanley@CStanley-MacBook-Pro ~ % ${currentInput}</p>
    `;
    currentInput = "";
  }

  inputEl.textContent = currentInput;
});
