import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="text-6xl mb-6">✓</div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Hvala na porudžbini!
              </h1>
              <p className="text-lg text-gray-600">
                Kontaktiraćemo vas telefonom radi potvrde.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

