'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const isGenerator = pathname === '/generator';

  return (
    <nav className={`flex justify-between items-center px-6 md:px-16 py-5 ${isGenerator ? 'bg-white border-b' : ''}`}>
      <Link href="/" className={`text-2xl font-bold ${isGenerator ? 'text-gray-800' : 'text-white'}`}>
        Landing<span className="text-indigo-500">Forge</span>
      </Link>
      
      {!isGenerator && (
        <div className="flex items-center gap-8">
          <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link>
          <Link href="/showcase" className="text-gray-400 hover:text-white transition-colors">Showcase</Link>
          <Link 
            href="/generator" 
            className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium transition-all hover:transform hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
