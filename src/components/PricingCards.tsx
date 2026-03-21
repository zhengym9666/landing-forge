import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    description: 'Perfect for trying things out',
    features: [
      'Generate 1 Landing Page',
      'Basic themes (3 options)',
      'Standard resolution export',
      'Community support'
    ],
    popular: false,
    button: 'Get Started'
  },
  {
    name: 'Pro',
    price: '$3',
    period: '/use',
    description: 'For individual developers & small teams',
    features: [
      'Unlimited generations',
      'All premium themes (10+)',
      'HD export',
      'Priority support',
      'Commercial license'
    ],
    popular: true,
    button: 'Buy Now'
  },
  {
    name: 'Enterprise',
    price: '$15',
    period: '/mo',
    description: 'For teams and businesses',
    features: [
      'Unlimited + API access',
      'Custom theme development',
      'Team collaboration',
      'Dedicated support',
      'Analytics dashboard'
    ],
    popular: false,
    button: 'Contact Us'
  }
];

export default function PricingCards() {
  return (
    <div className="flex flex-col md:flex-row justify-center gap-8 max-w-5xl mx-auto px-4 pb-16 flex-wrap">
      {plans.map((plan, index) => (
        <div 
          key={index}
          className={`bg-white/5 border rounded-2xl p-10 flex-1 min-w-[280px] max-w-[350px] text-center transition-all hover:transform hover:-translate-y-2 ${
            plan.popular ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10'
          }`}
        >
          {plan.popular && (
            <div className="bg-indigo-500 text-white text-xs font-semibold py-1.5 px-4 rounded-full inline-block -mt-8 mb-4">
              Most Popular
            </div>
          )}
          
          <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
          <div className="text-5xl font-bold mb-2">
            {plan.price}
            {plan.period && <span className="text-lg text-gray-400 font-normal">{plan.period}</span>}
          </div>
          <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
          
          <ul className="text-left mb-8">
            {plan.features.map((feature, i) => (
              <li key={i} className="py-3 border-b border-white/10 text-gray-300 text-sm">
                <span className="text-green-400 mr-3">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          
          <button className={`w-full py-3.5 rounded-lg font-semibold transition-all ${
            plan.popular 
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
              : 'border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500/10'
          }`}>
            {plan.button}
          </button>
        </div>
      ))}
    </div>
  );
}
