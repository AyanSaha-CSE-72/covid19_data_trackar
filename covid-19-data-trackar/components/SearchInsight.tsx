import React, { useState } from 'react';
import { searchLiveInsights } from '../services/geminiService';
import { SearchResult } from '../types';
import { Search, ArrowRight, ExternalLink, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const SearchInsight: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const data = await searchLiveInsights(query);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">Live Insights</h1>
        <p className="text-slate-400">
          Ask Gemini to search the web for the latest COVID-19 news, travel restrictions, or specific country updates.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="relative">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-slate-900 rounded-lg">
            <Search className="absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., Current travel restrictions in Japan..."
              className="w-full bg-transparent border-0 text-white placeholder:text-slate-500 focus:ring-0 py-4 pl-12 pr-12 rounded-lg"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </form>

      {/* Results Area */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-4 bg-slate-800 rounded w-3/4"></div>
          <div className="h-4 bg-slate-800 rounded w-full"></div>
          <div className="h-4 bg-slate-800 rounded w-5/6"></div>
        </div>
      )}

      {!loading && result && (
        <div className="space-y-6 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
          <div className="prose prose-invert max-w-none prose-a:text-blue-400 prose-headings:text-slate-200">
             <ReactMarkdown>{result.answer}</ReactMarkdown>
          </div>
          
          {result.sources.length > 0 && (
            <div className="pt-6 border-t border-slate-800">
              <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Sources & References</h3>
              <div className="grid gap-2">
                {result.sources.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition group"
                  >
                    <span className="text-sm text-blue-400 truncate font-medium group-hover:text-blue-300">{source.title}</span>
                    <ExternalLink className="h-4 w-4 text-slate-600 group-hover:text-slate-400 flex-shrink-0 ml-4" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
