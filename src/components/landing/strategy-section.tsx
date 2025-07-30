"use client";

import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';

const data = [
  { name: 'Egypt', value: 40, justification: 'High-octane recovery & inflation hedge.' },
  { name: 'UAE', value: 25, justification: 'Resilient global hub with stable returns.' },
  { name: 'Saudi Arabia', value: 20, justification: 'Transformative, policy-driven growth.' },
  { name: 'Qatar', value: 10, justification: 'Stable foundation, future-proofed by LNG.' },
  { name: 'Oman', value: 5, justification: 'Emerging value-play with diversification benefits.' },
];

const COLORS = ['#111111', '#555555', '#888888', '#bbbbbb', '#eeeeee'];

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload } = props;

  return (
    <g>
      <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill="#111111" className="text-2xl font-bold">
        {`${payload.name} ${payload.value}%`}
      </text>
      <foreignObject x={cx - 100} y={cy + 5} width={200} height={100}>
        <p xmlns="http://www.w3.org/1999/xhtml" className="text-center text-sm text-muted-foreground">
            {payload.justification}
        </p>
      </foreignObject>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke="#ffffff"
        strokeWidth={2}
      />
    </g>
  );
};


export default function StrategySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  
  const onPieLeave = () => {
    setActiveIndex(null);
  };

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            Strategic Allocation
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Strategic allocation across key MENA markets to optimize for growth, stability, and long-term value creation.
          </p>
        </div>
        
        <div className="w-full h-[500px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex ?? -1}
                activeShape={renderActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="70%"
                outerRadius="90%"
                fill="#8884d8"
                dataKey="value"
                onMouseEnter={onPieEnter}
                onMouseLeave={onPieLeave}
                stroke="#ffffff"
                strokeWidth={4}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]}
                    className="transition-opacity duration-300"
                    style={{ opacity: activeIndex === null || activeIndex === index ? 1 : 0.3 }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {activeIndex === null && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <p className="text-muted-foreground text-lg">Hover over a segment</p>
                </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
