import Link from 'next/link';

export default function Hero() {
  return (
    <section className="text-center px-4 py-20 md:py-24">
      <div className="inline-block px-4 py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-indigo-400 text-sm mb-6">
        ✨ AI-powered
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Generate High-Converting<br />
        <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Landing Pages in 30 Seconds
        </span>
      </h1>
      
      <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
        No design experience needed. Just input your project info and get professional marketing pages instantly. Multiple themes available, deploy anywhere.
      </p>
      
      <Link 
        href="/generator"
        className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl text-lg font-semibold transition-all hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/40"
      >
        🚀 Start Generating Now
      </Link>
    </section>
  );
}
