let gearUp = true;
let autopilotOn = false;

function toggleGear() {
  gearUp = !gearUp;
  document.querySelector('.switch button').innerText = gearUp ? "Up" : "Down";
  checkWarning();
}

function toggleAutopilot() {
  autopilotOn = !autopilotOn;
  document.querySelectorAll('.switch button')[1].innerText = autopilotOn ? "On" : "Off";
  checkWarning();
}

function checkWarning() {
  const warning = document.getElementById("warningLight");
  if (!gearUp && !autopilotOn) {
    warning.style.display = "block";
  } else {
    warning.style.display = "none";
  }
}
