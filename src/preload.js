// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

// import mosquito from './images/mosquitoSilhouette.jpg'

const { contextBridge, ipcRenderer } = require('electron/renderer')

contextBridge.exposeInMainWorld('versions', {
    node: () => process.versions.node,
    chrome: () => process.versions.chrome,
    electron: () => process.versions.electron
})

contextBridge.exposeInMainWorld('electron',{
    ping: () => ipcRenderer.invoke('ping'),
    getImg: (fileName) => ipcRenderer.invoke('getImg', fileName)
})