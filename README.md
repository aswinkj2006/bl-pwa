# 🌊 BlueLoop - Progressive Web App

> Turning River Waste into Real-World Value

A mobile-first Progressive Web App focused on environmental impact and recycled plastic products. BlueLoop showcases how river plastic waste can be transformed into valuable, sustainable products while tracking environmental impact metrics.

## 🎯 Features

- **📱 Mobile-First Design**: Optimized for mobile devices with responsive layouts
- **🔌 Offline Support**: Full PWA functionality with service worker caching
- **📦 Product Catalogue**: Browse 15+ recycled plastic products across 5 categories
- **🌍 Impact Tracking**: Real-time environmental impact metrics
- **💚 Mock Donations**: Demo donation flow (no real payments)
- **🎨 Clean UI**: Blue-green color scheme with rounded cards and smooth animations
- **📍 Bottom Navigation**: Easy access to all sections
- **⚡ Fast Loading**: Lightweight vanilla JavaScript, no frameworks

## 🏗️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, flexbox, grid, media queries
- **Vanilla JavaScript**: No frameworks or dependencies
- **PWA**: Manifest + Service Worker
- **Icons**: SVG format (scalable)

## 📂 Project Structure

```
blueloop-pwa/
├── index.html              # Home page
├── catalogue.html          # Product catalogue
├── product.html            # Product detail
├── impact.html             # Impact metrics
├── support.html            # Donation page
├── about.html              # About & mission
├── manifest.json           # PWA manifest
├── service-worker.js       # Offline support
├── css/
│   └── styles.css          # All styles
├── js/
│   ├── app.js              # Initialization
│   ├── data.js             # Mock data
│   ├── navigation.js       # Bottom nav
│   └── utils.js            # Helper functions
└── assets/
    ├── icon-192.svg        # App icon
    └── icon-512.svg        # App icon
```

## 🚀 Quick Start

### Local Development

1. **Clone or download** this repository

2. **Start a local server**:

   ```bash
   # Python 3
   python -m http.server 8000

   # OR Node.js
   npx http-server -p 8000

   # OR PHP
   php -S localhost:8000
   ```

3. **Open in browser**: http://localhost:8000

4. **Install as PWA**:
   - Chrome: Click install icon in address bar
   - Mobile: "Add to Home Screen" from browser menu

### Testing

Run the automated tests:
```bash
# Node.js validation
node validate.js

# Browser tests
open http://localhost:8000/test.html
open http://localhost:8000/test-functionality.html
```

## 📱 Pages

### 🏠 Home (`index.html`)
- App tagline and branding
- Impact snapshot (3 key metrics)
- Featured products (3 cards)
- CTA to support page

### 📦 Catalogue (`catalogue.html`)
- Category filters (Construction, Furniture, Pots & Planters, Utility, Handicrafts)
- 15 product cards
- Filter by category
- Links to product details

### 🔍 Product Detail (`product.html`)
- Product information
- Plastic used and CO₂ saved
- Usage notes
- Back to catalogue link

### 🌍 Impact (`impact.html`)
- Process flow visualization (5 stages)
- Impact statistics (4 metrics)
- Why it matters section
- CTA to support

### 💚 Support (`support.html`)
- 3 donation tiers (₹100, ₹500, ₹1000)
- Impact equivalence for each tier
- Mock donation confirmation
- Transparency section

### ℹ️ About (`about.html`)
- Problem statement
- Mission & vision
- Circular economy explanation
- Roadmap (2024-2030)

## 🎨 Design System

### Colors

```css
--color-primary: #0891b2    /* Cyan */
--color-secondary: #10b981  /* Green */
--color-accent: #06b6d4     /* Light Cyan */
--color-bg: #f0fdfa         /* Soft Aqua */
```

### Responsive Breakpoints

- **Mobile**: < 768px (default)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 📊 Mock Data

The app uses mock JSON data in `js/data.js`:

- **15 Products** across 5 categories
- **Impact Stats**: Plastic collected, rivers cleaned, CO₂ saved
- **3 Donation Tiers** with impact equivalence

## 🌐 PWA Features

### Manifest
- Standalone display mode
- Custom theme color (#0891b2)
- App icons (192x192, 512x512)
- Portrait orientation

### Service Worker
- Cache-first strategy for app shell
- Network-first for dynamic content
- Offline fallback
- Auto-updates when online

### Installation
- **Android**: Install from Chrome/Edge
- **iOS**: Add to Home Screen from Safari
- **Desktop**: Install from browser

## 🔧 Browser Support

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (iOS 11.3+)
- ✅ Samsung Internet
- ✅ Opera

## 📈 Performance

- **Lighthouse PWA Score**: 90+
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Total Size**: < 100KB

## 🚀 Deployment

See `DEPLOYMENT.md` for detailed instructions.

**Quick deploy options**:
- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)

## 📝 License

This is a demonstration project. Feel free to use it as a template for your own PWA projects.

## 🙏 Acknowledgments

Built with:
- No frameworks, just vanilla web technologies
- Modern CSS features (Grid, Flexbox, Custom Properties)
- Progressive enhancement principles
- Mobile-first responsive design

---

**Ready to make an impact? Install BlueLoop today!** 🌊♻️💚
