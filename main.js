let calculation = localStorage.getItem("calculation") || "";
showTheScore();
function updateCalculator(value) {
  if (value === "=") {
    calculation = String(eval(calculation));
  } else {
    calculation += value;
  }
  showTheScore();
  localStorage.setItem("calculation", calculation);
}

function clearCalculator() {
  calculation = "";
  showTheScore();
  localStorage.removeItem("calculation");
}

function showTheScore() {
  let display = calculation.replace(/\*/g, "×").replace(/\//g, "÷");
  document.querySelector(".js-score").innerHTML = display;
}
