"use client";

import { useState } from 'react';
import { getStatesData, getStateById } from '@/lib/electionUtils';
import { DropdownSelector } from '@/components/ui/DropdownSelector';
import { ChartBar } from '@/components/ui/ChartBar';
import { StatCard } from '@/components/ui/StatCard';
import { MapPin, Users, Award, Calendar } from 'lucide-react';

export default function StatesPage() {
  const states = getStatesData();
  const [selectedStateId, setSelectedStateId] = useState(states[0].id);

  const selectedState = getStateById(selectedStateId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">State Assembly Elections</h1>
        <p className="text-gray-500 mt-1">Explore recent Vidhan Sabha election results.</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
        <div className="max-w-md">
          <DropdownSelector
            label="Select State"
            options={states.map(s => ({ id: s.id, label: s.name }))}
            value={selectedStateId}
            onChange={(e) => setSelectedStateId(e.target.value)}
          />
        </div>
      </div>

      {selectedState && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="State" 
              value={selectedState.name} 
              icon={<MapPin className="w-5 h-5" />} 
            />
            <StatCard 
              title="Total Seats" 
              value={selectedState.totalSeats} 
              icon={<Users className="w-5 h-5" />} 
            />
            <StatCard 
              title="Majority Mark" 
              value={selectedState.majority} 
              icon={<Award className="w-5 h-5" />} 
            />
            <StatCard 
              title="Election Year" 
              value={selectedState.year} 
              icon={<Calendar className="w-5 h-5" />} 
              subtitle={`Ruling: ${selectedState.rulingParty}`}
            />
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{selectedState.name} - Seat Distribution</h2>
            <ChartBar data={selectedState.results} />
          </div>
        </>
      )}
    </div>
  );
}
