const form = document.getElementById("interview-form");
const thanksMessage = document.getElementById("thanks-message");
const resetButton = document.getElementById("reset-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.setAttribute("hidden", "true");
  thanksMessage.removeAttribute("hidden");
});

resetButton.addEventListener("click", () => {
  form.reset();
  thanksMessage.setAttribute("hidden", "true");
  form.removeAttribute("hidden");
});
