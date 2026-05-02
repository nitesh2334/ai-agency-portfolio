# 🚀 Aether Labs - Premium AI-Powered Digital Agency Website

A stunning, production-ready website featuring cutting-edge UI/UX, cinematic animations, and immersive 3D elements built with modern web technologies.

![Aether Labs](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-Latest-000000?style=for-the-badge&logo=three.js)

---

## ✨ Features

### 🎨 **Visual Excellence**
- **Dark Ultra-Modern Aesthetic** - Black, deep purple, and neon blue color scheme
- **Glassmorphism Effects** - Frosted glass UI components with blur effects
- **Gradient Magic** - Smooth, animated gradients throughout
- **Premium Typography** - Clean, modern font implementation
- **Responsive Design** - Perfect on mobile, tablet, and desktop

### 🎬 **Advanced Animations**
- **Framer Motion Integration** - Buttery smooth page transitions
- **Scroll-Based Animations** - Parallax effects and reveal animations
- **Stagger Effects** - Sequential element appearances
- **Micro-Interactions** - Hover effects on all interactive elements
- **Loading Screen** - Professional loading animation

### 🌟 **3D & Immersive Experience**
- **Three.js Integration** - Interactive 3D sphere in hero section
- **Particle System** - Floating particles background
- **Auto-Rotating Camera** - Smooth 3D camera movements
- **Performance Optimized** - Lazy loading and efficient rendering
- **WebGL Effects** - Hardware-accelerated graphics

### 📱 **Sections & Pages**
1. **Hero Section** - Bold headline with animated 3D background
2. **Services** - 6 interactive service cards with hover effects
3. **Projects Portfolio** - Filterable project showcase with smooth transitions
4. **About Us** - Company story with animated timeline
5. **Testimonials** - Auto-sliding carousel with smooth animations
6. **Contact Form** - Fully functional form with validation
7. **Footer** - Clean, informative footer with newsletter signup

### ⚡ **Functional Features**
- **Smooth Navigation** - Scroll-to-section navigation
- **Form Validation** - Real-time form validation with react-hook-form
- **Interactive Filters** - Project filtering system
- **Auto-Sliding Carousel** - Testimonials auto-rotation
- **Custom Scrollbar** - Styled scrollbar matching theme
- **Gradient Text Effects** - Animated gradient text
- **Glow Effects** - Neon glow on interactive elements

---

## 🛠️ Tech Stack

- **React 19.2.3** - Latest React with modern features
- **TypeScript 5.9** - Type-safe development
- **Vite 7.2.4** - Lightning-fast build tool
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **React Hook Form** - Performant form validation
- **Lucide React** - Beautiful icon library
- **React Intersection Observer** - Scroll-based triggers

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository** (if applicable)
```bash
git clone <your-repo-url>
cd aether-labs
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

---

## 📁 Project Structure

```
aether-labs/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar with smooth scroll
│   │   ├── Hero.tsx            # Hero section with 3D elements
│   │   ├── Services.tsx        # Services grid with animations
│   │   ├── Projects.tsx        # Portfolio with filters
│   │   ├── About.tsx           # About section with timeline
│   │   ├── Testimonials.tsx    # Auto-sliding testimonials
│   │   ├── Contact.tsx         # Contact form with validation
│   │   ├── Footer.tsx          # Footer with newsletter
│   │   └── LoadingScreen.tsx   # Initial loading screen
│   ├── utils/
│   │   └── cn.ts               # Utility functions
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles & animations
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

---

## 🎨 Customization Guide

### Color Scheme
Update colors in `src/index.css`:
```css
:root {
  --color-primary: #6366f1;    /* Indigo */
  --color-secondary: #8b5cf6;  /* Purple */
  --color-accent: #06b6d4;     /* Cyan */
}
```

### Content
- **Services**: Edit `src/components/Services.tsx` - Update the `services` array
- **Projects**: Edit `src/components/Projects.tsx` - Update the `projects` array
- **Testimonials**: Edit `src/components/Testimonials.tsx` - Update the `testimonials` array
- **Contact Info**: Edit `src/components/Contact.tsx` - Update the `contactInfo` array

### 3D Elements
Customize 3D sphere in `src/components/Hero.tsx`:
```tsx
<MeshDistortMaterial
  color="#6366f1"      // Change color
  distort={0.4}        // Adjust distortion
  speed={2}            // Animation speed
/>
```

---

## 🎯 Key Components Explained

### Hero Section
- Interactive 3D sphere using Three.js
- Particle system background
- Auto-rotating camera
- Gradient overlay
- Animated content with stagger effects

### Services
- 6 service cards with unique gradients
- Hover animations
- Feature lists
- Glassmorphism design

### Projects
- Filterable portfolio grid
- Category-based filtering
- Smooth transitions
- Image overlays on hover

### Contact Form
- Form validation with react-hook-form
- Success state animation
- Email regex validation
- Required field validation

---

## ⚡ Performance Optimizations

- **Lazy Loading** - Components load on scroll
- **Suspense Boundaries** - 3D elements load asynchronously
- **Optimized Images** - Using Unsplash CDN
- **Code Splitting** - Automatic via Vite
- **CSS Purging** - Tailwind removes unused styles
- **Minification** - Production builds are minified

---

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy dist folder to gh-pages branch
```

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Three.js Journey](https://threejs-journey.com)
- [Tailwind CSS](https://tailwindcss.com)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Framer Motion** for incredible animation capabilities
- **Three.js** for making 3D on the web accessible
- **Tailwind CSS** for rapid UI development
- **Lucide** for beautiful icons
- **Unsplash** for high-quality images

---

## 📞 Contact & Support

For questions or support, please reach out:
- Email: hello@aetherlabs.io
- Website: [Visit Site](#)

---

## 🌟 Show Your Support

If you found this project helpful, please give it a ⭐️!

---

**Built with 💜 by the Aether Labs Team**

*Crafting the future of digital innovation*
