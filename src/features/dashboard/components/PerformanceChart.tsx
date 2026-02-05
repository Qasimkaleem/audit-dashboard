import { Card } from "@/components/ui/Card";

const DATA = [
  { month: 'Jan', value: 85 },
  { month: 'Feb', value: 75 },
  { month: 'Mar', value: 80 },
  { month: 'Apr', value: 40 },
  { month: 'May', value: 85 },
  { month: 'Jun', value: 78 },
  { month: 'Jul', value: 55 },
  { month: 'Aug', value: 85 },
  { month: 'Sept', value: 78 },
  { month: 'Oct', value: 55 },
  { month: 'Nov', value: 85 },
  { month: 'Dec', value: 78 },
];

export function PerformanceChart() {
  const yTicks = [100, 80, 60, 40, 20, 0];

  return (
    <Card className="p-6 h-full flex flex-col">
       <div className="mb-6">
         <h3 className="text-base font-bold text-slate-800">12-Month Performance</h3>
       </div>

       <div className="flex-1 w-full flex gap-2">
          {/* Y-Axis Labels */}
          <div className="flex flex-col justify-between text-xs text-gray-300 pb-6 font-medium">
             {yTicks.map((tick) => (
                <span key={tick}>{tick}</span>
             ))}
          </div>

          {/* Chart Area */}
          <div className="flex-1 relative flex flex-col">
             {/* Grid Lines */}
             <div className="absolute inset-0 flex flex-col justify-between pb-6 pointer-events-none">
                {yTicks.map((tick) => (
                   <div key={tick} className="border-b border-gray-50 h-0 w-full last:border-transparent"></div>
                ))}
             </div>

             {/* Bars Container */}
             <div className="flex-1 flex items-end justify-between gap-3 pt-2 pb-6 relative z-10 pl-2">
                {DATA.map((item) => (
                  <div key={item.month} className="flex flex-col items-center w-full h-full justify-end group gap-3">
                     <div 
                        className="w-full max-w-[30px] rounded-t-md bg-gradient-to-b from-[#1e88e5] to-blue-50/0 transition-all hover:opacity-90"
                        style={{ height: `${item.value}%` }} 
                     ></div>
                     
                     {/* X-Axis Label placed absolutely or relatively below */ }
                     <span className="absolute bottom-[-24px] text-[10px] text-gray-400 font-medium">{item.month}</span>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </Card>
  );
}
