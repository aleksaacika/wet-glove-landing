export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐾</span>
              <span className="text-xl font-bold text-gray-900">PetClean</span>
            </div>
            <p className="text-gray-600 text-sm">
              Očistite psa za 2 minuta bez kupanja i nereda.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Informacije</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">
                  Politika privatnosti
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">
                  Uslovi korišćenja
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Payment Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Plaćanje i dostava</h3>
            <p className="text-gray-600 text-sm mb-2">
              <span className="font-medium">Plaćanje:</span> Plaćanje pouzećem
            </p>
            <p className="text-gray-600 text-sm">
              <span className="font-medium">Dostava:</span> Besplatna dostava za celu Srbiju
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>© 2025 PetClean. Sva prava zadržana.</p>
        </div>
      </div>
    </footer>
  );
}

