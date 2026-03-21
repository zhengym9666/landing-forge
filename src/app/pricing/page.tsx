import Navbar from '@/components/Navbar';
import PricingCards from '@/components/PricingCards';
import Footer from '@/components/Footer';

export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] to-[#1a1a2e]">
      <Navbar />
      
      <section className="text-center px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-gray-400 text-lg">Choose the plan that works best for you</p>
      </section>
      
      <PricingCards />
      <Footer />
    </div>
  );
}
