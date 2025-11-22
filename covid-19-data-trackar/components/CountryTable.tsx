import React from 'react';
import { CountryStats } from '../types';

interface CountryTableProps {
  countries: CountryStats[];
}

export const CountryTable: React.FC<CountryTableProps> = ({ countries }) => {
  return (
    <div className="overflow-y-auto max-h-[350px] pr-2">
      <table className="w-full text-sm text-left text-slate-400">
        <thead className="text-xs text-slate-500 uppercase bg-slate-900/50 sticky top-0">
          <tr>
            <th className="px-4 py-3 font-medium">Country</th>
            <th className="px-4 py-3 font-medium text-right">Cases</th>
            <th className="px-4 py-3 font-medium text-right hidden sm:table-cell">Vaccinated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {countries.map((c) => (
            <tr key={c.isoCode} className="hover:bg-slate-800/50 transition-colors group">
              <td className="px-4 py-3 font-medium text-white flex items-center gap-3">
                <span className="inline-block w-8 h-6 bg-slate-700 rounded flex items-center justify-center text-[10px] text-slate-400">
                  {c.isoCode}
                </span>
                {c.country}
              </td>
              <td className="px-4 py-3 text-right">
                <div className="text-slate-200 font-medium">
                    {new Intl.NumberFormat('en-US', { notation: "compact" }).format(c.totalCases)}
                </div>
                <div className="text-xs text-red-400">
                    {new Intl.NumberFormat('en-US', { notation: "compact" }).format(c.deaths)} †
                </div>
              </td>
              <td className="px-4 py-3 text-right hidden sm:table-cell">
                {c.vaccinationRate ? (
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full" 
                        style={{ width: `${c.vaccinationRate}%` }} 
                      />
                    </div>
                    <span className="text-xs text-emerald-400">{c.vaccinationRate}%</span>
                  </div>
                ) : (
                  <span className="text-slate-600">-</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
