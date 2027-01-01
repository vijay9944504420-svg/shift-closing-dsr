# Shift closing DSR

A fuel station app with these pages:
- New shift
- Accounts: your bank accounts and your HPCL (oil company) accounts for fuel and lube, with their invoices
- Tank stock with the density register
- Payment clearing, with cash in hand
- Credit parties
- Attendance & salary, with the cashier report card
- Profit, with the month-end report and month lock
- Dashboard reports

The whole app is one file, `index.html`. It runs in Chrome or Edge, and it can be installed as an app on a computer or a phone.

**Open the app:** https://vijay9944504420-svg.github.io/shift-closing-dsr/ (once GitHub Pages is turned on, see step 4 below).

## What you need

- **VS Code** (free): https://code.visualstudio.com
- **Node.js**, the "LTS" version (free): https://nodejs.org. This runs the small web server. If you don't want to install it, see "Way 3" below.
- **Chrome or Edge**

## 1. Open it in VS Code

1. Unzip `shift-closing-dsr.zip`.
2. In VS Code, choose **File → Open Folder…** and pick the `shift-closing-dsr` folder.
3. If VS Code asks "Do you trust the authors?", choose **Yes**.
4. If VS Code suggests the **Live Server** extension, you can install it. It is only needed for Way 3.

## 2. Run the app

**Way 1, one key:**
1. Press **F5**, or choose **Run → Start Debugging**.
2. Pick **Open app in Chrome** (or Edge).

VS Code starts the app and opens it.

**Way 2, the terminal:**
1. Choose **Terminal → New Terminal**.
2. Type `npm start` and press Enter.
3. Open **http://localhost:8080**.

**Way 3, Live Server (no Node.js needed):**
1. Install the Live Server extension.
2. Click **Go Live** at the bottom right of VS Code.

To stop the app, click in the terminal and press **Ctrl+C**, or press the stop button.

If you see "Port 8080 is busy", the app is probably already running. Just open http://localhost:8080.

## 3. Install it as an app on this computer

1. Open **http://localhost:8080** in Chrome or Edge.
2. Press **Install app** on the Dashboard, or the install icon at the right end of the address bar.

The app opens in its own window, with an icon on the desktop and in the Start menu. It works without internet after the first time.

## 4. Get it on your phone

A phone can only install the app from a secure web address (one starting with `https://`). GitHub Pages gives you one for free.

1. Make a free account at https://github.com.
2. Press **New repository**:
   - Name it `shift-closing-dsr`.
   - Choose **Public**. Free GitHub Pages needs a public repository: anyone can see the app's code, but not your data, which stays on your devices.
   - Press **Create repository**.
3. Press **uploading an existing file**. Drag in everything from this folder, then press **Commit changes**.
4. Turn on GitHub Pages:
   - Open the repository's **Settings → Pages**.
   - Under "Branch", pick **main** and **/ (root)**, then press **Save**.
   - Wait about a minute. The page shows your address, for example `https://your-name.github.io/shift-closing-dsr/`.
5. Install it on your phone:
   - **Android:** open that address in **Chrome**. Tap the menu **⋮** and then **Install app** (or **Add to Home screen**).
   - **iPhone:** open it in **Safari**. Tap **Share** and then **Add to Home Screen**.

To try the app on a phone without installing it:
1. Run `npm run lan` on the computer.
2. On a phone on the same Wi-Fi, open the "On a phone" address it shows.

It works in the phone's browser, but can't be installed from that address.

## Manager mode

Manager mode lets your manager use only the **New shift** page on a device.

1. Open **Station setup** and scroll down to **Manager access**.
2. Type a PIN of 4 to 6 digits and press **Turn on manager mode**.

Every other page is now closed. The manager types a shift and saves it, and can't change it after that. To open all pages again, press **Owner login** and type your PIN.

If you forget the PIN:
1. Open the app in Chrome on a computer, press **F12** and choose **Console**.
2. Type `localStorage.removeItem('dsr_lock_v1')` and press Enter.
3. Reload the page.

A phone has no such console, so write your PIN down. Clearing the browser's data also removes the lock, but it deletes your shifts too.

Manager mode is only a screen lock. Someone who knows these steps can open the other pages.

## Your data: please read

- This version keeps all data **inside the browser of each device**: the computer, or each phone. It does **not** share data between devices or with your staff.
- Each address has its own separate data: http://localhost:8080, your GitHub Pages address, and each phone.
- **Clearing the browser's data, or uninstalling the app, deletes the data.**
- Data you entered in the version inside Claude is **not** in this copy. That version keeps data online and shares it across devices and with your staff. Keep using it if you need that.

## Saving PDFs and CSV files

The **Save as PDF** and **Download CSV** buttons save files into the browser's Downloads folder.

## The files

| File | What it is |
|---|---|
| `index.html` | The whole app: screens, calculations and PDFs |
| `manifest.webmanifest` | The app's name, colours and icons, used when you install it |
| `sw.js` | Lets the app open without internet |
| `icons/` | App icons |
| `server.js` | Small web server for your computer (`npm start`) |
| `package.json` | The `npm start` and `npm run lan` commands |
| `.vscode/` | VS Code settings for F5, the Start app task and Live Server |

## Making changes

1. Edit `index.html` in VS Code and save.
2. Reload the browser.

Installed apps pick up a new `index.html` the next time they open with internet. If you change an icon or `manifest.webmanifest`, also change `dsr-v1` to `dsr-v2` at the top of `sw.js`.
