const startBtn = document.querySelector(".start")
const stopBtn = document.querySelector(".stop")
const progressFill = document.querySelector(".progress-fill")
const progressText = document.querySelector(".progress-text")
const activityBox = document.querySelector(".activity-box")
const idleText = document.querySelector(".idle")

let progress = 0
let interval = null

function updateStatusText(value){
  idleText.textContent = value
}

function updateActivityText(value){
  activityBox.textContent = value
}

function updateProgress(value){
  progressFill.style.width = value + "%"
  progressText.textContent = value + "%"
}

startBtn.addEventListener("click",()=>{

  clearInterval(interval)

  progress = 0
  updateProgress(progress)

  updateStatusText("Running")
  updateActivityText("Starting bypass pipeline...")

  interval = setInterval(()=>{

    if(progress >= 100){
      clearInterval(interval)
      updateActivityText("Process finished successfully.")
      updateStatusText("Done")
      return
    }

    progress += 10
    updateProgress(progress)

    if(progress <= 20){
      updateActivityText("Detecting device...")
    }
    else if(progress <= 40){
      updateActivityText("Reading GUID...")
    }
    else if(progress <= 60){
      updateActivityText("Fetching data...")
    }
    else if(progress <= 80){
      updateActivityText("Running Stage1 / Stage2...")
    }
    else{
      updateActivityText("Finalizing Stage3...")
    }

  },500)

})

stopBtn.addEventListener("click",()=>{

  clearInterval(interval)

  progress = 0
  updateProgress(progress)

  updateStatusText("Idle")
  updateActivityText("Process stopped by user.")

})

function setDeviceConnected(){

  const status = document.getElementById("deviceStatus")
  const dot = document.getElementById("deviceDot")

  status.textContent = "Device Connected"
  status.style.color = "#1ec98a"

  dot.style.background = "#1ec98a"

}

function setDeviceDisconnected(){

  const status = document.getElementById("deviceStatus")
  const dot = document.getElementById("deviceDot")

  status.textContent = "No Device"
  status.style.color = "#ff4a69"

  dot.style.background = "#ff335c"

}
const { exec } = require("child_process")

function checkAndroid(){

exec('"C:\\Users\\bryan\\OneDrive\\Área de Trabalho\\Cadb\\platform-tools\\adb.exe" devices',(err, stdout) => {

if(err){
console.log(err)
return
}

console.log(stdout)

const lines = stdout.split("\n")

const deviceLine = lines.find(line => line.includes("\tdevice"))

if(deviceLine){

setDeviceConnected()

document.querySelector(".center-text").textContent =
"Android Device Connected"

}else{

setDeviceDisconnected()

document.querySelector(".center-text").textContent =
"No device detected via USB"

}

})

}

setInterval(checkAndroid,2000)