import { StatCard } from "@/components/ui/StatCard";
import { SeatProgressBar } from "@/components/ui/SeatProgressBar";
import { getLokSabhaData } from "@/lib/electionUtils";
import { Users, Award, Percent, Component } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const lokSabha = getLokSabhaData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl mb-4">
          Understand Elections <span className="text-primary">Simply.</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          An AI-powered dashboard offering clear, unbiased, and interactive insights into the Indian democratic process.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        <StatCard 
          title="Total Lok Sabha Seats" 
          value={lokSabha.totalSeats} 
          icon={<Component className="w-5 h-5" />} 
          subtitle="Constituencies across India"
        />
        <StatCard 
          title="Majority Mark" 
          value={lokSabha.majorityMark} 
          icon={<Award className="w-5 h-5" />} 
          subtitle="Seats needed to form Govt"
        />
        <StatCard 
          title="Voter Turnout" 
          value={`${lokSabha.turnoutPercentage}%`} 
          icon={<Percent className="w-5 h-5" />} 
          subtitle="2024 General Elections"
        />
        <StatCard 
          title="Major Parties" 
          value={lokSabha.results.length} 
          icon={<Users className="w-5 h-5" />} 
          subtitle="Represented in Parliament"
        />
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">2024 Lok Sabha Results</h2>
            <p className="text-gray-500 text-sm mt-1">Current party standing in the lower house.</p>
          </div>
          <Link href="/parliament" className="text-sm font-medium text-primary hover:text-blue-700 mt-4 md:mt-0 transition-colors">
            View detailed analysis &rarr;
          </Link>
        </div>
        
        <SeatProgressBar 
          totalSeats={lokSabha.totalSeats} 
          majorityMark={lokSabha.majorityMark} 
          data={lokSabha.results} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Have a question?</h3>
          <p className="text-gray-600 mb-6">Ask our AI assistant any election-related query in simple language.</p>
          <Link href="/assistant" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-blue-800 transition-colors">
            Try AI Assistant
          </Link>
        </div>
        <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Voting Process</h3>
          <p className="text-gray-600 mb-6">Learn step-by-step how to register and cast your vote.</p>
          <Link href="/voting" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-secondary hover:bg-green-800 transition-colors">
            Learn How to Vote
          </Link>
        </div>
      </div>
    </div>
  );
}
