# Summit Ridge Roofing

Responsive roofing company website built with React, Vite, and Tailwind CSS. This project presents a polished, conversion-focused website for a fictional Denver roofing contractor.

![Summit Ridge Roofing project preview](public/og.png)

## Features

- Responsive layouts for mobile, tablet, and desktop screens
- Dedicated pages for services, individual service details, projects, company information, contact, privacy, and not-found states
- Accessible desktop navigation, service dropdown, mobile drawer, accordions, and form controls
- Filterable roofing project gallery
- Front-end contact form validation with loading, error, and simulated success states
- Subtle Framer Motion transitions with reduced-motion support
- Local business structured data, Open Graph metadata, `robots.txt`, and `sitemap.xml`
- Vercel-ready client-side routing configuration

## Technology

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

## Getting Started

### Requirements

- Node.js 22 or newer
- npm

### Installation

```bash
git clone https://github.com/Alisson7-dev/summit-ridge-roofing-demo.git
cd summit-ridge-roofing-demo
npm install
```

### Local Development

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Available Commands

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Create an optimized production build |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
summit-ridge-roofing-demo/
├── public/              Static assets, social preview, robots, and sitemap
├── src/
│   ├── App.tsx          Pages, shared UI components, and route rendering
│   ├── data.ts          Services, projects, testimonials, FAQs, and site data
│   ├── index.css        Global design system and responsive styling
│   └── main.tsx         React and React Router entry point
├── index.html           Document metadata and application shell
├── vercel.json          SPA rewrite configuration for Vercel
└── vite.config.ts       Vite configuration
```

## Demo Notice

**Summit Ridge Roofing is a fictional business created exclusively for portfolio demonstration purposes.**

The company name, customer testimonials, project details, contact information, addresses, and business claims shown in this website are fictional. This site was created as a portfolio demonstration and does not represent an operating roofing contractor.

## Contact Form

The contact form is a front-end demonstration. It validates user input and simulates a successful submission locally without transmitting or storing information.
