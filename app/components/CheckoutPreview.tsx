'use client';

import { useRouter } from 'next/navigation';
import { ProductVariant } from './ProductSelector';

export default function CheckoutPreview({
  variant,
  quantity,
  onQuantityChange,
}: {
  variant: ProductVariant;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}) {
  const router = useRouter();

  const handleDecrease = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    onQuantityChange(quantity + 1);
  };

  const handleQuantityInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1) {
      onQuantityChange(value);
    } else if (e.target.value === '') {
      onQuantityChange(1);
    }
  };

  const totalPrice = variant.price * quantity;
  const totalGloves = variant.gloves * quantity;

  const handleSubmit = () => {
    router.push(`/checkout?variant=${variant.id}&quantity=${quantity}`);
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Pregled porudžbine</h2>
      
      <div className="space-y-4 mb-6">
        <div className="pb-4 border-b border-gray-200">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="font-semibold text-gray-900">PetClean Rukavice</p>
              <p className="text-sm text-gray-600 mt-1">
                {variant.name} ({variant.gloves} rukavica)
              </p>
            </div>
            <p className="font-bold text-gray-900 text-lg">
              {variant.price.toLocaleString('sr-RS')} RSD
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Količina:
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity <= 1}
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-700 hover:border-primary-600 hover:text-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-bold text-lg"
                aria-label="Smanji količinu"
              >
                –
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={handleQuantityInput}
                className="w-20 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <button
                type="button"
                onClick={handleIncrease}
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-700 hover:border-primary-600 hover:text-primary-600 transition-colors font-bold text-lg"
                aria-label="Povećaj količinu"
              >
                +
              </button>
            </div>
            {quantity > 1 && (
              <p className="text-sm text-gray-600 mt-2">
                Ukupno: {totalGloves} rukavica
              </p>
            )}
          </div>
        </div>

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
              {totalPrice.toLocaleString('sr-RS')} RSD
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-primary-600 text-white py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
      >
        Poruči odmah
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Klikom na "Poruči odmah" potvrđujete da ste upoznati sa uslovima prodaje.
      </p>
    </div>
  );
}

