'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type HeroProps = {
  images?: string[];
  mapImage?: string;
};

export function Hero({ images, mapImage }: HeroProps) {
  const slides = useMemo(
    () =>
      images && images.length > 0
        ? images
        : [
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806374/Frame_427322487_cpakph.png', // Spain guy with UK girl preview
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806155/Frame_427322490_2_yabx6f.png', // UK girl with Pakistan man preview
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806154/Frame_427322490_3_yjnegg.png', // Pakistan man with India guy preview
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806154/Frame_427322490_4_om4re6.png', // India guy with German girl preview
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806154/Frame_427322490_5_p3uykc.png', // German girl with Nigerian guy preview
            'https://res.cloudinary.com/di2ychq6h/image/upload/v1761806154/Frame_427322490_6_rg3r9b.png', // Nigerian guy with Spain guy preview (loops back)
          ],
    [images]
  );

  const defaultMapImage = 'https://res.cloudinary.com/di2ychq6h/image/upload/v1761809374/image_361_1_cxlxxv.png';

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 20000); // 20 seconds
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        {/* World Map Background - Bright and visible */}
        <div className="absolute right-0 top-1/4 bottom-0 w-3/5 z-0 opacity-100 pointer-events-none">
          <img 
            src={mapImage || defaultMapImage} 
            alt="" 
            className="h-full w-full object-contain object-right"
            style={{ filter: 'saturate(1.2) brightness(1.1)' }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <div className="mb-8 inline-flex w-fit items-center gap-0 rounded-full px-2 py-2" style={{ backgroundColor: '#E4EDFC' }}>
              <span className="rounded-full bg-gradient-to-r from-[#003D88] to-[#005AE6] px-3 py-1 text-xs font-bold text-white">NEW</span>
              <span className="px-3 text-xs font-medium text-gray-700">Virtual crypto-friendly cards for EU!</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-black leading-tight tracking-wide bg-gradient-to-r from-[#003F8D] to-[#0050C8] bg-clip-text text-transparent sm:text-6xl lg:text-6xl">
              SEND. EXCHANGE.
              <br />
              GET PAID.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600">
              Your free Paysolo account unlocks global payments, currency swaps, and virtual cards for{' '}
              <span className="text-[#0061FF] font-semibold">freelancers</span> and{' '}
              <span className="text-[#0061FF] font-semibold">digital users</span>.
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/signup"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#003D99] via-[#005BEC] to-[#00A3FF] px-6 py-3 text-base font-bold text-white border-[5px] border-white transition-all hover:scale-105"
                style={{ 
                  boxShadow: '0 0 15px 3px rgba(100, 180, 255, 0.4)' 
                }}
              >
                <span>GET STARTED</span>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-[#168EFC] to-[#0879E1]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-12">
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-[#003F8D] to-[#0050C8] bg-clip-text text-transparent">24/7</div>
                <div className="h-1 w-16 rounded-full my-2" style={{ background: 'linear-gradient(to right, #00449D, #D4E4FF00)' }}></div>
                <div className="text-sm font-medium" style={{ color: '#454545' }}>Support</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-[#003F8D] to-[#0050C8] bg-clip-text text-transparent">100%</div>
                <div className="h-1 w-16 rounded-full my-2" style={{ background: 'linear-gradient(to right, #00449D, #D4E4FF00)' }}></div>
                <div className="text-sm font-medium" style={{ color: '#454545' }}>Automated</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-[#003F8D] to-[#0050C8] bg-clip-text text-transparent">100+</div>
                <div className="h-1 w-16 rounded-full my-2" style={{ background: 'linear-gradient(to right, #00449D, #D4E4FF00)' }}></div>
                <div className="text-sm font-medium" style={{ color: '#454545' }}>Countries</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image Carousel with Pre-Edited Preview */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-xl">
              {/* Image Carousel - Using pre-edited images that already include next slide preview */}
              <div className="relative w-full overflow-hidden rounded-3xl">
                <div
                  className="flex transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${index * 100}%)` }}
                >
                  {slides.map((src, i) => (
                    <div key={i} className="relative min-w-full">
                      <img 
                        src={src} 
                        alt={`Slide ${i + 1}`} 
                        className="w-full h-auto object-contain" 
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={
                      'h-2 rounded-full transition-all duration-300 ' +
                      (index === i 
                        ? 'bg-[#0061FF] w-6' 
                        : 'bg-gray-300 w-2 hover:bg-gray-400')
                    }
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}