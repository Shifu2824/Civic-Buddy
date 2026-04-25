"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { getPartyColor } from '@/lib/electionUtils';

interface ChartPieProps {
  data: Array<{ name: string; id: string; seats: number }>;
}

export function ChartPie({ data }: ChartPieProps) {
  // Filter out zero seats and sort
  const validData = data.filter(d => d.seats > 0).sort((a, b) => b.seats - a.seats);

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={validData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="seats"
          >
            {validData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getPartyColor(entry.id)} />
            ))}
          </Pie>
          <Tooltip 
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any) => [`${value} Seats`, 'Count']}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
