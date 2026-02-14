# 🎉 Birthday Wish Webpage

A beautiful, interactive birthday website built with React and Vite to celebrate your best friend's special day! Features smooth animations, a photo gallery, heartfelt messages, and a surprise confetti celebration.

## ✨ Features

- **Hero Section**: Animated greeting with floating hearts and typing effect
- **Photo Gallery**: Interactive grid with hover effects and modal view
- **Reasons Section**: Glassmorphism cards with scroll animations
- **Surprise Section**: Confetti celebration with background music
- **Final Message**: Heartfelt closing message with glowing effects
- **Fully Responsive**: Works beautifully on all devices
- **Smooth Animations**: Professional CSS animations throughout
- **Pastel Theme**: Soft pink and lavender gradient design

## 🛠️ Tech Stack

- **React 18** - Modern React with Hooks
- **Vite** - Lightning-fast build tool
- **Canvas Confetti** - Celebration effects
- **CSS3** - Custom animations and glassmorphism
- **Google Fonts** - Poppins & Dancing Script

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## 🚀 Installation & Setup

### 1. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
npm install
```

This will install:
- React and React DOM
- Vite and its plugins
- Canvas Confetti
- All development dependencies

### 2. Add Your Personal Content

#### Adding Photos:

1. Navigate to the `src/assets/` folder
2. Add 6-8 photos named as:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - etc.

3. Open `src/components/Gallery.jsx`
4. Uncomment the import statements and update them:

```javascript
import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
// ... add more imports

const photos = [
  {
    id: 1,
    src: photo1,  // Replace placeholder URL
    caption: 'Your custom caption',
    alt: 'Memory 1'
  },
  // ... update all photos
];
```

#### Adding Music:

1. Add a file named `music.mp3` to the `src/assets/` folder
2. The music will automatically play when the surprise button is clicked
3. Recommended: Use a 2-4 minute upbeat song (under 5MB)

**Note**: See `src/assets/README.md` for detailed instructions on adding photos and music.

### 3. Run the Development Server

Start the local development server:

```bash
npm run dev
```

The website will open automatically in your browser at `http://localhost:3000`

## 📦 Building for Production

When you're ready to deploy your website:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
birthday-site/
├── src/
│   ├── assets/
│   │   ├── .gitkeep
│   │   └── README.md          # Instructions for adding photos/music
│   ├── components/
│   │   ├── Hero.jsx           # Hero section with animations
│   │   ├── Gallery.jsx        # Photo gallery with modal
│   │   ├── Reasons.jsx        # Friendship reasons cards
│   │   ├── Surprise.jsx       # Confetti surprise section
│   │   └── FinalMessage.jsx   # Closing message
│   ├── App.jsx                # Main app component
│   ├── App.css                # Global styles and animations
│   └── main.jsx               # React entry point
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --pastel-pink: #FFE5EC;
  --pastel-pink-dark: #FFC2D1;
  --pastel-lavender: #E5D4FF;
  --pastel-purple: #D4A5FF;
  --hot-pink: #FF69B4;
  --deep-purple: #8A2BE2;
}
```

### Updating Messages

- **Hero Message**: Edit in `src/components/Hero.jsx`
- **Gallery Captions**: Edit in `src/components/Gallery.jsx`
- **Friendship Reasons**: Edit in `src/components/Reasons.jsx`
- **Surprise Message**: Edit in `src/components/Surprise.jsx`
- **Final Message**: Edit in `src/components/FinalMessage.jsx`

### Adjusting Animations

All animations are defined in `src/App.css`. You can modify:
- Animation duration
- Timing functions
- Keyframe properties

## 🌐 Deployment

You can deploy this website to various platforms:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag the `dist` folder to Netlify

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## 🐛 Troubleshooting

### Photos not showing?
- Check that photo files are in `src/assets/`
- Verify imports in `Gallery.jsx` match your filenames
- Ensure file extensions are correct (.jpg, .jpeg, .png)

### Music not playing?
- Check that `music.mp3` exists in `src/assets/`
- Some browsers block autoplay - user interaction (button click) is required
- Verify the file format is MP3

### Build errors?
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear browser cache

## 📝 License

This project is open source and available for personal use.

## 💖 Credits

Created with love for celebrating special friendships!

---

**Enjoy celebrating your best friend's birthday! 🎂✨**
