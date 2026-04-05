const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: true, // Bilgisayarın dosyalarına erişim izni
      contextIsolation: false
    }
  });

  // Dosya olarak hazırladığımız index.html'i içine yükle
  win.loadFile('index.html');
}

// Uygulama hazır olduğunda pencereyi aç
app.whenReady().then(createWindow);

// Tüm pencereler kapandığında uygulamayı tamamen kapat (Linux/Windows standardı)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});