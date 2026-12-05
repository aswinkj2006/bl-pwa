<p align="center">
  <img src="assets/readme/hero.svg" alt="BlueLoop — River Waste to Real Value PWA" width="100%" />
</p>

<p align="center">
  <strong>Mobile-first web app showcasing recycled river-plastic products, environmental impact metrics, and community cleanup support.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/HTML5-CSS3-E34F26?logo=html5&logoColor=white" alt="HTML5 & CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black" alt="Vanilla JS" />
  <img src="https://img.shields.io/github/last-commit/aswinkj2006/bl-pwa" alt="Last Commit" />
</p>

---

## Overview

**BlueLoop** (`bl-pwa`) is a dependency-free, mobile-first Progressive Web App prototype focused on turning river plastic waste into sustainable everyday products (tiles, benches, shoe soles, and sanitation units). It pairs a Material You–inspired ocean-blue palette (`css/styles.css`) with a multi-page product catalogue, impact dashboard, and demo support flow.

## Screenshots / Preview

<!-- TODO: add mobile screenshots of index.html, catalogue.html, and impact.html -->

## Features

- **Product Catalogue & Detail Views (`catalogue.html`, `product.html`)**: Browse recycled plastic products backed by structured mock data (`js/data.js`).
- **Impact Metrics (`impact.html`)**: Visualizes environmental impact and river-waste diversion highlights.
- **Support & About Pages (`support.html`, `about.html`)**: Demo support/donation flow and mission overview.
- **Mobile Navigation (`js/navigation.js`)**: Bottom navigation bar and responsive 8pt-grid CSS layout.
- **PWA Manifest (`manifest.json`)**: Standalone display configuration for mobile home-screen installation.

## Tech Stack

| Layer | Technology |
|---|---|
| Markup & Styling | HTML5, CSS3 (Material You tokens, 8pt grid) |
| Logic & Data | Vanilla JavaScript (`js/app.js`, `data.js`, `navigation.js`, `utils.js`) |
| PWA | Web App Manifest (`manifest.json`) |

## Getting Started

```bash
git clone https://github.com/aswinkj2006/bl-pwa.git
cd bl-pwa
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Project Structure

```text
├── assets/
│   ├── readme/          # README hero SVG
│   └── *.jpeg, *.jpg    # Product photography assets
├── css/styles.css       # Material You palette & responsive layout
├── js/                  # app.js, data.js, navigation.js, utils.js
├── index.html           # Home page
├── catalogue.html       # Product catalogue
├── product.html         # Product detail view
├── impact.html          # Impact metrics page
├── support.html         # Demo support page
├── about.html           # Mission & about page
└── manifest.json        # PWA manifest
```

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Aswin K J** — [@aswinkj2006](https://github.com/aswinkj2006)
