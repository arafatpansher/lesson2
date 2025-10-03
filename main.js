const valueEl = document.getElementById("value");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
let count = 0;

incrementBtn.addEventListener("click", () => {
  count++;
  valueEl.textContent = count;
  valueEl.style.color = "green";
});

decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    valueEl.textContent = count;
    valueEl.style.color = "red";
  }
});

const tracker = document.getElementById("tracker");
const coords = document.getElementById("coords");

tracker.addEventListener("mousemove", (e) => {
  const rect = tracker.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  coords.textContent = `X: ${x}, Y: ${y}`;
});

tracker.addEventListener("mouseleave", () => {
  coords.textContent = "Курсор вне блока";
});

const input = document.getElementById("colorInput");

input.addEventListener("input", () => {
  const color = input.value.trim();

  const isValid = CSS.supports("color", color);

  if (isValid) {
    document.body.style.backgroundColor = color;
  } else {
    document.body.style.backgroundColor = "white";
  }
});
