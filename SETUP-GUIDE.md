# BlueLoop PWA - Setup Guide

## 📂 Project Location

Your project files are in:
```
C:\Users\aswin\.zenflow\worktrees\new-task-2d73
```

---

## 🔄 How to Use in Another IDE

### Option 1: Copy Files to New Location

**Using File Explorer:**
1. Open File Explorer
2. Navigate to: `C:\Users\aswin\.zenflow\worktrees\new-task-2d73`
3. Select all files (Ctrl+A) EXCEPT `.zenflow` folder
4. Copy (Ctrl+C)
5. Create new folder (e.g., `C:\Projects\blueloop-pwa`)
6. Paste files (Ctrl+V)

**Using Command Line:**
```cmd
# Create new project folder
mkdir C:\Projects\blueloop-pwa

# Copy all files except .zenflow
xcopy "C:\Users\aswin\.zenflow\worktrees\new-task-2d73" "C:\Projects\blueloop-pwa" /E /I /EXCLUDE:exclude.txt
```

---

### Option 2: Open Current Location in IDE

**VS Code:**
```cmd
code "C:\Users\aswin\.zenflow\worktrees\new-task-2d73"
```

**WebStorm/IntelliJ:**
1. File → Open
2. Navigate to: `C:\Users\aswin\.zenflow\worktrees\new-task-2d73`
3. Click OK

**Sublime Text:**
```cmd
subl "C:\Users\aswin\.zenflow\worktrees\new-task-2d73"
```

**Notepad++:**
- Drag and drop the folder into Notepad++

---

## 🎯 Essential Files to Copy

Copy these files/folders to your new project:

### Core Files (Required)
```
✅ index.html
✅ catalogue.html
✅ product.html
✅ impact.html
✅ support.html
✅ about.html
✅ manifest.json
✅ service-worker.js
✅ css/ (folder)
✅ js/ (folder)
✅ assets/ (folder)
```

### Documentation (Optional)
```
📄 README.md
📄 DEPLOYMENT.md
📄 TESTING-SUMMARY.md
📄 .gitignore
```

### Testing Files (Optional)
```
🧪 test.html
🧪 test-functionality.html
🧪 validate.js
```

### Files to SKIP
```
❌ .zenflow/ (internal folder)
❌ create-png-icons.js (not needed)
❌ generate-icons.html (not needed)
❌ generate-icons.js (not needed)
❌ report.md (task-specific)
```

---

## 🚀 Running the Project

After copying files, start a local server:

### Option 1: Python
```bash
cd C:\Projects\blueloop-pwa
python -m http.server 8000
```

### Option 2: Node.js (http-server)
```bash
cd C:\Projects\blueloop-pwa
npx http-server -p 8000
```

### Option 3: PHP
```bash
cd C:\Projects\blueloop-pwa
php -S localhost:8000
```

### Option 4: VS Code Live Server Extension
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## 🌐 Deploy to GitHub

### Create GitHub Repository

```bash
cd C:\Projects\blueloop-pwa

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - BlueLoop PWA"

# Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/blueloop-pwa.git

# Push to GitHub
git push -u origin main
```

### Enable GitHub Pages

1. Go to repository Settings
2. Navigate to Pages section
3. Source: Deploy from branch
4. Branch: main → / (root)
5. Click Save
6. Your site will be live at: `https://yourusername.github.io/blueloop-pwa/`

---

## 📦 Project Structure

```
blueloop-pwa/
├── index.html              # Home page
├── catalogue.html          # Product catalogue
├── product.html            # Product details
├── impact.html             # Impact metrics
├── support.html            # Donation page
├── about.html              # About page
├── manifest.json           # PWA manifest
├── service-worker.js       # Offline support
├── .gitignore             # Git ignore rules
├── README.md              # Documentation
├── DEPLOYMENT.md          # Deploy guide
│
├── css/
│   └── styles.css         # All styles
│
├── js/
│   ├── app.js             # Initialization
│   ├── data.js            # Mock data
│   ├── navigation.js      # Bottom nav
│   └── utils.js           # Utilities
│
└── assets/
    ├── icon-192.svg       # PWA icon
    └── icon-512.svg       # PWA icon
```

---

## ✅ Verification Checklist

After copying files, verify:

- [ ] Open `index.html` in browser - should load properly
- [ ] All CSS styles applied
- [ ] Navigation works between pages
- [ ] Service worker registers (check console)
- [ ] PWA install prompt appears
- [ ] All images/icons load

---

## 🆘 Troubleshooting

### "Cannot GET /" Error
→ Make sure you're running a local server, not opening files directly

### Service Worker Not Working
→ Requires HTTPS or localhost. Use a proper server.

### Manifest Not Loading
→ Check file paths are relative (`./ not `/`)

### Icons Not Showing
→ Verify `assets/` folder copied correctly

---

## 📞 Quick Commands Reference

```bash
# Start server (choose one)
python -m http.server 8000
npx http-server -p 8000
php -S localhost:8000

# Open in VS Code
code .

# Run validation
node validate.js

# Git commands
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

---

**Ready to deploy? See DEPLOYMENT.md for detailed instructions!**
