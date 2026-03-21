import Link from 'next/link';

const cases = [
  {
    name: 'AppFlow - App Deployment Platform',
    description: 'Dark tech style, highlighting technical strength',
    theme: 'dark',
    logo: '📱 AppFlow',
    tagline: 'One-click mobile app deployment'
  },
  {
    name: 'GreenLeaf - Eco Store',
    description: 'Fresh natural style, conveying eco philosophy',
    theme: 'light',
    logo: '🌿 GreenLeaf',
    tagline: 'Eco-friendly product e-commerce'
  },
  {
    name: 'PixelQuest - Game Studio',
    description: 'Colorful gradient style, full of energy',
    theme: 'gradient',
    logo: '🎮 GameStudio',
    tagline: 'Independent game studio'
  },
  {
    name: 'CryptoVault - DeFi Tool',
    description: 'Professional finance style, strong trust',
    theme: 'dark',
    logo: '💰 CryptoVault',
    tagline: 'Digital asset management'
  },
  {
    name: 'KitchenAI - Smart Recipe',
    description: 'Warm family style, close to life',
    theme: 'light',
    logo: '🍳 KitchenAI',
    tagline: 'AI recipe recommendation'
  },
  {
    name: 'BeatMaker - Music Workstation',
    description: 'Trendy cool style, favorite among youth',
    theme: 'gradient',
    logo: '🎵 BeatMaker',
    tagline: 'AI music creation tool'
  }
];

export default function CasesGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 pb-16">
      {cases.map((item, index) => (
        <div key={index} className="bg-[#1a1a1a] rounded-2xl overflow-hidden hover:transform hover:-translate-y-2 transition-all cursor-pointer">
          <div className={`h-48 flex items-center justify-center ${
            item.theme === 'dark' 
              ? 'bg-gradient-to-br from-[#1a1a2e] to-[#16213e]' 
              : item.theme === 'light'
              ? 'bg-gradient-to-br from-gray-100 to-white'
              : 'bg-gradient-to-br from-indigo-500 to-purple-600'
          }`}>
            <div className="text-center">
              <div className={`text-2xl font-bold mb-2 ${item.theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
                {item.logo}
              </div>
              <div className={`text-sm ${item.theme === 'light' ? 'text-gray-500' : 'opacity-70'}`}>
                {item.tagline}
              </div>
            </div>
          </div>
          <div className="p-5 border-t border-gray-800">
            <h3 className="text-base font-semibold mb-1.5">{item.name}</h3>
            <p className="text-gray-400 text-sm">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
