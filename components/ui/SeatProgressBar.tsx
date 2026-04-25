import { getPartyColor } from '@/lib/electionUtils';

interface SeatProgressBarProps {
  totalSeats: number;
  majorityMark: number;
  data: Array<{ id: string; name: string; seats: number }>;
}

export function SeatProgressBar({ totalSeats, majorityMark, data }: SeatProgressBarProps) {
  const sortedData = [...data].sort((a, b) => b.seats - a.seats);
  const majorityPercentage = (majorityMark / totalSeats) * 100;

  return (
    <div className="w-full py-4">
      <div className="flex justify-between text-sm mb-2 text-gray-500 font-medium">
        <span>0</span>
        <div className="flex flex-col items-center">
          <span className="text-xs">Majority ({majorityMark})</span>
          <div className="h-2 w-[1px] bg-gray-400 mt-1"></div>
        </div>
        <span>{totalSeats}</span>
      </div>
      
      <div className="relative h-6 w-full bg-gray-100 rounded-full overflow-hidden flex">
        {/* Majority Line Overlay */}
        <div 
          className="absolute top-0 bottom-0 border-l-2 border-black z-10 border-dashed"
          style={{ left: `${majorityPercentage}%` }}
        />
        
        {sortedData.map((party) => {
          const widthPercentage = (party.seats / totalSeats) * 100;
          return (
            <div
              key={party.id}
              style={{ 
                width: `${widthPercentage}%`, 
                backgroundColor: getPartyColor(party.id) 
              }}
              className="h-full transition-all duration-500 hover:opacity-80 cursor-pointer group relative"
            >
              {/* Tooltip */}
              <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none transition-opacity">
                {party.name}: {party.seats}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        {sortedData.slice(0, 6).map(party => (
          <div key={party.id} className="flex items-center gap-1.5">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: getPartyColor(party.id) }}
            />
            <span className="text-gray-700">{party.name} ({party.seats})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
