const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".calc-button");
let currentInput = "";
let lastOperator = null;
let waitingForNext = false;

function updateScreen(value) {
  screen.textContent = value || "0";
}

function calculate(expression) {
  try {
    // Ensure the expression uses only allowed characters
    if (!/^[0-9.+\-*/() ]+$/.test(expression)) {
      return "Error";
    }
    const result = eval(expression);
    return String(result);
  } catch (error) {
    return "Error";
  }
}

function handleButton(value) {
  if (value === "C") {
    currentInput = "";
    lastOperator = null;
    waitingForNext = false;
    updateScreen(currentInput);
    return;
  }

  if (value === "=") {
    if (currentInput === "") {
      return;
    }
    const result = calculate(currentInput);
    currentInput = result === "Error" ? "" : result;
    updateScreen(result);
    waitingForNext = true;
    return;
  }

  const operators = ["+", "-", "*", "/"];
  if (operators.includes(value)) {
    if (currentInput === "") {
      return;
    }
    if (operators.includes(currentInput.slice(-1))) {
      currentInput = currentInput.slice(0, -1) + value;
    } else {
      currentInput += value;
    }
    waitingForNext = false;
    updateScreen(currentInput);
    return;
  }

  if (waitingForNext) {
    currentInput = value === "." ? "0." : value;
    waitingForNext = false;
  } else {
    currentInput += value;
  }
  updateScreen(currentInput);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    if (value) {
      handleButton(value);
    }
  });
});
