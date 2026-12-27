# SVL Soluciones

Corporate website for **SVL Soluciones — Ingeniería Integral y Documentación Técnica**, specializing in engineering solutions, BIM modeling, CAD documentation, and the digitalization of industrial facilities.

**Production:** [svlsoluciones.com.ar](https://svlsoluciones.com.ar)
**Development preview:** [svl-soluciones.pages.dev](https://svl-soluciones.pages.dev/)

## Overview

A modern, responsive, and interactive website designed to showcase the company's engineering services, technical capabilities, and projects.

## Tech Stack

| Technology          | Purpose                       |
| ------------------- | ----------------------------- |
| React               | User interface                |
| TypeScript          | Static typing                 |
| Vite                | Development and build tooling |
| Tailwind CSS        | Styling and responsive design |
| GSAP                | Advanced animations           |
| @gsap/react         | GSAP integration with React   |
| Tailwind Animations | Utility-based animations      |
| React Compiler      | Automatic React optimization  |
| Biome               | Formatting and linting        |

**Package manager:** pnpm

## Features

- Responsive layouts across desktop, tablet, and mobile devices.
- Interactive CAD and BIM service cards.
- Custom 3D tilt and glow effects.
- Animated navigation and dynamic hero descriptions.
- GSAP-powered animations.
- Optimized multimedia assets.
- Contact form with input validation.
- Input-aware interfaces and hover-independent layouts.
- Reduced-motion support for selected animations.
- Reusable React components and custom hooks.

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd svl-soluciones
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The website will be available at `http://localhost:5173` by default.

## Production Build

Generate an optimized production build:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

The generated files are stored in the `dist/` directory.

## Accessibility

The website adapts its layout and interactive elements according to both viewport dimensions and input capabilities.

A custom `no-hover` Tailwind CSS variant provides alternative layouts for devices without hover support, ensuring that essential information remains accessible without relying on mouse interactions.

Selected animations also respect the user's reduced-motion preferences.

## Deployment

The website is hosted on Hostinger and accessible through the official SVL Soluciones domain.

## License

Copyright © 2026 SVL Soluciones. All rights reserved.

This repository is publicly available for portfolio and
demonstration purposes. No license is granted to reproduce,
modify, or redistribute its contents.
