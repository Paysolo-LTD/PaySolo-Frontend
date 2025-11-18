import { Users, DollarSign, Globe, Clock } from 'lucide-react';

const stats = [
  {
    id: 1,
    name: 'Active Freelancers',
    value: '50K+',
    icon: Users,
  },
  {
    id: 2,
    name: 'Transactions Processed',
    value: '$2.5B+',
    icon: DollarSign,
  },
  {
    id: 3,
    name: 'Countries Supported',
    value: '150+',
    icon: Globe,
  },
  {
    id: 4,
    name: 'Average Transfer Time',
    value: '< 2 min',
    icon: Clock,
  },
];

export function Stats() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Trusted by freelancers worldwide
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Join thousands of freelancers who trust Paysolo for their payment needs
            </p>
          </div>
          <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse">
                <dt className="text-base leading-7 text-gray-600">{stat.name}</dt>
                <dd className="text-2xl font-bold leading-9 tracking-tight text-gray-900">
                  {stat.value}
                </dd>
                <div className="flex items-center justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
