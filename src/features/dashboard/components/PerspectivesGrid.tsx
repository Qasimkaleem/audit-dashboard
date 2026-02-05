import { PERSPECTIVES } from '../data/mockData';
import { Card } from '@/components/ui/Card';

// Map status to Tailwind classes
const STATUS_COLORS: Record<string, string> = {
  'completed': 'bg-green-500',
  'in-progress': 'bg-orange-400',
  'delayed': 'bg-red-500',
  'partial': 'bg-blue-400',
  'blue-dark': 'bg-blue-600',
  'not-started': 'bg-gray-300',
};

export function PerspectivesGrid() {
  return (
    <div className="space-y-4">
      {/* Section Header & Legend */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">Progress Status</h2>
        <div className="flex gap-4 text-xs text-gray-600 flex-wrap justify-end">
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300"></span> Not Started</div>
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-400"></span> In Progress</div>
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Completed</div>
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400"></span> Partially Uploaded</div>
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Fully Uploaded</div>
           <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Delayed</div>
        </div>
      </div>

      <Card className="p-4">
        {/* Changed to 10 columns for safety if scaling up, but 8 is standard */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10 gap-3">
          {PERSPECTIVES.map((perspective) => (
            <div key={perspective.id} className="flex flex-col gap-2 min-w-[100px]">
              {/* Perspective Header */}
              <div className="bg-[#1e293b] text-white p-2 rounded-lg text-center flex flex-col justify-between items-center h-28 shadow-sm relative overflow-hidden group shrink-0">
                <span className="text-[10px] uppercase tracking-wider font-semibold leading-tight opacity-90 flex-1 flex items-center justify-center px-1 break-words w-full">
                  {perspective.title}
                </span>
                <div className="w-full border-t border-white/10 mt-1 mb-1"></div>
                <span className="text-xl font-bold mb-1">{perspective.percentage}%</span>
              </div>

              {/* Sub Items */}
              {perspective.subItems.map((sub) => (
                <div key={sub.id} className="bg-gray-50 rounded-lg p-2 border border-gray-100 flex flex-col items-center text-center h-full">
                   <span className="text-[8px] text-gray-500 font-bold uppercase mb-2 leading-tight block w-full">
                     {sub.title}
                   </span>
                   <div className="flex flex-wrap justify-center gap-1.5 w-full">
                      {sub.items.map((item, idx) => (
                        <div 
                          key={`${sub.id}-${idx}`} 
                          className={`w-5 h-5 rounded-full ${STATUS_COLORS[item.status] || 'bg-gray-300'} text-white text-[10px] flex items-center justify-center font-bold shadow-sm shrink-0`}
                        >
                          {item.id}
                        </div>
                      ))}
                   </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
