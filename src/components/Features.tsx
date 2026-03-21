const features = [
  {
    icon: '⚡',
    title: 'Instant Generation',
    description: 'Generate pages in 30 seconds with AI-powered best marketing page designs'
  },
  {
    icon: '🎨',
    title: 'Multiple Themes',
    description: 'Tech, minimal, creative themes with one-click preview'
  },
  {
    icon: '📦',
    title: 'Direct Download',
    description: 'Generate complete HTML/CSS files, deploy anywhere'
  }
];

export default function Features() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left hover:border-indigo-500/30 transition-all"
          >
            <div className="w-14 h-14 bg-indigo-500/20 rounded-xl flex items-center justify-center text-2xl mb-5">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
