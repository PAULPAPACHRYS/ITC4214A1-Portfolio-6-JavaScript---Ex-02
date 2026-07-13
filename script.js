const swatches = document.querySelectorAll(".swatch");
const greeting = document.querySelector(".greeting");
const history = document.querySelector(".history");

swatches.forEach(function (swatch) {
  swatch.addEventListener("click", function () {
    const colour = swatch.dataset.colour;

    greeting.style.color = colour;

    const item = document.createElement("li");
    item.textContent = colour;
    item.style.color = colour;
    history.appendChild(item);
  });
});
