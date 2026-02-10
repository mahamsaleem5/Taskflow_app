# TaskFlow Landing Page - Complete Setup Guide

## 📋 Table of Contents
1. [HTML/CSS/JavaScript Version Setup](#html-version)
2. [React Version Setup](#react-version)
3. [File Structure](#file-structure)
4. [Customization Guide](#customization)
5. [Troubleshooting](#troubleshooting)

---

## 🌐 HTML/CSS/JavaScript Version Setup

### Step 1: Install Visual Studio Code
1. Download VS Code from: https://code.visualstudio.com/
2. Install and open VS Code

### Step 2: Create Project Folder
1. Open VS Code
2. Click `File` → `Open Folder`
3. Create a new folder called `taskflow-website`
4. Select this folder

### Step 3: Create Files
Create three files in your folder:
- `index.html`
- `styles.css`
- `script.js`

**How to create files in VS Code:**
1. Click the "New File" icon in the Explorer panel (or press `Ctrl+N` / `Cmd+N`)
2. Name the file (e.g., `index.html`)
3. Save it (`Ctrl+S` / `Cmd+S`)

### Step 4: Copy the Code
Copy the contents from the provided files:
- Copy `index.html` content into your `index.html` file
- Copy `styles.css` content into your `styles.css` file
- Copy `script.js` content into your `script.js` file

### Step 5: View Your Website
**Option A: Using Live Server Extension (Recommended)**
1. Install "Live Server" extension in VS Code:
   - Click Extensions icon (or press `Ctrl+Shift+X` / `Cmd+Shift+X`)
   - Search for "Live Server"
   - Install it
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your website will open in your default browser!

**Option B: Manual Opening**
1. Right-click `index.html` in File Explorer
2. Choose "Open with" → Your preferred browser
3. Refresh the page after making changes

---

## ⚛️ React Version Setup

### Step 1: Install Node.js
1. Download from: https://nodejs.org/
2. Install the LTS version
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Create React App
Open VS Code terminal (`View` → `Terminal` or `` Ctrl+` ``):

```bash
# Create new React app
npx create-react-app taskflow-react

# Navigate into the folder
cd taskflow-react
```

### Step 3: Replace Files
1. Replace `src/App.js` with the `App.jsx` content provided
2. Rename `src/App.css` and replace with `styles.css` content
3. Or create new `src/App.jsx` and import the CSS

### Step 4: Update File Structure
Your React project should have:
```
taskflow-react/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Styles (copy from styles.css)
│   └── index.js         # Entry point
├── package.json
└── README.md
```

### Step 5: Run React App
In the VS Code terminal:
```bash
npm start
```
Your app will open at `http://localhost:3000`

---

## 📁 File Structure

### HTML Version
```
taskflow-website/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
└── script.js       # Interactive functionality
```

### React Version
```
taskflow-react/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx     # All React components
│   ├── App.css     # Styling
│   └── index.js
└── package.json
```

---

## 🎨 Customization Guide

### Change Colors
Open `styles.css` and modify the `:root` variables:

```css
:root {
    /* Your custom colors */
    --primary: #YOUR_COLOR;
    --secondary: #YOUR_COLOR;
    --accent: #YOUR_COLOR;
}
```

### Change Fonts
1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your fonts
3. Replace the font link in `index.html` head section:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```
4. Update CSS variables:
```css
--font-display: 'YourFont', sans-serif;
```

### Modify Content
All text content is in `index.html` (HTML version) or `App.jsx` (React version).
Simply find and replace the text you want to change.

### Add More Features/Testimonials/Pricing Plans
1. Find the relevant section in HTML
2. Copy an existing card/item
3. Paste and modify the content

---

## 🎬 Animation Features

### Scroll Animations
- Cards fade in when scrolling into view
- Staggered animations for visual appeal
- Customizable in `script.js`

### Hover Effects
- Feature cards tilt on hover
- Pricing cards have 3D effect
- Button ripple effects
- Icon rotations

### Floating Cards (Hero Section)
- Smooth floating animation
- Parallax scrolling effect
- Customizable in CSS `@keyframes float`

---

## 🔧 Troubleshooting

### Problem: Website not loading
**Solution:**
- Check all three files are in the same folder
- Ensure file names are correct (case-sensitive)
- Try hard refresh: `Ctrl+Shift+R` / `Cmd+Shift+R`

### Problem: Styles not appearing
**Solution:**
- Verify `styles.css` is in the same folder as `index.html`
- Check the `<link>` tag in HTML matches your CSS filename
- Clear browser cache

### Problem: JavaScript not working
**Solution:**
- Open browser console (F12)
- Check for errors in the Console tab
- Verify `script.js` is in the same folder
- Ensure `<script>` tag is before closing `</body>` tag

### Problem: Fonts not loading
**Solution:**
- Check internet connection (Google Fonts requires internet)
- Verify the font link in `<head>` section
- Wait a few seconds for fonts to load

### Problem: React app won't start
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Problem: Animations too fast/slow
**Solution:**
Modify animation duration in `styles.css`:
```css
animation: fadeInUp 1s ease forwards; /* Change 1s to your preferred duration */
```

---

## 📱 Responsive Design

The website is fully responsive and works on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Large screens (1920px+)

Test responsive design in browser:
1. Press F12 to open Developer Tools
2. Click the device icon (Toggle Device Toolbar)
3. Select different screen sizes

---

## 🚀 Performance Tips

### HTML Version
- Images: Compress images before adding
- CSS: Already optimized, single file
- JS: Debounced scroll events for smooth performance

### React Version
- Build for production:
  ```bash
  npm run build
  ```
- Use the `build` folder for deployment

---

## 📤 Deployment Options

### HTML Version
Deploy to:
- **GitHub Pages** (Free)
- **Netlify** (Free)
- **Vercel** (Free)

### React Version
```bash
# Build production version
npm run build

# Deploy the 'build' folder to:
# - Netlify
# - Vercel
# - GitHub Pages
```

---

## 🎯 Next Steps

1. **Customize Content**: Replace placeholder text with your own
2. **Add Real Functionality**: Connect buttons to actual signup forms
3. **Add More Pages**: Create About, Contact, etc.
4. **SEO Optimization**: Add meta tags for better search rankings
5. **Analytics**: Add Google Analytics to track visitors

---

## 💡 Tips for Beginners

### Learning HTML
- Each `<section>` is a major page section
- `<div>` groups elements together
- Classes (class="...") are for styling

### Learning CSS
- Styles cascade from top to bottom
- Use browser DevTools to experiment
- Colors can be hex (#2D5BFF), rgb, or named

### Learning JavaScript
- `querySelector` finds elements
- `addEventListener` makes elements interactive
- `console.log()` helps debug

---

## 🆘 Getting Help

If you encounter issues:
1. Check the browser console (F12) for errors
2. Verify all files are in the correct location
3. Compare your code with the original
4. Search error messages online
5. Ask in developer communities (Stack Overflow, Reddit)

---

## ✅ Checklist

HTML Version:
- [ ] VS Code installed
- [ ] Three files created (HTML, CSS, JS)
- [ ] Code copied correctly
- [ ] Live Server extension installed
- [ ] Website loads in browser
- [ ] All animations working

React Version:
- [ ] Node.js installed
- [ ] React app created
- [ ] Files replaced
- [ ] npm start works
- [ ] Website loads at localhost:3000
- [ ] All components rendering

---

## 🎉 You're All Set!

Your TaskFlow website is ready! Experiment, customize, and make it your own.

**Happy Coding! 🚀**
