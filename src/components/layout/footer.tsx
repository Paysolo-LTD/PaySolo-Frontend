import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MessageCircle, Star } from 'lucide-react';

const socialLinks = [
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  { name: 'Telegram', href: '#', icon: 'telegram' },
  { name: 'Twitter', href: '#', icon: 'twitter' },
];

const legalLinks = [
  { name: 'Terms and Condition', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Cookie Policy', href: '/cookies' },
  { name: 'Home', href: '/' },
  { name: 'Solution', href: '/solutions' },
  { name: 'Fees', href: '/fees' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#003c84]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Logo and Contact */}
          <div className="space-y-6">
            <div className="flex items-center">
              <Image
                src="/logo-dark.svg"
                alt="Paysolo"
                width={150}
                height={30}
                className="h-8 w-auto"
              />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-white" />
                  <a href="mailto:support@paysolo.io" className="text-white hover:text-blue-200 transition-colors">
                    support@paysolo.io
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-white" />
                  <a href="tel:+447458197732" className="text-white hover:text-blue-200 transition-colors">
                    +44 7458 197732
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-white" />
                  <a href="tel:+447441426856" className="text-white hover:text-blue-200 transition-colors">
                    +447441426856
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-5 w-5 text-white" />
                  <a href="https://wa.me/447458197732" className="text-white hover:text-blue-200 transition-colors">
                    447458197732
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-white hover:bg-white hover:text-[#003c84] transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-sm font-semibold">
                    {social.icon === 'instagram' && 'IG'}
                    {social.icon === 'facebook' && 'FB'}
                    {social.icon === 'linkedin' && 'LI'}
                    {social.icon === 'telegram' && 'TG'}
                    {social.icon === 'twitter' && 'X'}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Paysolo LTD</h3>
            <div className="space-y-3 text-sm text-white">
              <p>Company Registration:</p>
              <p>Blagoevgrad, Bulgaria</p>
              <p>Company Number: [Company Number]</p>
              <p className="mt-4">London, UK</p>
              <p>Company Number: [Company Number]</p>
            </div>
            
            {/* Trustpilot Rating */}
            <div className="mt-6">
              <div className="inline-flex items-center space-x-2 rounded-lg border-2 border-green-500 bg-white px-4 py-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-green-500 text-green-500" />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-700">Rate us at Trustpilot</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-12 border-t border-blue-300/20 pt-8">
          <div className="flex flex-wrap gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-white hover:text-blue-200 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-blue-300/20 pt-8">
          <div className="space-y-2 text-xs text-white">
            <p>
              Paysolo O.O.D. is incorporated in Bulgaria and is registered as a provider of virtual currency services.
            </p>
            <p>
              © 2025 Paysolo Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}