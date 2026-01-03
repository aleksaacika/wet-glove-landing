'use client';

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ProductSelector, { ProductVariant } from './components/ProductSelector';
import CheckoutPreview from './components/CheckoutPreview';
import HowItWorks from './components/HowItWorks';
import WhyPetClean from './components/WhyPetClean';

const defaultVariant: ProductVariant = {
  id: 'quad',
  name: '4 pakovanja',
  packs: 4,
  gloves: 24,
  price: 3990,
  originalPrice: 4760,
  badge: 'Najisplativije',
  savings: 770,
};

export default function Home() {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(defaultVariant);
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      
      <section id="product" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Product Selector */}
              <div>
                <ProductSelector
                  selectedVariant={selectedVariant}
                  onVariantChange={setSelectedVariant}
                />
              </div>

              {/* Checkout Preview */}
              <div>
                <CheckoutPreview
                  variant={selectedVariant}
                  quantity={quantity}
                  onQuantityChange={setQuantity}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <WhyPetClean />
      <Footer />
    </main>
  );
}

