const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Quote request submitted! This is a portfolio demo.");
});