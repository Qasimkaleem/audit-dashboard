import { Card } from "@/components/ui/Card";

const ACTIVITIES = [
  { id: 1, text: 'Document "Strategy_Review.Pdf" Was Uploaded By Ahmed Khaled', time: '5 Mins Ago', active: true },
  { id: 2, text: 'Task "Review Compliance Files" Was Assigned To Mona Hamed', time: '20 Mins Ago', active: true },
  { id: 3, text: 'New Criterion "5.3 Digital Identity" Was Created By Admin', time: '1 Hour Ago', active: true },
];

export function RecentActivities() {
  return (
    <Card className="p-6 h-full">
       <h3 className="text-sm font-bold text-gray-700 mb-6">Recent Activities</h3>
       <div className="space-y-6 relative border-l border-gray-200 ml-2 pl-6">
          {ACTIVITIES.map((activity) => (
            <div key={activity.id} className="relative">
               <div className="absolute -left-[30px] top-1 w-2 h-2 rounded-full bg-red-500 ring-4 ring-white"></div>
               <p className="text-xs text-gray-700 font-medium leading-relaxed">{activity.text}</p>
               <span className="text-[10px] text-gray-400 mt-1 block">{activity.time}</span>
            </div>
          ))}
       </div>
    </Card>
  );
}
