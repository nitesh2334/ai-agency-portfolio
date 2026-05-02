# ⚡ Quick Start Guide - Aether Labs

Get your premium AI agency website running in **5 minutes**!

---

## 🚀 3-Step Setup

### 1️⃣ Install Dependencies
```bash
npm install
```
⏱️ Takes ~2 minutes

---

### 2️⃣ Start Development Server
```bash
npm run dev
```
🌐 Open http://localhost:5173

---

### 3️⃣ Build for Production
```bash
npm run build
```
📦 Output in `dist/` folder

---

## 🎯 What You Get

✅ **9 Components** - All ready to use  
✅ **3D Hero Section** - Interactive Three.js sphere  
✅ **Smooth Animations** - Framer Motion powered  
✅ **Responsive Design** - Works on all devices  
✅ **Contact Form** - With validation  
✅ **Dark Theme** - Modern cyberpunk aesthetic  
✅ **SEO Ready** - Optimized meta tags  
✅ **Fast Loading** - Optimized performance  

---

## 📝 Quick Customization

### Change Colors
**File:** `src/index.css`
```css
:root {
  --color-primary: #6366f1;    /* Your color */
  --color-secondary: #8b5cf6;  /* Your color */
}
```

### Update Company Name
**Search & Replace:** "Aether Labs" → "Your Company"

### Change Contact Info
**File:** `src/components/Contact.tsx`
```tsx
// Update email, phone, location
```

### Add Your Logo
**File:** `src/components/Navbar.tsx`
```tsx
// Replace Sparkles icon with your logo
<img src="/your-logo.png" alt="Logo" />
```

---

## 🌐 Deploy in 1 Minute

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```
Done! ✨

### Netlify
1. `npm run build`
2. Drag `dist` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Live! 🎉

---

## 📁 Project Structure

```
src/
├── components/        # All UI components
│   ├── Navbar.tsx    # Navigation
│   ├── Hero.tsx      # 3D Hero section
│   ├── Services.tsx  # Services grid
│   ├── Projects.tsx  # Portfolio
│   ├── About.tsx     # About section
│   ├── Testimonials.tsx
│   ├── Contact.tsx   # Contact form
│   ├── Footer.tsx
│   └── LoadingScreen.tsx
├── App.tsx           # Main app
└── index.css         # Global styles
```

---

## 🎨 Customization Checklist

- [ ] Update company name
- [ ] Change colors (index.css)
- [ ] Add your logo
- [ ] Update services (Services.tsx)
- [ ] Add your projects (Projects.tsx)
- [ ] Update about info (About.tsx)
- [ ] Add testimonials (Testimonials.tsx)
- [ ] Update contact info (Contact.tsx)
- [ ] Customize footer links (Footer.tsx)
- [ ] Add your social media links

---

## 🔧 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
vercel              # Deploy to Vercel
netlify deploy      # Deploy to Netlify
```

---

## 📱 Test Checklist

- [ ] Desktop view (Chrome, Firefox, Safari)
- [ ] Tablet view (iPad)
- [ ] Mobile view (iPhone, Android)
- [ ] All sections visible
- [ ] Navigation works
- [ ] Contact form works
- [ ] 3D elements load
- [ ] Animations smooth
- [ ] No console errors

---

## 🆘 Quick Troubleshooting

**Port in use?**
```bash
npm run dev -- --port 3000
```

**Build fails?**
```bash
rm -rf node_modules
npm install
npm run build
```

**3D not showing?**
- Update browser
- Enable hardware acceleration

---

## 📚 Documentation

- 📘 **README.md** - Full overview
- 🔧 **SETUP.md** - Detailed setup guide
- 🧩 **COMPONENTS.md** - Component docs
- ⚡ **QUICK-START.md** - This file!

---

## 💡 Pro Tips

1. **Images:** Replace Unsplash URLs with your own
2. **SEO:** Update meta tags in `index.html`
3. **Analytics:** Add Google Analytics code
4. **Forms:** Connect to backend/email service
5. **Performance:** Run Lighthouse audit

---

## 🎉 You're Ready!

Your premium website is now live and ready to impress!

### What's Next?

1. ✨ Customize content
2. 🎨 Add your branding
3. 🚀 Deploy to production
4. 📈 Add analytics
5. 🔗 Share with the world!

---

## 🌟 Features Overview

| Feature | Status | File |
|---------|--------|------|
| Navbar | ✅ | Navbar.tsx |
| 3D Hero | ✅ | Hero.tsx |
| Services | ✅ | Services.tsx |
| Portfolio | ✅ | Projects.tsx |
| About | ✅ | About.tsx |
| Testimonials | ✅ | Testimonials.tsx |
| Contact Form | ✅ | Contact.tsx |
| Footer | ✅ | Footer.tsx |
| Loading Screen | ✅ | LoadingScreen.tsx |

---

## 🔗 Useful Links

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org)
- [Vercel Deploy](https://vercel.com)
- [Netlify Deploy](https://netlify.com)

---

## 💬 Need Help?

Check the full documentation:
- **SETUP.md** for installation issues
- **COMPONENTS.md** for customization
- **README.md** for overview

---

**Built with 💜 by Aether Labs**

*The future of digital innovation*

---

**Time to launch: 5 minutes** ⏱️  
**Customization time: 30 minutes** 🎨  
**Worth: Premium quality** 💎  

Let's build something amazing! 🚀
