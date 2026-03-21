const steps = [
  { number: 1, title: 'Enter Project Info', description: 'Fill in name, description, key features' },
  { number: 2, title: 'Choose Theme', description: 'Pick your favorite theme style' },
  { number: 3, title: 'Download & Use', description: 'Get complete page code' }
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0f0f0f] py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-gray-400 text-lg">Create your custom Landing Page in 3 steps</p>
      </div>
      
      <div className="flex flex-col md:flex-row justify-center gap-10 max-w-4xl mx-auto px-4">
        {steps.map((step, index) => (
          <div key={index} className="text-center flex-1 min-w-[200px]">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-5">
              {step.number}
            </div>
            <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
