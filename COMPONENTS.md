# 🧩 Component Documentation - Aether Labs

Complete guide to all components, their props, customization options, and usage examples.

---

## 📑 Table of Contents

1. [Navbar](#navbar)
2. [Hero](#hero)
3. [Services](#services)
4. [Projects](#projects)
5. [About](#about)
6. [Testimonials](#testimonials)
7. [Contact](#contact)
8. [Footer](#footer)
9. [LoadingScreen](#loadingscreen)

---

## 1. Navbar

**File:** `src/components/Navbar.tsx`

### Description
Responsive navigation bar with smooth scroll, mobile menu, and glassmorphism effect.

### Features
- ✅ Sticky navigation with scroll detection
- ✅ Smooth scroll to sections
- ✅ Mobile hamburger menu
- ✅ Animated logo
- ✅ Glassmorphism on scroll
- ✅ Hover effects

### Key Props/Config
```tsx
const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];
```

### Customization

**Add/Remove Nav Items:**
```tsx
// Add new item
{ name: 'Blog', href: '#blog' }

// Remove item
// Simply delete the object from array
```

**Change Scroll Threshold:**
```tsx
// Line ~15
setIsScrolled(window.scrollY > 50); // Change 50 to your value
```

**Logo Customization:**
```tsx
<Sparkles className="w-8 h-8 text-indigo-500" /> // Change icon
<span className="gradient-text">Your Brand</span> // Change text
```

---

## 2. Hero

**File:** `src/components/Hero.tsx`

### Description
Immersive hero section with 3D animated sphere, particles, and dynamic content.

### Features
- ✅ Interactive 3D sphere (Three.js)
- ✅ Floating particle system
- ✅ Auto-rotating camera
- ✅ Gradient overlay
- ✅ Staggered animations
- ✅ CTA buttons
- ✅ Scroll indicator

### 3D Components

**AnimatedSphere:**
```tsx
<MeshDistortMaterial
  color="#6366f1"      // Sphere color
  distort={0.4}        // Distortion amount (0-1)
  speed={2}            // Animation speed
  roughness={0.2}      // Surface roughness (0-1)
  metalness={0.8}      // Metallic look (0-1)
/>
```

**Particles:**
```tsx
const count = 100; // Number of particles
// Adjust for performance
```

### Customization

**Change Headline:**
```tsx
<h1>
  Your Headline
  <br />
  <span className="gradient-text">Your Gradient Text</span>
</h1>
```

**Update CTA Buttons:**
```tsx
<button onClick={yourFunction}>
  Your Button Text
  <YourIcon />
</button>
```

**Modify Feature Cards:**
```tsx
[
  { icon: YourIcon, title: 'Title', desc: 'Description' },
  // Add more...
]
```

### Performance Tuning

**Reduce sphere complexity:**
```tsx
<Sphere args={[1, 50, 50]} /> // Lower numbers = better performance
```

**Fewer particles:**
```tsx
const count = 50; // Reduce from 100
```

---

## 3. Services

**File:** `src/components/Services.tsx`

### Description
Grid of service cards with hover effects and animations.

### Features
- ✅ 6 service cards
- ✅ Unique gradient per service
- ✅ Icon integration
- ✅ Hover animations
- ✅ Scroll-based reveal
- ✅ Feature lists

### Service Object Structure
```tsx
{
  icon: ComponentIcon,           // Lucide icon
  title: 'Service Title',
  description: 'Service description text',
  features: ['Feature 1', 'Feature 2', 'Feature 3'],
  gradient: 'from-color to-color',
}
```

### Customization

**Add New Service:**
```tsx
{
  icon: Database,
  title: 'Database Management',
  description: 'Scalable database solutions',
  features: ['SQL', 'NoSQL', 'Data Migration'],
  gradient: 'from-yellow-500 to-orange-500',
},
```

**Change Grid Layout:**
```tsx
// 4 columns on large screens
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
```

**Adjust Hover Effect:**
```tsx
whileHover={{ y: -10, scale: 1.02 }} // Change values
```

### Available Gradients
```
from-indigo-500 to-purple-500
from-purple-500 to-pink-500
from-pink-500 to-red-500
from-cyan-500 to-blue-500
from-blue-500 to-indigo-500
from-green-500 to-emerald-500
from-yellow-500 to-orange-500
```

---

## 4. Projects

**File:** `src/components/Projects.tsx`

### Description
Filterable portfolio grid with category-based filtering and smooth transitions.

### Features
- ✅ Category filtering
- ✅ Smooth transitions
- ✅ Image hover effects
- ✅ Project cards
- ✅ Tag system
- ✅ Animated layout

### Project Object Structure
```tsx
{
  title: 'Project Name',
  category: 'Category',        // Must match filter categories
  description: 'Project description',
  image: 'image-url',
  tags: ['Tech1', 'Tech2', 'Tech3'],
  gradient: 'from-color to-color',
}
```

### Customization

**Add Project:**
```tsx
{
  title: 'New Project',
  category: 'Web App',
  description: 'Amazing project description',
  image: 'https://images.unsplash.com/photo-xxx',
  tags: ['React', 'Node.js', 'MongoDB'],
  gradient: 'from-indigo-500 to-purple-500',
},
```

**Add Category:**
```tsx
const categories = ['All', 'AI/ML', 'Web App', 'Design', 'Automation', 'Your New Category'];
```

**Local Images:**
```tsx
// Put images in public/images/
image: '/images/project1.jpg',
```

**Change Grid Columns:**
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
// Adjust numbers for different layouts
```

---

## 5. About

**File:** `src/components/About.tsx`

### Description
Company story with stats, timeline, and mission/vision cards.

### Features
- ✅ Statistics grid
- ✅ Animated timeline
- ✅ Company narrative
- ✅ Mission & vision cards
- ✅ Scroll animations

### Stats Object
```tsx
{ 
  icon: ComponentIcon, 
  value: '150+', 
  label: 'Projects Completed' 
}
```

### Timeline Object
```tsx
{
  year: '2024',
  title: 'Milestone Title',
  description: 'What happened this year',
}
```

### Customization

**Update Stats:**
```tsx
{ icon: Trophy, value: '50+', label: 'Awards Won' },
```

**Add Timeline Event:**
```tsx
{
  year: '2025',
  title: 'Global Launch',
  description: 'Expanded to 20 countries',
},
```

**Change Company Description:**
```tsx
<p className="text-gray-400 mb-4">
  Your company story here...
</p>
```

---

## 6. Testimonials

**File:** `src/components/Testimonials.tsx`

### Description
Auto-sliding carousel showcasing client testimonials.

### Features
- ✅ Auto-rotation (5 seconds)
- ✅ Manual navigation
- ✅ Smooth transitions
- ✅ Rating stars
- ✅ Client photos
- ✅ Dot indicators

### Testimonial Object
```tsx
{
  name: 'Client Name',
  role: 'Job Title, Company',
  image: 'profile-image-url',
  content: 'Testimonial text...',
  rating: 5,
}
```

### Customization

**Add Testimonial:**
```tsx
{
  name: 'John Smith',
  role: 'CEO, TechCorp',
  image: 'https://images.unsplash.com/photo-xxx',
  content: 'Amazing experience working with them!',
  rating: 5,
},
```

**Change Auto-Rotate Speed:**
```tsx
// Line ~41
const timer = setInterval(nextTestimonial, 5000); // 5000ms = 5 seconds
```

**Disable Auto-Rotate:**
```tsx
// Comment out or remove the useEffect with setInterval
```

**Change Transition Speed:**
```tsx
transition={{
  x: { type: 'spring', stiffness: 300, damping: 30 },
  opacity: { duration: 0.2 }, // Adjust duration
}}
```

---

## 7. Contact

**File:** `src/components/Contact.tsx`

### Description
Contact form with validation and contact information cards.

### Features
- ✅ Form validation (react-hook-form)
- ✅ Email validation
- ✅ Required fields
- ✅ Success state
- ✅ Contact info cards
- ✅ Responsive layout

### Form Fields
- Name (required)
- Email (required, validated)
- Company (optional)
- Message (required)

### Customization

**Add Form Field:**
```tsx
<div>
  <label htmlFor="phone" className="block text-sm font-medium mb-2">
    Phone Number
  </label>
  <input
    {...register('phone', { 
      required: 'Phone is required',
      pattern: {
        value: /^[0-9]{10}$/,
        message: 'Invalid phone number'
      }
    })}
    type="tel"
    id="phone"
    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg"
  />
  {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
</div>
```

**Update Contact Info:**
```tsx
{
  icon: Phone,
  title: 'Phone',
  content: '+1 (555) 123-4567',
  link: 'tel:+15551234567',
},
```

**Connect to Backend:**
```tsx
const onSubmit = async (data: FormData) => {
  try {
    const response = await fetch('your-api-endpoint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (response.ok) {
      setIsSubmitted(true);
      reset();
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

**Success Message Duration:**
```tsx
setTimeout(() => setIsSubmitted(false), 5000); // 5 seconds
```

---

## 8. Footer

**File:** `src/components/Footer.tsx`

### Description
Comprehensive footer with links, newsletter, and social media.

### Features
- ✅ Multi-column layout
- ✅ Link sections
- ✅ Social media icons
- ✅ Newsletter signup
- ✅ Copyright info
- ✅ Responsive design

### Link Sections
```tsx
const footerLinks = {
  'Section Name': ['Link 1', 'Link 2', 'Link 3'],
};
```

### Customization

**Add Section:**
```tsx
const footerLinks = {
  Company: ['About', 'Careers'],
  Products: ['Product 1', 'Product 2', 'Product 3'],
  // Your new section
  Support: ['Help Center', 'FAQ', 'Contact'],
};
```

**Update Social Links:**
```tsx
const socialLinks = [
  { icon: YourIcon, href: 'your-url', label: 'Platform' },
];
```

**Newsletter Integration:**
```tsx
// Connect to email service
<form onSubmit={handleNewsletterSubmit}>
  <input type="email" {...} />
  <button type="submit">Subscribe</button>
</form>
```

---

## 9. LoadingScreen

**File:** `src/components/LoadingScreen.tsx`

### Description
Initial loading screen with animated logo and progress bar.

### Features
- ✅ Animated logo
- ✅ Progress bar
- ✅ Smooth fade out
- ✅ Background effects

### Customization

**Change Duration:**
```tsx
// In App.tsx
const timer = setTimeout(() => {
  setIsLoading(false);
}, 2500); // Change milliseconds
```

**Update Logo:**
```tsx
<YourLogo className="w-20 h-20 mx-auto text-indigo-500" />
```

**Change Loading Text:**
```tsx
<p className="text-gray-400">
  Your loading message...
</p>
```

**Progress Bar Style:**
```tsx
<motion.div
  initial={{ width: 0 }}
  animate={{ width: '100%' }}
  transition={{ duration: 2, ease: 'easeInOut' }} // Adjust timing
  className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500"
/>
```

---

## 🎨 Common Customization Patterns

### Changing Colors Globally

**Update CSS Variables:**
```css
/* src/index.css */
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
  --color-accent: #your-color;
}
```

### Adding New Icons

**Install Lucide Icons:**
Already included! Browse at: https://lucide.dev/icons

**Import and Use:**
```tsx
import { IconName } from 'lucide-react';

<IconName className="w-6 h-6 text-indigo-500" />
```

### Animation Timing

**Stagger Children:**
```tsx
transition={{
  staggerChildren: 0.1, // Delay between children
  delayChildren: 0.3,   // Initial delay
}}
```

**Individual Elements:**
```tsx
transition={{ 
  delay: 0.5,      // Start delay
  duration: 1,     // Animation duration
  ease: 'easeOut'  // Easing function
}}
```

### Scroll Animations

**Intersection Observer:**
```tsx
const [ref, inView] = useInView({
  triggerOnce: true,  // Animate only once
  threshold: 0.1,     // 10% visible to trigger
});

<motion.div
  ref={ref}
  animate={inView ? 'visible' : 'hidden'}
/>
```

---

## 🔧 Utility Functions

### Scroll to Section
```tsx
const scrollToSection = (id: string) => {
  const element = document.querySelector(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
```

### Class Name Utility
```tsx
import { cn } from './utils/cn';

className={cn(
  'base-classes',
  condition && 'conditional-classes'
)}
```

---

## 📱 Responsive Breakpoints

Tailwind CSS breakpoints used:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Example:
```tsx
className="text-sm md:text-base lg:text-lg"
// Small on mobile, base on tablet, large on desktop
```

---

## 🎭 Animation Variants

### Fade In Up
```tsx
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};
```

### Scale
```tsx
const scale = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 }
};
```

### Slide In
```tsx
const slideIn = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1 }
};
```

---

## 🐛 Common Issues & Solutions

### Component Not Rendering
- Check imports
- Verify component is in App.tsx
- Check for TypeScript errors

### Animations Not Working
- Ensure framer-motion is installed
- Check variant names match
- Verify initial/animate props are set

### 3D Not Showing
- Check WebGL support
- Update browser
- Check console for errors

---

## 📚 Additional Resources

- [Framer Motion API](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Lucide Icons](https://lucide.dev)

---

**Happy Customizing! 🎨**
