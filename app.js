let timeEl = document.getElementById("time");
let dateEl = document.getElementById("date");
let amPmEl = document.getElementById("amPm");
let darkModeEl = document.getElementById("darkMode");

darkModeEl.addEventListener("click", () => {
  document.querySelector(".bg-container").classList.toggle("bg-container-lt");
  document.querySelector(".card").classList.toggle("card-lt");
  document.querySelector(".dark-mode").classList.toggle("dark-mode-lt");
  timeEl.classList.toggle("time-lt");
  dateEl.classList.toggle("date-lt");
  amPmEl.classList.toggle("am-pm-lt");
});

setInterval(function () {
  let time = new Date();
  let now = time.toLocaleTimeString();
  let date = time.toLocaleDateString("en-us", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  let [timePart, amPM] = now.split(" ");
  timeEl.textContent = timePart;
  amPmEl.textContent = amPM;
  dateEl.textContent = date;
}, 1000);
