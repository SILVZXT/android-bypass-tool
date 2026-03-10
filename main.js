const { app, BrowserWindow } = require('electron')

function createWindow(){

  const win = new BrowserWindow({
    width:1200,
    height:800,
    backgroundColor:"#050913",
    autoHideMenuBar:true,
    webPreferences:{
      nodeIntegration:true,
      contextIsolation:false
    }
  })

  win.center()

  win.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()
})