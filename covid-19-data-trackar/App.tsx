import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { SearchInsight } from './components/SearchInsight';
import { Activity, Globe, Search, Terminal } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'insight'>('dashboard');

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-blue-500" />
              <span className="text-xl font-bold tracking-tight text-white">
                Covid<span className="text-blue-500">Viz</span> AI
              </span>
            </div>
            <nav className="flex space-x-4">
              <button
                onClick={() => setView('dashboard')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  view === 'dashboard'
                    ? 'bg-blue-500/10 text-blue-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Globe className="h-4 w-4" />
                Global Data
              </button>
              <button
                onClick={() => setView('insight')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  view === 'insight'
                    ? 'bg-purple-500/10 text-purple-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Search className="h-4 w-4" />
                Live Insights
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {view === 'dashboard' ? <Dashboard /> : <SearchInsight />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} CovidViz AI. Data generated for demonstration purposes.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;