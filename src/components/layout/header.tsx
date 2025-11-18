'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Business', href: '/business' },
  { name: 'Products', href: '/products' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Fees', href: '/fees' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-[#003D88] to-[#005AE6] sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6" aria-label="Global">
        {/* Logo */}
        <div className="flex">
          <Link href="/" className="flex flex-col gap-0.5">
            <div className="relative h-[28px] w-[140px]">
              <Image
                src="/logo-dark.svg"
                alt="Paysolo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <span className="text-[8px] text-white/70 tracking-wide leading-none">EU Licensed</span>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-7">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-white hover:text-white/80 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex lg:gap-x-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-5 py-1.5 text-sm font-medium text-white border-2 border-white rounded hover:bg-white/10 transition-colors"
          >
            LOGIN
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-5 py-1.5 text-sm font-medium text-[#003D88] bg-white rounded hover:bg-white/90 transition-colors"
          >
            GET STARTED
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2.5 text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>
      
      {/* Mobile menu */}
      <div className={cn("lg:hidden", mobileMenuOpen ? "block" : "hidden")}>
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setMobileMenuOpen(false)} />
        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gradient-to-r from-[#003D88] to-[#005AE6] px-6 py-6 sm:max-w-sm">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex flex-col gap-0.5">
              <div className="relative h-[28px] w-[140px]">
                <Image
                  src="/logo-dark.svg"
                  alt="Paysolo"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <span className="text-[8px] text-white/70 tracking-wide leading-none">EU Licensed</span>
            </Link>
            <button
              type="button"
              className="rounded-md p-2.5 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-white/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/10"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6 space-y-3">
                <Link
                  href="/login"
                  className="block w-full px-6 py-2.5 text-center text-sm font-medium text-white border-2 border-white rounded-md hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  LOGIN
                </Link>
                <Link
                  href="/signup"
                  className="block w-full px-6 py-2.5 text-center text-sm font-medium text-[#003D88] bg-white rounded-md hover:bg-white/90"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  GET STARTED
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
