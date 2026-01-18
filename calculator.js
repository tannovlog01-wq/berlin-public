let display =
document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  diaplay.value = "";
}

function calculate() {
  try {
    diaplay.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}