import { useState } from 'react';
import { METRICS } from '../features/dashboard/data/mockData';
import { MetricCard } from '../features/dashboard/components/MetricCard';
import { TimelineWidget } from '../features/dashboard/components/TimelineWidget';
import { PerspectivesGrid } from '../features/dashboard/components/PerspectivesGrid';
import { GaugeChart } from '../features/dashboard/components/GaugeChart';
import { LeadersList } from '../features/dashboard/components/LeadersList';
import { RecentActivities } from '../features/dashboard/components/RecentActivities';
import { PerformanceChart } from '../features/dashboard/components/PerformanceChart';
import { ChevronDown, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClickOutside } from '../hooks/useClickOutside';

export function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState(2026);
  const [isYearOpen, setIsYearOpen] = useState(false);
  const years = [2024, 2025, 2026, 2027];
  
  const yearRef = useClickOutside<HTMLDivElement>(() => setIsYearOpen(false));

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-bold text-gray-800">Project Timeline</h1>
         
         <div className="relative z-20" ref={yearRef}>
            <button 
              onClick={() => setIsYearOpen(!isYearOpen)}
              className={cn(
                "bg-white border rounded-md px-3 py-1.5 text-sm font-medium text-gray-600 shadow-sm flex items-center gap-2 hover:border-blue-400 hover:text-blue-600 transition-colors",
                isYearOpen && "border-blue-500 ring-1 ring-blue-500 text-blue-700"
              )}
            >
               <Calendar className="w-4 h-4 text-gray-400" />
               {selectedYear}
               <ChevronDown className={cn("w-3 h-3 text-gray-400 transition-transform", isYearOpen && "rotate-180")} />
            </button>

            {isYearOpen && (
               <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 py-1 animate-in fade-in zoom-in-95 duration-200">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        setSelectedYear(year);
                        setIsYearOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between",
                        year === selectedYear ? "text-blue-600 font-medium bg-blue-50/50" : "text-gray-600"
                      )}
                    >
                      {year}
                      {year === selectedYear && <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                    </button>
                  ))}
               </div>
            )}
         </div>
      </div>

      <TimelineWidget />

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {METRICS.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            iconName={metric.icon}
            colorClass={metric.color}
          />
        ))}
      </div>

      <PerspectivesGrid />

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Row 1 */}
         <GaugeChart title="Overall Compliance Score" percentage={65} subLabel="Basic Standards 2025" color="text-red-600" />
         <LeadersList />
         <RecentActivities />

         {/* Row 2 */}
         <div className="lg:col-span-2">
            <PerformanceChart />
         </div>
         <GaugeChart 
           title="Audit Readiness" 
           percentage={80} 
           subLabel="Readiness Level" 
           color="text-green-600"
           footer={[
             { value: '12', label: 'Overdue Stds' },
             { value: '5', label: 'Missing Evidence' }
           ]}
         />
      </div>
    </div>
  );
}
