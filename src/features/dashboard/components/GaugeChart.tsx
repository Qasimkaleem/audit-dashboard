import { Card } from "@/components/ui/Card";

interface GaugeChartProps {
  title: string;
  percentage: number;
  subLabel: string;
  color?: string;
  footer?: { value: string | number; label: string }[];
}

export function GaugeChart({ title, percentage, subLabel, color = "text-red-500", footer }: GaugeChartProps) {
  // SVG Logic: internal coordinate system (scales with CSS)
  const radius = 100;
  const stroke = 12; 
  // Radius of the path itself (center of the stroke)
  const normalizedRadius = radius - stroke; 
  const arcLength = normalizedRadius * Math.PI; // 180 degrees
  
  // Offset: Start with full arc (empty), subtract percentage portion
  const strokeDashoffset = arcLength * (1 - percentage / 100);

  // ViewBox: Width = 200 (diameter), Height = 100 (radius) + padding for stroke cap
  // Using cy=100 puts the center at the bottom.
  
  return (
    <Card className="flex flex-col items-center justify-start p-4 h-full relative overflow-hidden">
      <h3 className="text-sm font-bold text-gray-800 w-full text-left z-10">{title}</h3>
      
      <div className="relative flex items-center justify-center w-full mt-[50px] mb-4">
        <svg
          viewBox={`0 0 ${radius * 2} ${radius + stroke}`}
          className="w-full h-auto max-h-[160px]"
          style={{ overflow: 'visible' }}
        >
          {/* Background Arc */}
          <path
             d={`M ${stroke} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}`}
             fill="none"
             stroke="#e2e8f0"
             strokeWidth={stroke}
             strokeLinecap="round"
          />
          {/* Progress Arc */}
           <path
             d={`M ${stroke} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}`}
             fill="none"
             stroke="currentColor"
             strokeWidth={stroke}
             strokeLinecap="round"
             strokeDasharray={`${arcLength} ${arcLength}`}
             strokeDashoffset={strokeDashoffset}
             className={`${color} transition-all duration-1000 ease-out`}
          />
        </svg>
        
        {/* Text Overlay - Positioned absolutely within the container */}
        <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-[20%] text-center flex flex-col items-center">
           <span className={`text-4xl lg:text-5xl font-bold ${color.replace('text-', 'text-slate-800 ')}`}>{percentage}%</span>
           <span className="text-[14px] text-gray-400 font-medium bg-white/80 px-2 rounded-full whitespace-nowrap mt-1">{subLabel}</span>
        </div>
      </div>

       {/* Footer Stats */}
       {footer && (
        <div className="w-full mt-auto pt-4 border-t border-gray-100 flex justify-around">
          {footer.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-xl font-bold text-slate-800">{stat.value}</span>
              <span className="text-[10px] text-gray-400 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
