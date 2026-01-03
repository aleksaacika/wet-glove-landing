'use client';

import Image from 'next/image';

export default function Hero() {
  const scrollToProduct = () => {
    const element = document.getElementById('product');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Očistite vašeg ljubimca za 2 minuta — bez kupanja i nereda
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Vlažne rukavice za brzo i bezbedno čišćenje pasa i mačaka.
            </p>
            
            <button
              onClick={scrollToProduct}
              className="bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl mb-8"
            >
              Poruči odmah
            </button>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <span className="text-primary-600">✓</span>
                <span>Besplatna dostava</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-600">✓</span>
                <span>Plaćanje pouzećem</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-600">✓</span>
                <span>30 dana garancije</span>
              </div>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-md">
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/image/petttoods.jpg"
                    alt="PetClean rukavice za čišćenje pasa"
                    fill
                    className="object-contain rounded-lg"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

