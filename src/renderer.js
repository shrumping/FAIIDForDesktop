/**
 * This file will automatically be loaded by webpack and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.js` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';
// import './images';
import Icon from './images/mosquitoIcon.jpg';
import assets from "./assets.modules.css"

const ping = async () => {
    const response = await window.electron.ping()
    console.log(response)
}

const getImg = async (filePath) => {
  const response = await window.electron.getImg(filePath)
  console.log(response)
  const image = document.getElementById('titleImg')
  image.src = response
}

const dropZone = document.getElementById("drop-zone")
dropZone.addEventListener("drop",dropHandler)

window.addEventListener("drop", (e) => {
  if ([...e.dataTransfer.items].some((item) => item.kind === "file")) {
    e.preventDefault()
  }
})

dropZone.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  )
  if (fileItems.length > 0) {
    e.preventDefault();
    if (fileItems.some((item) => item.type.startsWith("audio/"))) {
      e.dataTransfer.dropEffect = "copy"
    } else {
      e.dataTransfer.dropEffect = "none"
    }
  }
})

window.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  )
  if (fileItems.length > 0) {
    e.preventDefault()
    if (!dropZone.contains(e.target)) {
      e.dataTransfer.dropEffect = "none"
    }
  }
})

const preview = document.getElementById("preview")

function displayNames(files) {
  for (const file of files) {
    if (file.type.startsWith("audio/")) {
      const li = document.createElement("li")
      const ad = document.createElement("audio")
      ad.src = URL.createObjectURL(file)
      ad.alt = file.name
      li.appendChild(ad)
      li.appendChild(document.createTextNode(file.name))
      preview.appendChild(li)
    }
  }
}

function dropHandler(ev) {
  ev.preventDefault()
  const files = [...ev.dataTransfer.items]
    .map((item) => item.getAsFile())
    .filter((file) => file)
  displayNames(files)
}

const fileInput = document.getElementById("file-input")
fileInput.addEventListener("change", (e) => {
  displayNames(e.target.files)
})

const clrBtn = document.getElementById('clr-btn');
clrBtn.addEventListener('click', () => {
  for (const ad of preview.querySelectorAll("audio")) {
    URL.revokeObjectURL(ad.src);
  }
  preview.textContent = "";
})

ping()

const titleImg = document.getElementById('titleImg')
// titleImg.src = Icon;
titleImg.className = assets.mosImg;
