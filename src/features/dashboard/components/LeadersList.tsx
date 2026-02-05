import { Card } from "@/components/ui/Card";

const LEADERS = [
  { name: 'Ahmed Al-Ali', role: 'Strategy Perspective', score: 96, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed' },
  { name: 'Sarah Al-Khaled', role: 'Beneficiary Perspective', score: 94, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { name: 'Mohammad Al-Mansour', role: 'IT Perspective', score: 92, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mohammad' },
];

export function LeadersList() {
  return (
    <Card className="p-6 h-full">
      <h3 className="text-sm font-bold text-gray-700 mb-6">Top Performing Perspective Leaders</h3>
      <div className="space-y-6">
        {LEADERS.map((leader) => (
          <div key={leader.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={leader.avatar} alt={leader.name} className="w-10 h-10 rounded-full bg-gray-100" />
              <div>
                <div className="text-sm font-bold text-gray-800">{leader.name}</div>
                <div className="text-xs text-gray-500">{leader.role}</div>
              </div>
            </div>
            <span className="text-sm font-bold text-blue-900">{leader.score}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
