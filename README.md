# PetClean - E-commerce Landing Page

A modern, conversion-focused single-product e-commerce landing page for PetClean washless cleaning gloves for dogs and cats.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Mobile-first design**

## Features

- Clean, minimalist design with light theme
- Product variant selector (1 pack or 4 packs)
- Checkout preview section
- How it works section
- Benefits showcase
- Customer reviews
- Cash on delivery payment (no card payments)
- Backend-ready order submission structure

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. **IMPORTANT: Add your product image:**
   - Place your PetClean product image as `product-image.jpg` in the `public/` directory
   - Recommended: Square aspect ratio (e.g., 800x800px or larger)
   - The image will be displayed in the hero section
   - If the image is missing, you'll see a broken image placeholder - just add your image file

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Sticky navigation header
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── Hero.tsx            # Hero section with product image
│   │   ├── ProductSelector.tsx # Product variant selector
│   │   ├── CheckoutPreview.tsx # Order summary and checkout
│   │   ├── HowItWorks.tsx      # 3-step process
│   │   ├── WhyPetClean.tsx     # Benefits grid
│   │   └── Reviews.tsx         # Customer testimonials
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page
├── public/                     # Static assets (place product image here)
└── package.json
```

## Customization

### Product Variants

Edit the variants in `app/components/ProductSelector.tsx`:

```typescript
const variants: ProductVariant[] = [
  {
    id: 'single',
    name: '1 pakovanje',
    packs: 1,
    gloves: 6,
    price: 1190,
  },
  // ...
];
```

### Colors

Customize colors in `tailwind.config.ts` under the `theme.extend.colors` section.

### Order Submission

The order submission logic is in `app/components/CheckoutPreview.tsx`. Currently, it shows an alert. To integrate with your backend:

1. Create an API route in `app/api/orders/route.ts`
2. Update the `handleSubmit` function in `CheckoutPreview.tsx` to collect customer info and POST to your API

## Build for Production

```bash
npm run build
npm start
```

## Design Notes

- Light theme with soft green/blue accents
- Mobile-first responsive design
- Large, clear typography
- Smooth scrolling navigation
- Trust-building elements (guarantees, delivery info)
- Serbian language (Cyrillic/Latin mix)

## License

Private project for PetClean brand.

