# Maison Olfactive

Maison Olfactive একটি premium fragrance e-commerce frontend project। এটি React এবং Vite দিয়ে তৈরি করা হয়েছে এবং একটি luxury perfume brand-এর জন্য responsive, cinematic shopping experience প্রদান করে।

## Project Overview

এই application-এ ব্যবহারকারী fragrance collection দেখতে, product filter ও search করতে, fragrance-এর details এবং scent notes পড়তে এবং size ও quantity নির্বাচন করে cart-এ যোগ করতে পারে। Cart shopping session browser-এর local storage-এ সংরক্ষিত থাকে।

Homepage-এ scroll-controlled WebP frame sequence ব্যবহার করে cinematic video-like experience তৈরি করা হয়েছে। CSS, canvas এবং scroll progress-এর মাধ্যমে frameগুলো animate হয়।

## Key Features

- Luxury fragrance homepage এবং brand story
- Scroll-controlled campaign animation
- Product category এবং fragrance search
- Price ও rating অনুযায়ী sorting
- Featured fragrance এবং related product display
- Product details page
- Top, heart এবং base scent notes
- Size এবং quantity selector
- Persistent shopping cart using `localStorage`
- Cart quantity update এবং item removal
- Complimentary delivery calculation
- Demo checkout and order confirmation
- Responsive navigation and layouts
- Reduced-motion support
- About এবং Contact pages

## Technology Stack

| Technology | Usage |
| --- | --- |
| React 18 | UI components |
| React Router DOM 7 | Page routing |
| Vite 6 | Development server এবং production build |
| Tailwind CSS 3 | Utility-based styling support |
| Custom CSS | Layout, typography এবং visual effects |
| Lucide React | Icons |
| Canvas API | Scroll-based frame animation |
| FFmpeg | MP4 থেকে WebP frame extraction |
| Browser `localStorage` | Cart persistence |

## Pages and Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Hero film, featured fragrances, categories এবং brand story |
| `/shop` | Shop | Search, category filter এবং sorting |
| `/product/:productId` | Product Details | Product gallery, notes, size এবং quantity |
| `/cart` | Cart | Cart items, summary এবং demo checkout |
| `/about` | About | Brand information |
| `/contact` | Contact | Contact page |
| `*` | 404 | Unknown route fallback |

## Project Structure

```text
fregrence/
├── public/
│   ├── frames/          # Scroll animation-এর WebP frame sequences
│   └── videos/          # Source MP4 campaign videos
├── scripts/
│   └── extract-frames.js
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # Cart state and localStorage handling
│   ├── data/            # Products এবং video sequence configuration
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Shared site layout
│   ├── pages/           # Route-level pages
│   ├── App.jsx          # Route configuration
│   ├── index.css        # Global and component styles
│   └── main.jsx         # React application entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18 বা তার নতুন একটি version
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Vite সাধারণত `http://localhost:5173`-এ application serve করবে।

### Production Build

```bash
npm run build
```

Build output `dist/` directory-তে তৈরি হবে।

### Production Preview

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development server চালায় |
| `npm run build` | Production build তৈরি করে |
| `npm run preview` | Build-এর local preview চালায় |
| `npm run frames` | MP4 source video থেকে WebP frames extract করে |

## Frame Animation Setup

Scroll animation ব্যবহারের জন্য FFmpeg প্রয়োজন।

Ubuntu/Debian:

```bash
sudo apt install ffmpeg
```

Source videos:

```text
public/videos/video-1.mp4
public/videos/video-2.mp4
```

Frames generate করতে:

```bash
npm run frames
```

Script video-গুলো থেকে 24 fps WebP frame generate করে এবং নিচের folders-এ সেভ করে:

```text
public/frames/video-1/
public/frames/video-2/
```

Browser missing frame assets-এর জন্য status এবং error message দেখাতে পারে।

## Cart Behavior

Cart-এর items browser-এর `maison-olfactive-cart` key-তে `localStorage`-এ সংরক্ষিত থাকে। একই product এবং size একাধিকবার add করলে quantity merge হয়।

Demo storefront হওয়ায় checkout payment collect করে না। Checkout complete করলে cart clear হয় এবং order confirmation displayed হয়।

## External Assets

Product images Unsplash-এর external URLs ব্যবহার করে। Scroll animation-এর source এবং generated assets project-এর `public/` directory-তে থাকে।
