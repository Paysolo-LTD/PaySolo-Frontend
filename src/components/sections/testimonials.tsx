'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import ReactCountryFlag from 'react-country-flag';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Freelance Web Developer',
    location: 'United States',
    flagCode: 'US',
    image: 'https://res.cloudinary.com/di2ychq6h/image/upload/v1761810935/8971169081bc1978d9c3032438271ca725a1661a_hvh8xr.png',
    quote: '"As a crypto user, I love that I can now use my stablecoins with the virtual card. I can spend money anywhere, anytime, without having to off-ramp and wait. The app is simple and intuitive. Best crypto card I\'ve used."',
    quoteFlagCode: 'DE',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ram Chandra',
    role: 'Digital Marketing Consultant',
    location: 'India',
    flagCode: 'IN',
    image: 'https://res.cloudinary.com/di2ychq6h/image/upload/v1762852389/ae003a59dc6b521ed84bebd3f1a3bb6567964ecc_snko3m.png',
    quote: '"Paysolo.io has been amazing for my business. Receiving crypto from my clients and converting it to INR has never been easier. It\'s so fast, I was shocked. Finally, a platform that understands our needs."',
    quoteFlagCode: 'IN',
    rating: 5,
  },
  {
    id: 3,
    name: 'Lucia Rodriguez',
    role: 'E-commerce Manager',
    location: 'Spain',
    flagCode: 'ES',
    image: 'https://res.cloudinary.com/di2ychq6h/image/upload/v1762852414/a15eab7fc7014266948eb7b4678f1108a52c5453_paj4pf.png',
    quote: '"I used to have so many issues receiving international payments. With Paysolo\'s virtual IBAN, I can get paid from anywhere in the world and it feels like a local transaction. It\'s a lifesaver for my online business."',
    quoteFlagCode: 'ES',
    rating: 5,
  },
] as const;

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    // Only run on desktop
    if (typeof window === 'undefined') return;
    
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    // Simple scroll trigger that updates active index
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 2}`,
      scrub: 0.5,
      pin: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const index = Math.min(Math.floor(progress * testimonials.length), testimonials.length - 1);
        setActiveIndex(index);
      }
    });

    return () => {
      trigger.kill();
    };
  }, []);
  
  // Auto-rotate testimonials on mobile
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    
    const isMobile = !window.matchMedia('(min-width: 1024px)').matches;
    if (!isMobile) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-white py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-100 opacity-30 blur-3xl animate-pulse" />
        <div className="absolute top-56 -left-32 hidden h-80 w-80 rounded-full bg-indigo-50 opacity-30 blur-3xl lg:block animate-pulse" style={{ animationDelay: '1s', animationDuration: '8s' }} />
        <div className="absolute bottom-[-6rem] right-0 h-96 w-96 translate-x-1/3 rounded-full bg-cyan-100 opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s', animationDuration: '10s' }} />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-black uppercase tracking-tight text-[#0E1F4F] sm:text-5xl">
            Loved by freelancers
            <br />
            <span className="mt-3 inline-flex items-center justify-center gap-4">
              <span className="bg-gradient-to-r from-[#003F8D] to-[#0050C8] bg-clip-text text-transparent tracking-[0.35em]">
                Worldwide
            </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 via-red-100 to-pink-200 shadow-md">
              <span className="text-2xl">❤️</span>
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            See what thousands of freelancers and businesses say about their PaySolo experience.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Mobile: Auto-rotating testimonials */}
          <div className="lg:hidden">
            <div className="relative">
              <TestimonialSlide 
                testimonial={testimonials[activeIndex]} 
                isActive={true}
              />
              {/* Mobile dots indicator */}
              <div className="mt-8 flex justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      index === activeIndex 
                        ? 'w-8 bg-[#0050C8]' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Desktop: Show active testimonial based on scroll */}
          <div className="hidden lg:block">
            <div className="relative">
              <TestimonialSlide 
                testimonial={testimonials[activeIndex]} 
                isActive={true}
              />
            </div>
          </div>
        </div>

        {/* Trustpilot Button */}
        <div className="mt-16 flex justify-center">
          <Link
            href="https://www.trustpilot.com/review/paysolo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-[#00B67A] bg-white/90 px-10 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#00B67A] shadow-[0_16px_40px_rgba(0,182,122,0.15)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white"
          >
            <span>Rate us on</span>
            <Star className="h-5 w-5 fill-[#00B67A] text-[#00B67A]" />
            <span>Trustpilot</span>
          </Link>
        </div>

        {/* Partners Section */}
        <div className="mt-24 p-8 lg:p-12 bg-gradient-to-br from-[#E8F4FF] to-[#F0F8FF] rounded-3xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left: Heading */}
            <div className="text-center lg:text-left lg:w-auto">
              <h3 className="text-2xl lg:text-3xl font-bold text-[#003F8D] leading-tight">
                FULLY COMPLIANT,<br />
                POWERED BY <span className="text-[#0050C8]">TRUSTED<br />
                PARTNERS.</span>
              </h3>
            </div>
            
            {/* Right: Partner Logos - Auto-scrolling Marquee */}
            <div className="flex-1 w-full lg:w-auto overflow-hidden relative">
              <div className="flex animate-marquee">
                {/* First set of logos */}
                <div className="flex items-center gap-6 lg:gap-8 min-w-max">
                  {/* Tatum */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded"></div>
                      <span className="font-bold text-gray-800 text-lg">TATUM</span>
                    </div>
                  </Link>
                  
                  {/* BCB Group */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#003F8D] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">BCB</span>
                      </div>
                      <span className="font-semibold text-gray-800">BCB GROUP</span>
                    </div>
                  </Link>
                  
                  {/* P100 */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                      <span className="font-bold text-gray-800 text-xl">100</span>
                    </div>
                  </Link>
                  
                  {/* SpeedyDD */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                      <span className="font-bold text-gray-800">SPEEDYDD</span>
                    </div>
                  </Link>
                </div>
                
                {/* Duplicate set for seamless loop */}
                <div className="flex items-center gap-6 lg:gap-8 min-w-max ml-6 lg:ml-8">
                  {/* Tatum */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded"></div>
                      <span className="font-bold text-gray-800 text-lg">TATUM</span>
                    </div>
                  </Link>
                  
                  {/* BCB Group */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#003F8D] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">BCB</span>
                      </div>
                      <span className="font-semibold text-gray-800">BCB GROUP</span>
                    </div>
                  </Link>
                  
                  {/* P100 */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                      <span className="font-bold text-gray-800 text-xl">100</span>
                    </div>
                  </Link>
                  
                  {/* SpeedyDD */}
                  <Link href="#" className="group flex items-center justify-center p-4 rounded-lg bg-white/80 backdrop-blur border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                      <span className="font-bold text-gray-800">SPEEDYDD</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Testimonial = (typeof testimonials)[number];

function TestimonialSlide({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) {
  return (
    <div className={`testimonial-slide mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center lg:gap-16 lg:px-0 transition-all duration-700 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      {/* Desktop: Show ProfileCard */}
      <div className="hidden lg:block lg:transform-gpu">
        <ProfileCard testimonial={testimonial} />
      </div>
      
      {/* Mobile & Desktop: Quote Content */}
      <div className="lg:transform-gpu">
        <QuoteBlock
          testimonial={testimonial}
          alignment="left"
          className="w-full lg:max-w-2xl lg:pl-12"
        />
        
        {/* Mobile: Show compact person info */}
        <div className="mt-8 flex flex-col items-start gap-3 lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0047B3] shadow-lg">
              <ReactCountryFlag
                svg
                countryCode={testimonial.flagCode}
                title={testimonial.location}
                style={{
                  width: '2rem',
                  height: '2rem',
                  borderRadius: '9999px',
                }}
              />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-[#0E1F4F]">{testimonial.name}</h3>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
            </div>
          </div>
          <p className="text-xs uppercase tracking-wider text-gray-500 ml-15">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}

function ProfileCard({
  testimonial,
  className = '',
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  const { image, name, role, location, flagCode } = testimonial;

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(17,45,103,0.08)] transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="relative h-[180px] sm:h-[220px] lg:h-[240px]">
        <img
          src={image}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white shadow-lg">
          <ReactCountryFlag
            svg
            countryCode={flagCode}
            title={location}
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '9999px',
              boxShadow: '0px 8px 16px rgba(15, 35, 95, 0.12)',
            }}
          />
        </div>
      </div>
      <div className="bg-[#0047B3] px-8 py-8 text-center text-white">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="mt-2 text-sm text-white/80">{role}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.35em] text-white/60">{location}</p>
        <div className="mt-6 flex justify-center gap-4 text-white/70">
          <a href="#" aria-label="Facebook" className="transition hover:text-white">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="transition hover:text-white">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="transition hover:text-white">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function QuoteBlock({
  testimonial,
  alignment,
  className = '',
}: {
  testimonial: Testimonial;
  alignment: 'left' | 'center';
  className?: string;
}) {
  const { quote, rating, quoteFlagCode, location } = testimonial;

  const isCentered = alignment === 'center';
  const alignmentClasses = isCentered ? 'items-center text-center' : 'items-start text-left';
  const badgeWrap = isCentered ? 'justify-center' : 'justify-start';
  const ratingWrap = isCentered ? 'justify-center' : 'justify-start';

  return (
    <div className={`flex flex-col gap-8 ${alignmentClasses} ${className}`}>
      <div className={`flex items-center gap-4 ${badgeWrap}`}>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D47C7] text-white shadow-lg">
          <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-100 bg-white shadow-lg">
          <ReactCountryFlag
            svg
            countryCode={quoteFlagCode}
            title={location}
            style={{
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '9999px',
              boxShadow: '0px 10px 20px rgba(15, 35, 95, 0.12)',
            }}
          />
        </div>
      </div>
      <blockquote className="text-xl leading-relaxed text-[#0F1F4B] md:text-2xl">{quote}</blockquote>
      <div className={`flex items-center gap-2 ${ratingWrap}`}>
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-6 w-6 fill-[#FFB547] text-[#FFB547]" />
        ))}
      </div>
    </div>
  );
}