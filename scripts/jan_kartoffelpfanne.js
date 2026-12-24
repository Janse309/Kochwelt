const ingredients = [
  { id: "potato", base: 400 },
  { id: "feta", base: 100 },
  { id: "onien", base: 0.5, comma: true },
  { id: "red-paprika", base: 1 },
  { id: "creme-light", base: 1 },
  { id: "eggs", base: 2 },
  { id: "oil", base: 1 },
];

document.addEventListener('DOMContentLoaded', () => {
  calcuateByPressEnter();
})

function calculateAmount() {
  const input = document.getElementById("input-amount");
  const portionSize = Number(input.value);
  if (!isValidPortionSize(portionSize)) return showErrMsg(); // Validierung: 1 bis 20, ganze Zahlen
  clearErrMsg();
  ingredients.forEach((item) => {
    const element = document.getElementById(item.id);
    if (!element) return;
    element.textContent = item.base * portionSize;
  });
}

function calcuateByPressEnter() {
  const input = document.getElementById("input-amount");
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      calculateAmount();
    }
  });
}

function isValidPortionSize() {
  const input = document.getElementById("input-amount");
  const portionSize = Number(input.value);
  return Number.isInteger(portionSize) && portionSize >= 1 && portionSize <= 20;
}

function showErrMsg() {
  const input = document.getElementById("input-amount");
  input.setCustomValidity("Bitte gib eine Zahl von 1 bis 20 ein.");
  input.reportValidity();
  const hint = document.getElementById("input-hint");
  if (hint) hint.textContent = "Bitte gib eine Zahl von 1 bis 20 ein.";
}

function clearErrMsg() {
  const input = document.getElementById("input-amount");
  const hint = document.getElementById("input-hint");
  input.setCustomValidity("");
  if (hint) hint.textContent = "";
}