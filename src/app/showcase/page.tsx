import Navbar from '@/components/Navbar';
import CasesGrid from '@/components/CasesGrid';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Showcase() {
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar />
      
      <section className="text-center px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Real Projects</h1>
        <p className="text-gray-400 text-lg">See what others have built with LandingForge</p>
      </section>
      
      <CasesGrid />
      
      <section className="text-center pb-16">
        <h3 className="text-2xl font-bold mb-5">Want to create one too?</h3>
        <Link 
          href="/generator"
          className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl text-lg font-semibold transition-all hover:transform hover:-translate-y-1"
        >
          🚀 Start Generating Now
        </Link>
      </section>
      
      <Footer />
    </div>
  );
}
