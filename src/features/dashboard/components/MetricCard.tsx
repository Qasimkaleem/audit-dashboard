import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { type LucideIcon, BarChart3, Folder, FolderCheck, FileText, FileCheck, RefreshCw } from "lucide-react";

// Map string icon names to Lucide icons (temporary solution for mock data)
const ICON_MAP: Record<string, LucideIcon> = {
  'bar-chart-2': BarChart3,
  'folder': Folder,
  'folder-check': FolderCheck,
  'file-text': FileText,
  'file-check': FileCheck,
  'refresh-cw': RefreshCw,
};

interface MetricCardProps {
  label: string;
  value: string;
  iconName: string;
  colorClass?: string;
}

export function MetricCard({ label, value, iconName, colorClass }: MetricCardProps) {
  const Icon = ICON_MAP[iconName] || BarChart2;

  return (
    <Card className="flex flex-col justify-between p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        <Icon className={cn("w-7 h-7 stroke-[1.5]", colorClass)} />
      </div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
    </Card>
  );
}
