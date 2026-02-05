import { Card } from "@/components/ui/Card";
import { Construction } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export function PlaceholderPage() {
  const location = useLocation();
  const pageName = location.pathname.split('/')[1];
  const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
      <Card className="p-12 max-w-md w-full flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
          <Construction className="w-8 h-8 text-blue-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {formattedName || 'Page'} Coming Soon
        </h1>
        <p className="text-gray-500 mb-6">
          This feature is currently under development. Check back later for updates.
        </p>
        <button 
          onClick={() => window.history.back()}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          Go Back
        </button>
      </Card>
    </div>
  );
}
