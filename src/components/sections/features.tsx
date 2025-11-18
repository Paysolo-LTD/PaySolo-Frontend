import { Shield, Zap, Globe, CreditCard, Smartphone, Lock } from 'lucide-react';

const features = [
  {
    name: 'Bank-level Security',
    description: 'Your funds are protected with 256-bit encryption and advanced fraud detection systems.',
    icon: Shield,
  },
  {
    name: 'Instant Transfers',
    description: 'Send and receive payments in real-time with our lightning-fast processing system.',
    icon: Zap,
  },
  {
    name: 'Global Coverage',
    description: 'Accept payments from clients in over 150 countries with local currency support.',
    icon: Globe,
  },
  {
    name: 'Multiple Payment Methods',
    description: 'Accept credit cards, bank transfers, digital wallets, and cryptocurrency payments.',
    icon: CreditCard,
  },
  {
    name: 'Mobile-first Design',
    description: 'Manage your payments on the go with our intuitive mobile app and responsive web interface.',
    icon: Smartphone,
  },
  {
    name: 'Compliance Ready',
    description: 'Fully compliant with PCI DSS, GDPR, and international financial regulations.',
    icon: Lock,
  },
];

export function Features() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Everything you need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Powerful features for modern freelancers
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Built specifically for freelancers, our platform provides all the tools you need to manage payments, track earnings, and grow your business.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
