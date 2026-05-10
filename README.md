# okDriver DVR Playback

> A modern dashcam DVR history playback application built with React and Vite. Experience smooth, professional-grade video playback with an interactive timeline and seamless clip transitions.

---

## 📋 Project Overview

**okDriver DVR Playback** is a responsive web application designed to simulate a dashcam DVR system with advanced playback capabilities. The application showcases continuous video playback between clips, an interactive timeline scrubber, and a sleek modern dashboard interface inspired by professional vehicle monitoring systems.

This is an internship assignment project demonstrating proficiency in modern web development practices, component architecture, and responsive UI design.

---

## ✨ Features Implemented

- ✅ **Clickable Timeline** - Scrub through videos with an interactive timeline UI
- ✅ **Continuous Auto-play** - Seamless playback between multiple clips
- ✅ **DVR-Style Playback** - Professional video player with smooth transitions
- ✅ **Interactive Timeline UI** - Real-time progress tracking and clip navigation
- ✅ **Loading Animations** - Polished loading states during video transitions
- ✅ **Responsive Design** - Fully responsive across desktop, tablet, and mobile devices
- ✅ **Previous/Next Navigation** - Quick clip navigation controls
- ✅ **Modern Dashboard UI** - Professional smart dashcam-inspired interface
- ✅ **Video Controls** - Play/pause, volume, and fullscreen support

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React** | UI library for component-based architecture |
| **Vite** | Lightning-fast build tool and dev server |
| **Tailwind CSS** | Utility-first CSS framework for responsive styling |
| **JavaScript (ES6+)** | Core application logic |
| **HTML5 Video API** | Native video playback |

---

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/okdriver-player.git
   cd okdriver-player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment (if needed)**
   - Ensure all video files are in the `public/videos/` directory
   - Update `src/data/clips.js` with your video metadata

---

## 🚀 Running Locally

Start the development server:

```bash
npm run dev
```

The application will be available at:
```
http://localhost:5173
```

### Other Available Commands

- **Build for production**
  ```bash
  npm run build
  ```

- **Preview production build**
  ```bash
  npm run preview
  ```

- **Run ESLint**
  ```bash
  npm run lint
  ```

---

## 📁 Folder Structure

```
okdriver-player/
├── public/
│   └── videos/              # Video files for playback
├── src/
│   ├── components/
│   │   ├── VideoPlayer.jsx  # Main video player component
│   │   └── Timeline.jsx     # Interactive timeline component
│   ├── data/
│   │   └── clips.js         # Video clip metadata
│   ├── assets/              # Images and static assets
│   ├── App.jsx              # Main app component
│   ├── App.css              # App-level styles
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── package.json             # Project dependencies
├── eslint.config.js         # ESLint configuration
└── README.md                # This file
```

### Key Files Explained

- **`VideoPlayer.jsx`** - Core video player component handling playback controls and state management
- **`Timeline.jsx`** - Interactive timeline scrubber with click-to-seek functionality
- **`clips.js`** - Data file containing video metadata (duration, title, thumbnails)
- **`App.jsx`** - Main application component orchestrating player and timeline interaction

---

## 📸 Screenshots

> Screenshots and demo GIFs will be added here

- Main Dashboard View
- Timeline Scrubber Demo
- Mobile Responsive Layout
- Loading State Animation

---

## 🔄 Continuous Auto-Play Implementation

The application implements seamless clip transitions:

1. When current video ends, next clip automatically loads
2. Timeline updates in real-time across all clips
3. Loading animations provide visual feedback during transitions
4. User can click timeline to jump to any point across all clips

---

## 🚀 Future Improvements

- [ ] **Advanced Timeline Features**
  - Thumbnail previews on timeline hover
  - Bookmark/marker system for events

- **Player Enhancements**
  - Speed control (0.5x, 1x, 1.5x, 2x)
  - Playback quality selector
  - Subtitle/caption support

- **Data & Analytics**
  - Clip search functionality
  - Date/time filtering
  - Event detection and tagging

- **User Experience**
  - Keyboard shortcuts (space to play/pause, arrow keys for seeking)
  - Customizable theme (dark/light mode)
  - Playback history tracking

- **Performance**
  - Video caching and preloading
  - Streaming optimization
  - Service worker support for offline playback

---

## 🌐 Deployment

> Deployment link: [Live Demo](https://okdriver-player-demo.vercel.app)

The application can be deployed to any static hosting service:

- **Vercel** (recommended for Vite projects)
  ```bash
  npm run build
  vercel
  ```

- **Netlify**
  ```bash
  npm run build
  netlify deploy --prod --dir=dist
  ```

- **GitHub Pages**
  ```bash
  npm run build
  # Deploy dist/ folder
  ```

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

---

## 📄 License

This project is created as an internship assignment and is provided as-is for educational purposes.

---

## 🤝 Contributing

While this is an assignment project, feedback and suggestions are welcome! Feel free to:
- Report bugs
- Suggest improvements
- Submit pull requests

---

## 📚 Resources & References

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [MDN Web Docs - HTML5 Video API](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)

---

**Last Updated:** May 2026  
**Status:** ✅ Completed
