'use client';

import { useState } from 'react';

export type ProductVariant = {
  id: string;
  name: string;
  packs: number;
  gloves: number;
  price: number;
  originalPrice?: number;
  badge?: string;
  savings?: number;
};

const variants: ProductVariant[] = [
  {
    id: 'single',
    name: '1 pakovanje',
    packs: 1,
    gloves: 6,
    price: 1190,
  },
  {
    id: 'quad',
    name: '4 pakovanja',
    packs: 4,
    gloves: 24,
    price: 3990,
    originalPrice: 4760,
    badge: 'Najisplativije',
    savings: 770,
  },
];

export default function ProductSelector({
  selectedVariant,
  onVariantChange,
}: {
  selectedVariant: ProductVariant;
  onVariantChange: (variant: ProductVariant) => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Izaberite pakovanje
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onVariantChange(variant)}
            className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
              selectedVariant.id === variant.id
                ? 'border-primary-600 bg-primary-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
            }`}
          >
            {variant.badge && selectedVariant.id === variant.id && (
              <span className="absolute top-4 right-4 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {variant.badge}
              </span>
            )}
            
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {variant.name}
              </h3>
              <p className="text-gray-600">
                {variant.gloves} rukavica
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">
                {variant.price.toLocaleString('sr-RS')} RSD
              </span>
              {variant.originalPrice && selectedVariant.id === variant.id && (
                <span className="text-lg text-gray-400 line-through">
                  {variant.originalPrice.toLocaleString('sr-RS')} RSD
                </span>
              )}
            </div>

            {variant.savings && selectedVariant.id === variant.id && (
              <p className="mt-3 text-sm font-semibold text-primary-600">
                Ušteda {variant.savings.toLocaleString('sr-RS')} RSD
              </p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

