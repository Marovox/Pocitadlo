const STORAGE_KEY = "pocitadlo-hodnota";

const valueEl = document.getElementById("value");

let count = parseInt(localStorage.getItem(STORAGE_KEY), 10);
if (isNaN(count)) {
  count = 0;
}

function render() {
  valueEl.textContent = count;
}

function save() {
  localStorage.setItem(STORAGE_KEY, count);
}

document.getElementById("increment").addEventListener("click", () => {
  count++;
  render();
  save();
});

document.getElementById("increment10").addEventListener("click", () => {
  count += 10;
  render();
  save();
});

document.getElementById("decrement").addEventListener("click", () => {
  count--;
  render();
  save();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  render();
  save();
});

render();
