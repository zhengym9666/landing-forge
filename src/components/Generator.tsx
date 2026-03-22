'use client';

import { useState, useEffect, useRef } from 'react';

type Theme = 'dark' | 'light' | 'colorful';

interface FormData {
  projectName: string;
  tagline: string;
  features: string;
}

export default function Generator() {
  const [formData, setFormData] = useState<FormData>({
    projectName: 'My Awesome App',
    tagline: 'Instantly generate your Landing Page with AI',
    features: '⚡ Instant generation in 30 seconds\n🎨 10+ beautiful themes\n📦 Direct HTML download'
  });
  const [theme, setTheme] = useState<Theme>('dark');
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const featureList = formData.features.split('\n').filter(f => f.trim()).slice(0, 3);
  const icons = ['⚡', '🎨', '📦', '🚀', '💎', '🔥'];

  // 当AI生成的代码变化时，更新iframe内容
  useEffect(() => {
    if (iframeRef.current && generatedCode) {
      const iframe = iframeRef.current;
      iframe.srcdoc = generatedCode;
    }
  }, [generatedCode]);

  // 清除URL hash，防止影响父页面
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setGeneratedCode(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectName: formData.projectName,
          tagline: formData.tagline,
          features: formData.features,
          theme: theme
        })
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Generation failed, please try again');
      }

      if (!data.code) {
        throw new Error('No code generated. Please try again.');
      }

      setGeneratedCode(data.code);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed, please try again');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedCode) {
      alert('Please generate the page first');
      return;
    }
    const blob = new Blob([generatedCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.projectName.replace(/\s+/g, '-').toLowerCase()}-landing.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    if (!generatedCode) {
      alert('Please generate the page first');
      return;
    }
    try {
      await navigator.clipboard.writeText(generatedCode);
      alert('✅ Code copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('❌ Failed to copy. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Generator Nav */}
      <nav className="flex justify-between items-center px-10 py-4 bg-white border-b">
        <div className="text-xl font-bold text-gray-800">
          Landing<span className="text-indigo-500">Forge</span>
        </div>
        <a href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Back to Home</a>
      </nav>

      <div className="max-w-7xl mx-auto p-6 md:p-8">
        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          {/* Left Panel - Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-lg font-semibold mb-6 text-gray-800">📝 Configure Your Landing Page</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm text-gray-600 mb-2 font-medium">Project Name *</label>
                <input
                  type="text"
                  value={formData.projectName}
                  onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors text-black"
                  placeholder="Enter project name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2 font-medium">One-line Description *</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({...formData, tagline: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors text-black"
                  placeholder="Describe your product in one line"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2 font-medium">Key Features *</label>
                <textarea
                  value={formData.features}
                  onChange={(e) => setFormData({...formData, features: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors min-h-[100px] resize-none text-black"
                  placeholder="One feature per line, max 3"
                />
                <p className="text-xs text-gray-400 mt-1.5">One feature per line, max 3</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2 font-medium">Select Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'dark' as Theme, icon: '🌙', name: 'Dark Tech' },
                    { id: 'light' as Theme, icon: '☀️', name: 'Fresh Minimal' },
                    { id: 'colorful' as Theme, icon: '🌈', name: 'Colorful Gradient' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`py-3 border-2 rounded-lg text-center text-sm transition-all ${
                        theme === t.id
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 font-semibold'
                          : 'border-gray-300 text-gray-700 hover:border-indigo-500 hover:text-gray-900'
                      }`}
                    >
                      <div className="text-2xl mb-1">{t.icon}</div>
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold transition-all hover:transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    AI is generating...
                  </>
                ) : (
                  '✨ Generate Page'
                )}
              </button>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
            {/* Browser Toolbar */}
            <div className="bg-gray-100 px-5 py-3 border-b flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-red-400"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-400"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-green-400"></span>
              <div className="flex-1 bg-white mx-4 px-4 py-1.5 rounded text-gray-400 text-sm">
                {generatedCode ? 'preview - AI Generated Result' : 'your-domain.com/preview'}
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex-1 overflow-auto bg-white">
              {generatedCode ? (
                // AI generated code preview
                <iframe
                  ref={iframeRef}
                  className="w-full h-full min-h-[500px]"
                  sandbox="allow-scripts allow-same-origin allow-top-navigation allow-forms"
                  title="Preview"
                />
              ) : isGenerating ? (
                // Generating state
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-gray-400">
                  <svg className="animate-spin h-12 w-12 mb-4 text-indigo-500" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <p className="text-lg">AI is generating your Landing Page...</p>
                  <p className="text-sm mt-2">This may take a few seconds</p>
                </div>
              ) : (
                // Default placeholder state
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                  <div className="text-6xl mb-4">🎨</div>
                  <p className="text-lg font-medium text-gray-600">Fill in the form on the left, click generate</p>
                  <p className="text-sm mt-2">AI will generate a beautiful Landing Page for you</p>
                  <div className="mt-8 px-6 py-3 bg-white rounded-lg border-2 border-dashed border-gray-300">
                    <span className="text-indigo-500 font-medium">←</span> Fill in your info here
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="px-5 py-4 bg-white border-t flex justify-end gap-3">
              <button 
                onClick={handleCopy}
                disabled={!generatedCode || isGenerating}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                📋 Copy Code
              </button>
              <button 
                onClick={handleDownload}
                disabled={!generatedCode || isGenerating}
                className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                📥 Download HTML
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
