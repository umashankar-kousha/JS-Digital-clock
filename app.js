let timeEl = document.getElementById("time");
let dateEl = document.getElementById("date");
let amPmEl = document.getElementById("amPm");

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
