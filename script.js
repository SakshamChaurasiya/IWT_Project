let timerInterval;
let totalSeconds;

document.getElementById("startBtn").addEventListener("click", function () {
  let hours = parseInt(document.getElementById("hours").value) || 0;
  let minutes = parseInt(document.getElementById("minutes").value) || 0;
  let seconds = parseInt(document.getElementById("seconds").value) || 0;

  totalSeconds = hours * 3600 + minutes * 60 + seconds;

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      document.getElementById("time").innerHTML = "00:00:00";
      alert("⏳ Time's Up!");
      return;
    }

    totalSeconds--;

    let h = Math.floor(totalSeconds / 3600);
    let m = Math.floor((totalSeconds % 3600) / 60);
    let s = totalSeconds % 60;

    document.getElementById("time").innerHTML =
      `${String(h).padStart(2, '0')}:` +
      `${String(m).padStart(2, '0')}:` +
      `${String(s).padStart(2, '0')}`;
  }, 1000);
});


//  RESET BUTTON FUNCTIONALITY  
document.getElementById("resetBtn").addEventListener("click", function () {
  clearInterval(timerInterval);

  // Reset time display
  document.getElementById("time").innerHTML = "00:00:00";

  // Clear input fields
  document.getElementById("hours").value = "";
  document.getElementById("minutes").value = "";
  document.getElementById("seconds").value = "";
});
