import { TIMELINE_PHASES } from '../data/mockData';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Check } from 'lucide-react';

export function TimelineWidget() {
  return (
    <Card className="p-6">
       {/* Widget Header if needed, design shows simple list */}
      <div className="relative">
        {/* Horizontal Line configuration */}
        <div className="absolute top-3 left-0 w-full h-1 bg-gray-100 rounded-full">
            {/* Active Progress Line could go here */}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative">
          {TIMELINE_PHASES.map((phase) => {
            const isCompleted = phase.status === 'completed';
            const isCurrent = phase.status === 'current';
            
            return (
              <div key={phase.id} className="flex flex-col items-center text-center z-10">
                {/* Visual Indicator */}
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center border-2 mb-3 bg-white transition-colors duration-200",
                  isCompleted ? "border-green-500 bg-green-500 text-white" :
                  isCurrent ? "border-green-500 bg-white" :
                  "border-gray-300 bg-white"
                )}>
                  {isCompleted && <Check className="w-3 h-3" />}
                  {isCurrent && <div className="w-2.5 h-2.5 rounded-full bg-green-500" />}
                </div>

                {/* Date & Label */}
                <div className="space-y-1">
                  <span className={cn(
                    "text-xs font-semibold block uppercase tracking-wide",
                    isCurrent ? "text-green-600" : "text-gray-500"
                  )}>
                    {phase.date}
                  </span>
                  <span className="text-xs font-medium text-gray-700 block max-w-[100px] mx-auto leading-tight">
                    {phase.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
