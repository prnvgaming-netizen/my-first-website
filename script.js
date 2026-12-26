// Switch between the light and dark theme when the button is clicked
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
