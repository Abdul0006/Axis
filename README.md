# Governance Axis Website

Welcome to the official website for Governance Axis - a development consulting firm that specializes in designing and implementing locally-led solutions with global standards for lasting impact.

## About Governance Axis

Governance Axis is dedicated to creating meaningful change through innovative governance solutions. Our approach combines deep local understanding with global best practices to deliver sustainable impact.

We focus on:
- Governance and institutional strengthening
- Capacity building and development
- Policy research and implementation
- Democratic accountability initiatives

## Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom component library with Lucide React icons
- **Animations**: Framer Motion
- **Theme Management**: next-themes for dark/light mode

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── about/           # About page
│   ├── blogs/           # Blogs page
│   ├── contact/        # Contact page
│   ├── projects/        # Projects page
│   ├── team/            # Team page
│   ├── favicon.ico
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout with theme provider
│   └── page.tsx         # Home page
├── components/          # Reusable UI components
│   ├── ui/              # Base UI components (button, card, etc.)
│   ├── animate-page-wrapper.tsx
│   ├── approach.tsx
│   ├── blog-card.tsx
│   ├── contact-form.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── json-ld.tsx
│   ├── latest-blogs.tsx
│   ├── navbar.tsx
│   ├── our-partners.tsx
│   ├── project-card.tsx
│   ├── satisfied-clients.tsx
│   ├── service-card.tsx
│   ├── services.tsx
│   ├── team-member-card.tsx
│   ├── theme-provider-wrapper.tsx
│   ├── theme-provider.tsx
│   ├── theme-toggle.tsx
│   └── why-us.tsx
├── lib/                 # Utility functions
└── types/               # TypeScript type definitions
```

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## Deployment

### GitHub Setup

To initialize the repository and push to GitHub:

1. Make sure you have git installed and configured
2. Run the initialization script:
   - On Windows: `init-and-push.ps1`
   - On macOS/Linux: `init-and-push.sh`

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Vercel Deployment

This project is optimized for deployment on Vercel:

1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "New Project"
4. Import your GitHub repository
5. Configure the project with default settings
6. Deploy!

## Development Conventions

### File Structure
- Components are organized in the `src/components/` directory
- Pages are structured using the Next.js App Router in `src/app/`
- Reusable utilities are placed in `src/lib/`
- Context providers manage state in `src/context/`

### Styling
- Tailwind CSS is used for styling with custom configuration
- Global styles are defined in `src/app/globals.css`
- CSS variables and custom classes follow consistent naming

### TypeScript
- Strict TypeScript configuration is enforced
- Type definitions for global variables are properly handled
- Component props are typed using interfaces

### Component Organization
- Components are organized by feature in subdirectories within `src/components/`
- Reusable UI elements are kept in the main `src/components/` directory
- Page-specific components are kept in their respective directories

## Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint to check for code issues

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)