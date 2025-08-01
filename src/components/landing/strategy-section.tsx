"use client";

import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';
import TextType from '../text-type';

const data = [
  { name: 'Egypt', value: 40, justification: 'High-octane recovery & inflation hedge.' },
  { name: 'UAE', value: 25, justification: 'Resilient global hub with stable returns.' },
  { name: 'Saudi Arabia', value: 20, justification: 'Transformative, policy-driven growth.' },
  { name: 'Qatar', value: 10, justification: 'Stable foundation, future-proofed by LNG.' },
  { name: 'Oman', value: 5, justification: 'Emerging value-play with diversification benefits.' },
];

const COLORS = ['#FFFFFF', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575'];

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent } = props;

  return (
    <g>
      <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill="hsl(var(--foreground))" className="text-3xl font-bold">
        {`${payload.name} ${(percent * 100).toFixed(0)}%`}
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
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke="hsl(var(--background))"
        strokeWidth={2}
      />
    </g>
  );
};


export default function StrategySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const strategyText = "Strategic allocation across key MENA markets to optimize for growth, stability, and long-term value creation.";

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  
  const onPieLeave = () => {
    setActiveIndex(null);
  };

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-left mb-16 max-w-4xl">
           <div className="mt-4 max-w-2xl text-lg text-balance">
            <TextType 
                text={strategyText}
                as="p"
                typingSpeed={20}
                startOnVisible={true}
                loop={false}
             />
           </div>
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
                fill="hsl(var(--primary))"
                dataKey="value"
                onMouseEnter={onPieEnter}
                onMouseLeave={onPieLeave}
                stroke="hsl(var(--background))"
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
                    <p className="text-lg text-muted-foreground">Hover over a segment</p>
                </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
