import React, { useEffect, useState } from 'react';
import { fetchDashboardData } from '../services/geminiService';
import { DashboardData } from '../types';
import { StatsCard } from './StatsCard';
import { TrendsChart } from './TrendsChart';
import { CountryTable } from './CountryTable';
import { Loader2, AlertCircle, RefreshCw, Filter, ChevronDown, Search, Check } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIso, setSelectedIso] = useState<string>('GLOBAL');
  
  // Searchable dropdown state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchDashboardData();
      // Ensure alphabetical sort on client side
      result.topCountries.sort((a, b) => a.country.localeCompare(b.country));
      setData(result);
    } catch (err) {
      setError("Failed to load analytics data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
        <p className="text-slate-400 animate-pulse">Generating comprehensive analytics from Gemini...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <p className="text-slate-300">{error}</p>
        <button 
          onClick={loadData}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  // Determine which data to display based on selection
  const isGlobal = selectedIso === 'GLOBAL';
  const activeStats = isGlobal 
    ? data.global 
    : data.topCountries.find(c => c.isoCode === selectedIso) || data.global;
  
  const activeTimeline = isGlobal
    ? data.timeline
    : data.topCountries.find(c => c.isoCode === selectedIso)?.timeline || [];

  const activeCountryName = isGlobal ? 'Global' : data.topCountries.find(c => c.isoCode === selectedIso)?.country;

  // Filter countries for the dropdown list based on search term
  const lowerSearch = searchTerm.toLowerCase();
  const filteredCountries = data.topCountries.filter(c => 
    c.country.toLowerCase().includes(lowerSearch) ||
    c.isoCode.toLowerCase().includes(lowerSearch)
  );

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {activeCountryName} Overview
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isGlobal 
              ? 'Aggregate statistics worldwide' 
              : `Detailed statistics and trends for ${activeCountryName}`
            }
          </p>
        </div>
        
        {/* Searchable Dropdown */}
        <div className="relative min-w-[260px] z-20">
          {isSearchOpen && (
            <div className="fixed inset-0 z-10" onClick={() => setIsSearchOpen(false)} />
          )}

          <div className="relative z-20">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex justify-between items-center hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2 truncate mr-2">
                <Filter className="h-4 w-4 text-slate-400" />
                <span>{isGlobal ? 'Global Data' : activeCountryName}</span>
              </div>
              <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${isSearchOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isSearchOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-lg shadow-xl max-h-[350px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                <div className="p-2 border-b border-slate-800 bg-slate-900">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <input 
                      type="text"
                      placeholder="Search country or ISO code..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-slate-800 text-slate-200 pl-9 pr-3 py-2 rounded-md text-sm border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none placeholder:text-slate-600"
                      autoFocus
                    />
                  </div>
                </div>
                
                <div className="overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-slate-700">
                  {/* Global Option (Always visible or filtered logic depending on preference, here we keep it as reset) */}
                  <button
                    onClick={() => { setSelectedIso('GLOBAL'); setIsSearchOpen(false); setSearchTerm(''); }}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm flex items-center justify-between group ${selectedIso === 'GLOBAL' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-300 hover:bg-slate-800'}`}
                  >
                    <span>Global Data</span>
                    {selectedIso === 'GLOBAL' && <Check className="h-4 w-4 text-blue-500" />}
                  </button>
                  
                  <div className="h-px bg-slate-800 my-1 mx-2" />
                  
                  {filteredCountries.map(country => (
                    <button
                      key={country.isoCode}
                      onClick={() => { setSelectedIso(country.isoCode); setIsSearchOpen(false); setSearchTerm(''); }}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm flex items-center justify-between group ${selectedIso === country.isoCode ? 'bg-blue-500/10 text-blue-400' : 'text-slate-300 hover:bg-slate-800'}`}
                    >
                      <span className="truncate flex items-center gap-2">
                        <span>{country.country}</span>
                        <span className="text-xs text-slate-500 bg-slate-800 px-1 rounded border border-slate-700">{country.isoCode}</span>
                      </span>
                      {selectedIso === country.isoCode && <Check className="h-4 w-4 text-blue-500" />}
                    </button>
                  ))}
                  
                  {filteredCountries.length === 0 && (
                    <div className="px-4 py-8 text-center">
                      <p className="text-sm text-slate-500">No countries found matching "{searchTerm}"</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Total Cases" 
          value={activeStats.totalCases} 
          type="total" 
          icon="users"
        />
        <StatsCard 
          title="Active Cases" 
          value={activeStats.activeCases} 
          type="active" 
          icon="activity"
        />
        <StatsCard 
          title="Recovered" 
          value={activeStats.recovered} 
          type="recovered" 
          icon="shield"
        />
        <StatsCard 
          title="Deaths" 
          value={activeStats.deaths} 
          type="deaths" 
          icon="skull"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-sm">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-white">{activeCountryName} Trend Analysis</h2>
              <p className="text-sm text-slate-400">12-month progression of new cases vs recoveries</p>
            </div>
            {/* Dynamic Badge to indicate current view */}
            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
              {activeTimeline.length > 0 ? 'Live Data' : 'No Data Available'}
            </span>
          </div>
          {activeTimeline.length > 0 ? (
            <TrendsChart data={activeTimeline} />
          ) : (
            <div className="h-[300px] flex items-center justify-center text-slate-500">
              No trend data available for this selection.
            </div>
          )}
        </div>

        {/* Country List Section */}
        <div className="lg:col-span-1 bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-sm flex flex-col">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-white">Country Statistics</h2>
            <p className="text-sm text-slate-400">Alphabetical list of all tracked regions</p>
          </div>
          <div className="flex-grow overflow-hidden">
             <CountryTable countries={data.topCountries} />
          </div>
        </div>
      </div>
    </div>
  );
};