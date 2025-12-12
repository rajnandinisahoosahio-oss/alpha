# 🔧 PowerShell Execution Policy Error - Solutions

## The Error You're Seeing

```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
CategoryInfo : SecurityError: (:) [], PSSecurityException
FullyQualifiedErrorId : UnauthorizedAccess
```

This happens because Windows PowerShell has a security policy that blocks running scripts.

---

## ✅ SOLUTION 1: Use Batch Files (EASIEST - NO ADMIN REQUIRED)

I've created two batch files that bypass PowerShell completely:

### Step 1: Install Dependencies
**Double-click this file:** `install.bat`

Or run in PowerShell:
```powershell
.\install.bat
```

### Step 2: Start Development Server
**Double-click this file:** `start-dev.bat`

Or run in PowerShell:
```powershell
.\start-dev.bat
```

**That's it!** The batch files will handle everything.

---

## ✅ SOLUTION 2: Use Command Prompt (CMD)

1. Press `Win + R`
2. Type: `cmd` and press Enter
3. Run these commands:

```cmd
cd c:\netflixclone
npm install
npm run dev
```

---

## ✅ SOLUTION 3: Change PowerShell Execution Policy (Requires Admin)

### Option A: For Current User Only (Recommended)
1. Open PowerShell as **Administrator**
2. Run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
3. Type `Y` and press Enter
4. Now you can use npm commands normally

### Option B: Temporary (Just for this session)
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Then run:
```powershell
npm install
npm run dev
```

---

## ✅ SOLUTION 4: Use npx Directly

```powershell
npx --yes vite
```

---

## 🎯 RECOMMENDED: Use the Batch Files

The **easiest solution** is to use the batch files I created:

1. **Double-click `install.bat`** → Installs dependencies
2. **Double-click `start-dev.bat`** → Starts the website

No admin rights needed, no PowerShell policy changes required!

---

## 📝 After Installation

Once you run `install.bat` successfully, you'll see:
- A `node_modules` folder created
- Dependencies installed
- Success message

Then run `start-dev.bat` and your browser will open to:
**http://localhost:5173**

---

## 🆘 Still Having Issues?

### Check Node.js Installation
```cmd
node --version
```
Should show: `v22.21.1` or similar

### Check if npm is accessible
```cmd
where npm
```
Should show the npm location

### Manual Installation (Last Resort)
If batch files don't work, try:
```cmd
cd c:\netflixclone
"C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
```

---

## 🎉 Quick Start Summary

1. Open File Explorer
2. Navigate to: `c:\netflixclone`
3. **Double-click `install.bat`**
4. Wait for installation to complete
5. **Double-click `start-dev.bat`**
6. Browser opens automatically!

That's it! Your Netflix clone will be running! 🍿
