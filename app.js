const input = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

function debounce(callback, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback.apply(this, args), delay);
  };
}

function handleSlider(e) {
  const value = e.target.value;
  const scale = value / 50;

  image.style.transform = `scale(${scale})`;
}

input.addEventListener("input", debounce(handleSlider, 100));

