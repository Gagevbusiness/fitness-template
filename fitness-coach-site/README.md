# West Coast Manny - Fitness Coaching Website

A modern, high-converting fitness coaching website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. This project recreates the Framer site at westcoastmanny.com with pixel-perfect design and smooth animations.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling with custom design tokens
- **Framer Motion** for smooth, professional animations
- **Responsive Design** - Mobile-first approach
- **Custom Animations**:
  - Golden button glow (GlowLoopSmooth)
  - Cyan button breathing glow (CyanButtonGlow)
  - Fade pulse effect (FadePulse)
  - Pulsating icon glow (PulsatingGlow)

## 📦 Project Structure

```
fitness-coach-site/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles & Tailwind config
├── components/
│   ├── Button.tsx          # Reusable button with glow animations
│   ├── HeroSection.tsx     # Hero section with main CTA
│   ├── TransformationSection.tsx  # Before/After transformations
│   ├── ApproachSection.tsx        # How the program works
│   ├── TestimonialsSection.tsx    # Client testimonials
│   ├── WhoItsForSection.tsx       # Target audience section
│   ├── PricingSection.tsx         # Pricing/offer section
│   └── Footer.tsx                 # Footer component
├── lib/
│   └── animations.ts       # Framer Motion animation utilities
└── public/                 # Static assets
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd fitness-coach-site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Colors

Edit the color scheme in `app/globals.css`:

```css
:root {
  --background: #0a0a0a;      /* Dark background */
  --foreground: #ededed;       /* Light text */
  --golden: #e3b92d;          /* Primary CTA color */
  --cyan: #00d9ff;            /* Secondary accent */
  --dark-card: #1a1a1a;       /* Card backgrounds */
}
```

### Animations

Modify animations in `lib/animations.ts`. Each animation is exported as a reusable Framer Motion variant:

- `glowLoopSmooth` - Golden button glow
- `cyanButtonGlow` - Cyan button glow
- `fadePulse` - Opacity pulse
- `pulsatingGlow` - Icon glow with scale

### Content

Update content in each component file:
- Hero headline: `components/HeroSection.tsx`
- Testimonials: `components/TestimonialsSection.tsx`
- Pricing: `components/PricingSection.tsx`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** to link your project

### Alternative: Deploy via GitHub

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Components

### Button Component
Reusable button with golden or cyan glow animations:
```tsx
<Button variant="golden" size="lg" href="#book-call">
  Book Your Call
</Button>
```

### Animation Utilities
Import animations in any component:
```tsx
import { glowLoopSmooth, fadeIn } from "@/lib/animations";
```

## 🔧 Editing in Cursor

This project is optimized for Cursor IDE:

1. **Open the project:**
   ```bash
   cursor fitness-coach-site
   ```

2. **Start the dev server** (Terminal in Cursor):
   ```bash
   npm run dev
   ```

3. **Edit components** - Changes hot-reload instantly

4. **AI assistance** - Use Cursor's AI to modify components

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

All sections adapt gracefully to different screen sizes.

## ⚡ Performance

- Server-side rendering with Next.js App Router
- Optimized fonts with next/font
- Lazy loading for images
- Minimal client-side JavaScript
- Automatic code splitting

## 🤝 Contributing

Feel free to customize and extend this project for your needs.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Ready to edit?** Open the project in Cursor and start customizing!
