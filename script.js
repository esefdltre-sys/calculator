const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let current = "0";
let previous = "";
let operator = null;
let resetNext = false;

// update display
function updateDisplay() {
  currentDisplay.textContent = current;
  previousDisplay.textContent = previous;
}

// add number
function appendNumber(num) {
  if (resetNext) {
    current = num;
    resetNext = false;
    updateDisplay();
    return;
  }

  if (current === "0") {
    current = num;
  } else {
    current += num;
  }

  updateDisplay();
}

// decimal
function appendDecimal() {
  if (resetNext) {
    current = "0.";
    resetNext = false;
    updateDisplay();
    return;
  }

  if (!current.includes(".")) {
    current += ".";
  }

  updateDisplay();
}

// clear
function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  resetNext = false;
  updateDisplay();
}

// toggle plus minus
function togglePlusMinus() {
  if (current === "0") return;

  if (current.startsWith("-")) {
    current = current.slice(1);
  } else {
    current = "-" + current;
  }

  updateDisplay();
}

// percent
function percent() {
  current = (parseFloat(current) / 100).toString();
  updateDisplay();
}

// prank logic (makes answer slightly wrong sometimes)
function prankResult(result) {
  let chance = Math.random();

  // 30% chance to mess up slightly
  if (chance < 0.3) {
    let offsetChance = Math.random();

    // small offset: +1, -1, +2, -2
    let offset = 0;

    if (offsetChance < 0.25) offset = 1;
    else if (offsetChance < 0.5) offset = -1;
    else if (offsetChance < 0.75) offset = 2;
    else offset = -2;

    // if result is decimal, offset smaller
    if (result.toString().includes(".")) {
      offset = offset / 10;
    }

    return result + offset;
  }

  return result;
}

// calculate
function calculate() {
  if (!operator || previous === "") return;

  let prevNum = parseFloat(previous);
  let currNum = parseFloat(current);
  let result = 0;

  switch (operator) {
    case "+":
      result = prevNum + currNum;
      break;
    case "-":
      result = prevNum - currNum;
      break;
    case "*":
      result = prevNum * currNum;
      break;
    case "/":
      result = prevNum / currNum;
      break;
  }

  // prank applied here
  result = prankResult(result);

  current = result.toString();
  previous = "";
  operator = null;
  resetNext = true;
  updateDisplay();
}

// operator click
function setOperator(op) {
  if (operator && previous !== "" && !resetNext) {
    calculate();
  }

  operator = op;
  previous = current + " " + getOperatorSymbol(op);
  resetNext = true;
}

// show symbol
function getOperatorSymbol(op) {
  if (op === "+") return "+";
  if (op === "-") return "−";
  if (op === "*") return "×";
  if (op === "/") return "÷";
  return op;
}

// event listener for buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "number") appendNumber(value);
    if (action === "decimal") appendDecimal();
    if (action === "clear") clearAll();
    if (action === "plusminus") togglePlusMinus();
    if (action === "percent") percent();

    if (action === "operator") {
      // store actual operator symbol for math
      operator = value;
      previous = current + " " + getOperatorSymbol(value);
      resetNext = true;
      updateDisplay();
    }

    if (action === "equals") calculate();
  });
});

updateDisplay();
