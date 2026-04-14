const userDisplay = document.getElementById("user-display");
const form = document.getElementById("form");
const input = document.getElementById("input");
const timeCounter = document.getElementById("time-counter");
const deleteBtn = document.getElementById("delete-btn");

let userName = localStorage.getItem("name") || "Guest";
let time = sessionStorage.getItem("time") || 0;

userDisplay.innerText = `Welcome, ${userName}`;

setInterval(() => {
  time++;
  sessionStorage.setItem("time", time);
  timeCounter.innerText = `Time elapsed: ${time}s`;
}, 1000);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  userName = input.value;
  localStorage.setItem("name", userName);
  userDisplay.innerText = `Welcome, ${userName}`;
  form.reset();
});

deleteBtn.addEventListener("click", () => {
  localStorage.removeItem("name");
  userName = "Guest";
  userDisplay.innerText = `Welcome, ${userName}`;
});
