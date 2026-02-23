# SCHINX STUDIOS — Creative Agency Website

A bold creative studio website built with Next.js 14, Tailwind CSS, and Framer Motion, featuring a newspaper + grunge + pop aesthetic with scroll-based page transitions.

## Features

- 🎨 **Newspaper + Grunge + Pop Aesthetic** - Bold typography, rough textures, high contrast
- 🔄 **Scroll-Based Page Transitions** - Pages slide over each other when you scroll to the end
- 🎭 **Smooth Framer Motion Animations** - Spring-based page transitions and micro-interactions
- 📱 **Fully Responsive Design** - Optimized for all screen sizes
- 🚀 **Built with Next.js 14 App Router** - Modern React framework
- 💅 **Styled with Tailwind CSS** - Utility-first styling
- 🔤 **TypeScript Support** - Type-safe development
- 🖼️ **No Traditional Navigation** - Pure scroll-driven experience

## Design System

### Color Palette
- **Background:** #0D0D0D (pure black)
- **Panel:** #1A1A1A (dark gray)
- **Border:** #2D2D2D (medium gray)
- **Text:** #F5F5F5 (off-white)
- **Muted:** #999999 (muted gray)
- **Orange:** #FF6B35 (vibrant orange - primary accent)
- **Green:** #00EB88 (electric green - secondary accent)
- **Highlight:** #FFF952 (bright yellow)

### Typography
- **Headlines:** Impact, Arial Black (bold, condensed, uppercase)
- **Body:** Courier New, monospace (newspaper feel)
- **Style:** Heavy weights, tight leading, uppercase emphasis

### Components
- **TopStatusBar** - Orange-bordered status strip with logo
- **FooterStatus** - Green-bordered footer with tagline
- **Hero** - Massive headline with animated text shadows
- **FeaturedProject** - Chunky bordered project showcase with shadow boxes
- **ProjectGrid** - Rotated cards with halftone hover effects
- **PageSlider** - Scroll-based page transition system
- **ScrollIndicator** - Animated arrows showing scroll direction
- **PageCounter** - Minimalist page indicator (desktop only)
- **ScanlineOverlay** - Grunge texture overlay

## Navigation

**This site uses scroll-based navigation instead of traditional clicking:**
- **Scroll down** to the bottom of a page → slides to the next page
- **Scroll up** to the top of a page → slides to the previous page
- Animated indicators show available scroll directions
- Page counter on the left shows current page (1/4, 2/4, etc.)

## Pages

- `/` - Home page: "BREAKING BOUNDARIES" with featured project
- `/work` - Portfolio: "THE PORTFOLIO" with project grid
- `/about` - About: "WHO WE ARE" with team and stats
- `/contact` - Contact form and information

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── work/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── FeaturedProject.tsx
│   ├── FooterStatus.tsx
│   ├── Hero.tsx
│   ├── NavBar.tsx
│   ├── ProjectGrid.tsx
│   ├── ScanlineOverlay.tsx
│   └── TopStatusBar.tsx
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

### Changing Colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --bg: #1E1C1A;
  --panel: #2A2724;
  --border: #3A3531;
  --text: #EDE6DB;
  --muted: #B8B0A5;
  --accent: #C65A1E;
  --accent2: #5F7F68;
}
```

### Modifying Navigation
Update the `navItems` array in `components/NavBar.tsx`:
```typescript
const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'WORK', href: '/work' },
  // Add more items...
];
```

### Adding Projects
Edit the `projects` array in `app/work/page.tsx`:
```typescript
const projects = [
  {
    id: 'project-slug',
    title: 'Project Name',
    category: 'Category',
    year: '2026',
  },
  // Add more projects...
];
```

## Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Technologies

- [Next.js 14](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## License

MIT
