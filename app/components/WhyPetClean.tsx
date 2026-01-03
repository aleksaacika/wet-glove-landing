const benefits = [
  {
    icon: '💧',
    title: 'Bez vode',
    description: 'Nema potrebe za kupanjem - samo obrišite i gotovo.',
  },
  {
    icon: '😌',
    title: 'Bez stresa za psa',
    description: 'Vaš pas ostaje opušten tokom celog procesa.',
  },
  {
    icon: '🧹',
    title: 'Bez nereda',
    description: 'Nema kapljica, vlage ili haosa po kući.',
  },
  {
    icon: '🌿',
    title: 'Prirodni sastojci',
    description: 'Bezbedni i prirodni sastojci za vašeg ljubimca.',
  },
  {
    icon: '🚶',
    title: 'Idealno posle šetnje',
    description: 'Brzo uklanjanje prljavštine i mirisa sa šetnje.',
  },
];

export default function WhyPetClean() {
  return (
    <section id="why-petclean" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Zašto PetClean
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Rešenje koje štedi vreme i energiju
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

