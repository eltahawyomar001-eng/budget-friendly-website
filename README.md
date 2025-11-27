# Budget-Friendly Website Template

A clean, fast, and low-cost website template built for small businesses and startups. Designed to be simple to maintain, optimized for performance, and easy to deploy.

## Tech Stack

- **Next.js 15** (App Router) - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **No heavy UI libraries** - Performance first approach

## Features

- **SEO Optimized** - Proper meta tags, semantic HTML, and fast loading
- **Fully Responsive** - Mobile-first design that works on all devices
- **Subtle Animations** - CSS-only animations for smooth UX
- **Clean Code** - Well-commented, readable, and maintainable
- **Growth Ready** - API, CMS, and SEO ready architecture

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main landing page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Site footer
│   ├── index.ts         # Component exports
│   └── sections/
│       ├── Hero.tsx     # Hero section
│       ├── About.tsx    # About/Why Us section
│       ├── Services.tsx # Services cards
│       ├── Process.tsx  # Process timeline
│       ├── Growth.tsx   # Growth-ready section
│       ├── Contact.tsx  # Contact form
│       └── index.ts     # Section exports
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

### Vercel (Recommended)

The easiest way to deploy this website:

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will detect Next.js and configure everything automatically
4. Your site will be live in minutes

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Deploy

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: { ... },    // Main brand color (blue by default)
  secondary: { ... },  // Neutral colors for text/backgrounds
}
```

### Content

- **Hero**: Edit `src/components/sections/Hero.tsx`
- **About**: Edit `src/components/sections/About.tsx`
- **Services**: Edit `src/components/sections/Services.tsx`
- **Process**: Edit `src/components/sections/Process.tsx`
- **Growth**: Edit `src/components/sections/Growth.tsx`
- **Contact**: Edit `src/components/sections/Contact.tsx`

### Metadata

Update SEO metadata in `src/app/layout.tsx`.

## Extending the Website

### Adding a CMS

This template is ready for CMS integration:
- Contentful
- Sanity
- Strapi
- WordPress (headless)

### Adding API Routes

Create API routes in `src/app/api/` directory.

### Adding More Pages

Create new pages in `src/app/[page-name]/page.tsx`.

## Performance Tips

1. Images are optimized with Next.js Image component
2. Fonts use `next/font` for optimal loading
3. CSS is purged in production
4. No heavy JavaScript libraries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your projects.

---

Built with ❤️ for small businesses and startups.
