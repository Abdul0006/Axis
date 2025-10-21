# Governance Axis - Next.js 15 Consulting Website

## Project Overview

This is a modern, responsive website for Governance Axis, a development consulting firm that specializes in designing and implementing locally-led solutions with global standards for lasting impact. The website is built with Next.js 15 using the App Router, Tailwind CSS v4, and Framer Motion for animations.

## Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom component library with Lucide React icons
- **Animations**: Framer Motion
- **Theme Management**: next-themes for dark/light mode
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── about/           # About page
│   ├── blogs/          # Blogs page
│   ├── contact/        # Contact page
│   ├── projects/       # Projects page
│   ├── favicon.ico
│   ├── layout.tsx      # Root layout with theme provider
│   └── page.tsx        # Home page
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (button, card, etc.)
│   ├── animate-page-wrapper.tsx
│   ├── approach.tsx
│   ├── blog-card.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── json-ld.tsx
│   ├── navbar.tsx
│   ├── project-card.tsx
│   ├── services.tsx
│   ├── service-card.tsx
│   ├── theme-provider.tsx
│   ├── theme-provider-wrapper.tsx
│   ├── theme-toggle.tsx
│   └── why-us.tsx
├── lib/                # Utility functions
└── types/              # TypeScript type definitions
```

## Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create a production build:
```bash
npm run build
```

To start the production server:
```bash
npm run start
```

### Deployment

The website is designed for deployment on Vercel, which provides seamless integration with Next.js. Simply connect your GitHub repository to Vercel for automatic deployments on every push to the main branch.

## Styling and Theming

The website uses Tailwind CSS v4 with a custom color palette focused on dark green as the primary color. The theme system supports both light and dark modes, with automatic detection of the user's system preference.

### Color Palette

- Primary: Dark Green (#0f5132)
- Secondary: Grey (#6c757d)
- Background: White (#ffffff) / Dark (#121212)
- Text: Dark Grey/Black (#212529) / Light (#f0f0f0)

## Components

### UI Components

Base UI components are located in `src/components/ui/` and include:
- Button
- Card
- And other primitive components

These components follow accessibility standards and are styled consistently with the project's design system.

### Layout Components

Higher-level components that make up the page structure:
- Navbar: Responsive navigation with mobile menu
- Hero: Animated hero section with call-to-action
- Services: Grid of service offerings
- Approach: Methodology highlights
- WhyUs: Value proposition
- Footer: Site-wide footer with contact information

## Pages

1. **Home** (`/`): Main landing page with hero section and key offerings
2. **About** (`/about`): Company information and mission statement
3. **Blogs** (`/blogs`): Collection of blog posts
4. **Projects** (`/projects`): Portfolio of completed projects
5. **Contact** (`/contact`): Contact form and company information
6. **Team** (`/team`): Information about team members (added recently)

## Animations

Framer Motion is used throughout the site for:
- Page transitions
- Element entrance animations
- Interactive hover effects
- Staggered animations for lists

## SEO and Metadata

Each page includes proper SEO metadata through Next.js's Metadata API. Structured data (JSON-LD) is implemented for key pages to enhance search engine visibility.

## Responsive Design

The website is fully responsive and mobile-friendly, with breakpoints for:
- Mobile (default)
- Tablet (sm)
- Desktop (md)
- Large Desktop (lg)
- Extra Large Desktop (xl)
- 2XL Desktop (2xl)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is proprietary and confidential. All rights reserved.