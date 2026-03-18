const monthnameel = document.getElementById("month-name");
const daynameel = document.getElementById("day-name");
const daynumberel = document.getElementById("day-number");
const yearel = document.getElementById("year");
const date = new Date();
const month = date.getMonth();
monthnameel.innerText = date.toLocaleString("en", { month: "long" });
daynameel.innerText = date.toLocaleString("en", { weekday: "long" });
daynumberel.innerText = date.getDate();
yearel.innerText = date.getFullYear();

const container = document.getElementById("icon-container");

const icons = ["⭐", "🌸", "💫", "🦋", "✨", "🌙"];

for (let i = 0; i < 50; i++) {
  const icon = document.createElement("div");
  icon.classList.add("icon");

  // random icon
  icon.innerText = icons[Math.floor(Math.random() * icons.length)];

  // random position
  icon.style.top = Math.random() * 100 + "vh";
  icon.style.left = Math.random() * 100 + "vw";

  // random size
  icon.style.fontSize = Math.random() * 20 + 10 + "px";

  container.appendChild(icon);
}
