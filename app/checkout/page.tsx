'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ProductVariant } from '../components/ProductSelector';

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

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const variantId = searchParams.get('variant') || 'quad';
  const quantityParam = searchParams.get('quantity');
  const quantity = quantityParam ? parseInt(quantityParam, 10) : 1;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; submit?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const variant = variants.find((v) => v.id === variantId);
    if (variant) {
      setSelectedVariant(variant);
    } else {
      // Redirect to home if invalid variant
      router.push('/');
    }
  }, [variantId, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { name?: string; phone?: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Ime i prezime je obavezno';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon je obavezan';
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = 'Unesite validan broj telefona';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !selectedVariant) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit order to API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          variant: selectedVariant,
          quantity: quantity,
          customer: formData,
        }),
      });

      if (response.ok) {
        router.push('/thank-you');
      } else {
        setErrors({ submit: 'Došlo je do greške. Molimo pokušajte ponovo.' });
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      setErrors({ submit: 'Došlo je do greške. Molimo pokušajte ponovo.' });
      setIsSubmitting(false);
    }
  };

  if (!selectedVariant || quantity < 1) {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p>Učitavanje...</p>
        </div>
        <Footer />
      </main>
    );
  }

  const totalPrice = selectedVariant.price * quantity;

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Unesite podatke za dostavu
          </h1>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* LEFT SIDE - FORM */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-900 mb-2"
                    >
                      Ime i prezime <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Marko Petrović"
                      required
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-900 mb-2"
                    >
                      Telefon <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="+381 64 123 4567"
                      required
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block text-sm font-semibold text-gray-900 mb-2"
                    >
                      Adresa
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Ulica i broj"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-semibold text-gray-900 mb-2"
                    >
                      Grad
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Beograd"
                    />
                  </div>

                  {errors.submit && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-sm text-red-600">{errors.submit}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary-600 text-white py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Šalje se...' : 'Potvrdi porudžbinu'}
                  </button>
                </form>
              </div>

              {/* RIGHT SIDE - ORDER SUMMARY */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg h-fit">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Pregled porudžbine
                </h2>

                <div className="space-y-4">
                  <div className="pb-4 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">PetClean Rukavice</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedVariant.name} ({selectedVariant.gloves} rukavica)
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Količina: {quantity}
                    </p>
                    {quantity > 1 && (
                      <p className="text-sm text-gray-600 mt-1">
                        Ukupno: {selectedVariant.gloves * quantity} rukavica
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Cena po pakovanju:</span>
                    <span className="font-semibold">
                      {selectedVariant.price.toLocaleString('sr-RS')} RSD
                    </span>
                  </div>

                  {quantity > 1 && (
                    <div className="flex justify-between text-gray-700">
                      <span>Količina:</span>
                      <span className="font-semibold">
                        {quantity} × {selectedVariant.price.toLocaleString('sr-RS')} RSD
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-700">
                    <span>Dostava:</span>
                    <span className="font-semibold text-primary-600">Besplatna</span>
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Plaćanje:</span>
                    <span className="font-semibold">Pouzećem</span>
                  </div>

                  <div className="pt-4 border-t-2 border-gray-300">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">Ukupno:</span>
                      <span className="text-2xl font-bold text-primary-600">
                        {(selectedVariant.price * quantity).toLocaleString('sr-RS')} RSD
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p>Učitavanje...</p>
        </div>
        <Footer />
      </main>
    }>
      <CheckoutContent />
    </Suspense>
  );
}

