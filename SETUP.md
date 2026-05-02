# 🔧 Aether Labs - Complete Setup & Deployment Guide

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation](#installation)
3. [Development](#development)
4. [Configuration](#configuration)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

---

## 💻 System Requirements

### Minimum Requirements
- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (comes with Node.js)
- **RAM**: 4GB minimum
- **Storage**: 500MB free space

### Recommended
- **Node.js**: v18.x or v20.x (LTS versions)
- **npm**: v9.x or higher
- **RAM**: 8GB or more
- **Modern browser** with WebGL support

### Check Your Versions
```bash
node --version    # Should be v16+ 
npm --version     # Should be v7+
```

---

## 📦 Installation

### Step 1: Extract/Clone the Project
```bash
# If you have a zip file, extract it
# If from git:
git clone <repository-url>
cd aether-labs
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React & React DOM (v19.2.3)
- TypeScript (v5.9.3)
- Vite (v7.2.4)
- Tailwind CSS (v4.1.17)
- Framer Motion (latest)
- Three.js & React Three Fiber
- React Hook Form
- Lucide React (icons)
- And all other dependencies

**Installation time**: Approximately 2-3 minutes depending on your internet speed.

### Step 3: Verify Installation
```bash
npm run dev
```

You should see:
```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🚀 Development

### Running the Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

**Features in Development Mode:**
- ⚡ Hot Module Replacement (HMR)
- 🔥 Instant updates on file save
- 🐛 Detailed error messages
- 📊 Performance metrics

### Development Workflow

1. **Start the server**: `npm run dev`
2. **Make your changes** in `src/` folder
3. **See updates instantly** in the browser
4. **Save files** - changes appear immediately

### File Watching
Vite watches these files:
- All `.tsx` and `.ts` files
- CSS files
- Assets in `public/` folder

---

## ⚙️ Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Optional - for analytics
VITE_ANALYTICS_ID=your_analytics_id

# Optional - for form submissions
VITE_FORM_ENDPOINT=your_form_endpoint

# Optional - API endpoints
VITE_API_URL=your_api_url
```

### Customizing Colors

Edit `src/index.css`:
```css
:root {
  --color-primary: #6366f1;    /* Main brand color */
  --color-secondary: #8b5cf6;  /* Secondary brand color */
  --color-accent: #06b6d4;     /* Accent color */
  --color-glow: rgba(99, 102, 241, 0.5); /* Glow effect */
}
```

### Customizing Content

#### Services Section
File: `src/components/Services.tsx`
```tsx
const services = [
  {
    icon: Brain,  // Lucide icon
    title: 'Your Service Name',
    description: 'Your description',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    gradient: 'from-indigo-500 to-purple-500',
  },
  // Add more services...
];
```

#### Projects Portfolio
File: `src/components/Projects.tsx`
```tsx
const projects = [
  {
    title: 'Project Name',
    category: 'Category', // Must match a category filter
    description: 'Project description',
    image: 'image-url',
    tags: ['Tag1', 'Tag2', 'Tag3'],
    gradient: 'from-indigo-500 to-purple-500',
  },
  // Add more projects...
];
```

#### Contact Information
File: `src/components/Contact.tsx`
```tsx
const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    content: 'your@email.com',
    link: 'mailto:your@email.com',
  },
  // Update other contact info...
];
```

---

## 🏗️ Building for Production

### Build Command
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

**Build Output:**
- Single HTML file (with inlined CSS and JS)
- Minified and optimized code
- Tree-shaken dependencies
- Compressed assets

**Build Stats:**
- Total size: ~1.3 MB
- Gzipped: ~378 KB

### Preview Production Build
```bash
npm run preview
```

Serves the production build locally at `http://localhost:4173`

---

## 🌐 Deployment

### Option 1: Vercel (Recommended - Easiest)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow the prompts**
- Login/signup
- Link to project
- Deploy!

**Your site will be live in ~30 seconds!**

URL: `https://your-project.vercel.app`

---

### Option 2: Netlify

#### Method A: Drag & Drop
1. Build the project: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder
4. Done! ✨

#### Method B: CLI
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

---

### Option 3: GitHub Pages

1. **Build the project**
```bash
npm run build
```

2. **Install gh-pages**
```bash
npm install -g gh-pages
```

3. **Deploy**
```bash
gh-pages -d dist
```

4. **Enable GitHub Pages**
- Go to repository Settings
- Pages section
- Select `gh-pages` branch
- Save

URL: `https://username.github.io/repository-name`

---

### Option 4: Custom Server (VPS/Cloud)

1. **Build the project**
```bash
npm run build
```

2. **Upload `dist` folder** to your server

3. **Configure web server**

**Nginx Example:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Apache Example:**
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/dist
    
    <Directory /path/to/dist>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
**Error:** `Port 5173 is already in use`

**Solution:**
```bash
# Kill the process on port 5173
# On Mac/Linux:
lsof -ti:5173 | xargs kill -9

# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use a different port:
npm run dev -- --port 3000
```

---

#### 2. Module Not Found Errors
**Error:** `Cannot find module 'framer-motion'`

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

#### 3. Build Fails
**Error:** Various build errors

**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules dist .vite
npm install
npm run build
```

---

#### 4. 3D Elements Not Showing
**Issue:** Hero section 3D sphere not visible

**Causes:**
- WebGL not supported
- Browser incompatibility
- GPU issues

**Solution:**
- Update browser to latest version
- Enable hardware acceleration
- Check WebGL support: https://get.webgl.org/

---

#### 5. Animations Laggy
**Issue:** Slow animations, low FPS

**Solutions:**
- Close other tabs/applications
- Update graphics drivers
- Reduce `distort` and `speed` values in Hero.tsx
- Disable reduced motion in OS settings

---

#### 6. Images Not Loading
**Issue:** Project images not showing

**Solution:**
- Check internet connection (images from Unsplash CDN)
- Replace with local images in `public/images/`
- Update image URLs in component files

---

### Performance Tips

1. **Reduce 3D Complexity**
   - Lower particle count in `Hero.tsx`
   - Reduce sphere segments

2. **Optimize Images**
   - Use WebP format
   - Compress images
   - Use appropriate sizes

3. **Code Splitting**
   - Lazy load heavy components
   - Use dynamic imports

4. **Enable Caching**
   - Configure CDN
   - Set proper cache headers

---

## 🔒 Security Checklist

- [ ] Update all dependencies regularly
- [ ] Implement proper form backend
- [ ] Add CORS policies
- [ ] Use HTTPS in production
- [ ] Sanitize user inputs
- [ ] Add rate limiting to forms
- [ ] Configure CSP headers

---

## 📊 Monitoring & Analytics

### Add Google Analytics
1. Get GA tracking ID
2. Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Monitoring
- Use Lighthouse in Chrome DevTools
- Monitor Core Web Vitals
- Track error rates
- Monitor load times

---

## 🆘 Getting Help

### Resources
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion/
- **Three.js**: https://threejs.org

### Community Support
- Stack Overflow (tag: reactjs, vite, threejs)
- GitHub Discussions
- Discord communities

---

## ✅ Pre-Deployment Checklist

- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Test contact form
- [ ] Check all images load
- [ ] Run Lighthouse audit
- [ ] Verify SEO meta tags
- [ ] Test loading time
- [ ] Check console for errors
- [ ] Verify responsive design
- [ ] Test 3D elements
- [ ] Check accessibility (WCAG)

---

## 🎉 Success!

Your Aether Labs website is now ready for the world!

**Next Steps:**
1. Customize content
2. Add your branding
3. Deploy to production
4. Share with the world! 🚀

---

**Need help?** Create an issue or reach out to the community!

*Happy coding! ✨*
