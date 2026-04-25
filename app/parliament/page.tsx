"use client";

import { useState } from 'react';
import { ChartPie } from '@/components/ui/ChartPie';
import { SeatProgressBar } from '@/components/ui/SeatProgressBar';
import { getLokSabhaData, getRajyaSabhaData, getPartyColor } from '@/lib/electionUtils';

export default function ParliamentPage() {
  const [activeHouse, setActiveHouse] = useState<'lokSabha' | 'rajyaSabha'>('lokSabha');
  
  const lokSabha = getLokSabhaData();
  const rajyaSabha = getRajyaSabhaData();
  
  const currentData = activeHouse === 'lokSabha' ? lokSabha : rajyaSabha;
  const houseName = activeHouse === 'lokSabha' ? 'Lok Sabha (Lower House)' : 'Rajya Sabha (Upper House)';

  // Calculate Alliance Totals
  const allianceData = [
    { id: 'nda', name: 'NDA', seats: 0 },
    { id: 'india', name: 'I.N.D.I.A', seats: 0 },
    { id: 'others', name: 'Others', seats: 0 }
  ];

  currentData.results.forEach(party => {
    if (party.alliance === 'NDA') allianceData[0].seats += party.seats;
    else if (party.alliance === 'INDIA') allianceData[1].seats += party.seats;
    else allianceData[2].seats += party.seats;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Parliament Overview</h1>
          <p className="text-gray-500 mt-1">Detailed breakdown of seat distribution.</p>
        </div>
        
        {/* House Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-lg mt-4 md:mt-0 w-max">
          <button
            onClick={() => setActiveHouse('lokSabha')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeHouse === 'lokSabha' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Lok Sabha
          </button>
          <button
            onClick={() => setActiveHouse('rajyaSabha')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeHouse === 'rajyaSabha' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Rajya Sabha
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{houseName} - Party Distribution</h2>
          <ChartPie data={currentData.results} />
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Alliance Strength</h2>
          <div className="space-y-6">
            {allianceData.sort((a,b) => b.seats - a.seats).map(alliance => (
              <div key={alliance.id}>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-gray-700">{alliance.name}</span>
                  <span className="text-gray-900">{alliance.seats} seats</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div 
                    className="h-2.5 rounded-full" 
                    style={{ 
                      width: `${(alliance.seats / currentData.totalSeats) * 100}%`,
                      backgroundColor: getPartyColor(alliance.id)
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Full Seat Breakdown</h2>
        <SeatProgressBar 
          totalSeats={currentData.totalSeats} 
          majorityMark={currentData.majorityMark} 
          data={currentData.results} 
        />
        
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentData.results.sort((a,b) => b.seats - a.seats).map(party => (
            <div key={party.id} className="border border-gray-100 rounded-lg p-4 flex items-center justify-between hover:shadow-soft transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getPartyColor(party.id) }}></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{party.abbr}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{party.name}</p>
                </div>
              </div>
              <div className="text-lg font-bold text-gray-900">{party.seats}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
