'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Users, CreditCard, Download, ArrowRight, Check } from 'lucide-react';

const steps = [
  {
    id: 1,
    number: '1',
    icon: Users,
    title: 'REGISTER FOR FREE',
    description: 'Create your account in minutes with your email and phone number',
    buttonText: 'OPEN ACCOUNT',
    buttonLink: '/register',
    mockupImage: '/landing/Paysolo-vIBAN-Step-1.png',
    highlights: ['Quick verification', 'No hidden fees', 'Instant approval']
  },
  {
    id: 2,
    number: '2',
    icon: CreditCard,
    title: 'GET YOUR vIBAN',
    description: 'Receive your unique virtual IBAN instantly to start accepting payments',
    buttonText: 'GET vIBAN',
    buttonLink: '/dashboard',
    mockupImage: '/landing/Paysolo-vIBAN-Step-2.png',
    highlights: ['Multiple currencies', 'Dedicated IBAN', 'Real-time notifications']
  },
  {
    id: 3,
    number: '3',
    icon: Download,
    title: 'RECEIVE PAYMENTS',
    description: 'Start receiving payments from clients worldwide with ease',
    buttonText: 'START RECEIVING',
    buttonLink: '/dashboard',
    mockupImage: '/landing/Paysolo-vIBAN-Step-3.png',
    highlights: ['Instant settlements', 'Low fees', 'Global reach']
  }
];

export function VIban() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-scroll through steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5000); // Change step every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentStep = steps[activeStep];
  const Icon = currentStep.icon;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0E3A8E] to-[#1E4FBF] py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            vIBAN FOR YOUR<br />
            PAYMENT NEEDS
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-blue-100">
            Start receiving payments in just 3 steps, wheather you are<br />
            freelancer or Business, paysolo makes payments effortles
          </p>
        </div>

        {/* Main Content */}
        <div className="relative rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-8 backdrop-blur-sm lg:p-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left: Step Content */}
            <div className="space-y-8">
              {/* Step Icon and Number */}
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  {/* Step indicators on the side */}
                  <div className="absolute -right-8 top-1/2 flex -translate-y-1/2 translate-x-full flex-col gap-2">
                    {steps.map((step, index) => (
                      <button
                        key={step.id}
                        onClick={() => setActiveStep(index)}
                        className={`h-8 w-8 rounded-full border-2 transition-all duration-300 ${
                          index === activeStep
                            ? 'border-white bg-white text-blue-900 font-bold'
                            : 'border-white/30 text-white/60 hover:border-white/50'
                        } flex items-center justify-center text-sm`}
                        aria-label={`Go to step ${step.number}`}
                      >
                        {step.number}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step Title and Description */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold text-white lg:text-3xl">
                    {currentStep.title}
                  </h3>
                  <span className="rounded-full bg-green-400/20 px-3 py-1 text-xs font-semibold text-green-300">
                    STEP {currentStep.number}
                  </span>
                </div>
                <p className="text-lg text-blue-100">
                  {currentStep.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                {currentStep.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-400/20">
                      <Check className="h-4 w-4 text-green-300" />
                    </div>
                    <span className="text-white/90">{highlight}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                href={currentStep.buttonLink}
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-blue-900 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                {currentStep.buttonText}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            {/* Right: Phone Mockup */}
            <div className="relative flex items-center justify-center">
              <div className="relative h-[600px] w-[300px]">
                <Image
                  src={currentStep.mockupImage}
                  alt={`Step ${currentStep.number}: ${currentStep.title}`}
                  fill
                  className="object-contain"
                  priority={activeStep === 0}
                />
              </div>
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 -z-10 blur-3xl">
                <div className="h-full w-full rounded-full bg-gradient-to-t from-blue-400/20 to-cyan-400/20" />
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-12 flex items-center gap-4">
            <div className="flex-1">
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-500"
                  style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-medium text-white/60">
              Step {activeStep + 1} of {steps.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
