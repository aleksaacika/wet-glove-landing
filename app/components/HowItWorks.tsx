'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const steps = [
  {
    microLabel: 'Bez pripreme',
    title: 'Stavite rukavicu',
    description: 'Rukavica je već navlažena i spremna – samo je obucite i krenite.',
    image: '/image/wet.png',
  },
  {
    microLabel: 'Bez vode i nereda',
    title: 'Očistite psa',
    description: 'Laganim pokretima uklonite prljavštinu i neprijatne mirise dok se pas opušta.',
    image: '/image/cleaning.png',
  },
  {
    microLabel: 'Brzo i jednostavno',
    title: 'Gotovo za 2 minuta',
    description: 'Sveže krzno, prijatan miris i pas spreman za maženje.',
    image: '/image/dog.png',
  },
];

export default function HowItWorks() {
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>([false, false, false]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = stepRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSteps((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Kako funkcioniše
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-center">
            Tri jednostavna koraka do čistog i svežeg psa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-11 lg:gap-14">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className={`flex flex-col transition-all duration-700 ease-out ${
                visibleSteps[index]
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: visibleSteps[index] ? `${index * 120}ms` : '0ms',
              }}
            >
              {/* Image Container */}
              <div className="relative w-full mb-6 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-contain p-4 md:p-6"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col">
                {/* Micro-label */}
                <div className="mb-2">
                  <span className="inline-block text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {step.microLabel}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-base">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
