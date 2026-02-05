import { Card } from "@/components/ui/Card";
import { PERSPECTIVE_DETAILS } from "../features/dashboard/data/mockData";
import { ArrowLeft, FileText, CheckCircle, Clock, FileSearch } from 'lucide-react'; // Mapping icons
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { User } from 'lucide-react'; // Fallback for avatar
import { useClickOutside } from '@/hooks/useClickOutside';

export function PerspectivesPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [openFilterColumn, setOpenFilterColumn] = useState<string | null>(null);
  const details = PERSPECTIVE_DETAILS;
  
  const filterRef = useClickOutside<HTMLDivElement>(() => setOpenFilterColumn(null));

  // Icon mapping helper
  const getIcon = (label: string) => {
    if (label.includes('Total')) return FileText;
    if (label.includes('Review')) return FileSearch;
    if (label.includes('Progress')) return Clock;
    if (label.includes('Completed')) return CheckCircle;
    return FileText;
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
      {/* Header / Breadcrumb */}
      <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
        <Link to="/" className="hover:text-blue-600 transition-colors"><ArrowLeft className="w-4 h-4" /></Link>
        <span className="font-medium text-gray-800">{details.title}</span>
      </div>

      {/* Main Info Card */}
      <Card className="p-6 relative overflow-hidden">
        <div className="flex justify-between items-start">
            <div className="space-y-4 max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600 border border-gray-200">
                    {details.tag}
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{details.title}</h1>
                    <p className="text-sm text-gray-500">{details.subtitle}</p>
                </div>
            </div>
            
            {/* Progress Circle - Custom SVG for 100% green ring */}
            <div className="relative w-24 h-24 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                    <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-green-500" strokeDasharray="251.2" strokeDashoffset="0" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-800">{details.progress}%</span>
                </div>
            </div>
        </div>
      </Card>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {details.stats.map((stat) => {
            const Icon = getIcon(stat.label);
            return (
                <Card key={stat.label} className="p-4 flex items-center gap-4">
                    <div className="p-2 bg-red-50 rounded-lg">
                        <Icon className="w-6 h-6 text-red-500 stroke-[1.5]" />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                    </div>
                </Card>
            )
        })}
      </div>

      {/* Tabs */}
      <div className="flex">
        <div className="bg-gray-100 p-1 rounded-lg inline-flex">
            {['Overview', 'Evidence'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                        "px-6 py-2 text-sm font-medium rounded-md transition-all",
                        activeTab === tab 
                            ? "bg-white text-gray-900 shadow-sm" 
                            : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                    )}
                >
                    {tab}
                </button>
            ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' ? (
        /* Overview Content Card */
        <Card className="p-8">
          <div className="space-y-6">
            {details.overview.map((item: { label: string; content: string }, idx: number) => (
                <div key={idx} className="flex flex-col md:flex-row gap-6 items-stretch">
                    {/* Label Column - same card style as description */}
                    <div className="md:w-40 flex-shrink-0 bg-slate-50/80 rounded-xl p-5 border border-slate-100 flex items-center">
                        <h3 className="text-sm font-semibold text-gray-700">{item.label}</h3>
                    </div>
                    {/* Content Column - light slate card */}
                    <div className="flex-grow bg-slate-50/80 rounded-xl p-5 border border-slate-100">
                        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{item.content}</p>
                    </div>
                </div>
            ))}
          </div>
        </Card>
      ) : (
        /* Evidence Tab Content */
        <div className="space-y-6">
          {/* Evidence Table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Document Number', 'Document Name', 'Document Lead', 'Document Preparer', 'Date', 'Due Date', 'Status'].map((header, index) => (
                      <th key={header} className="px-6 py-4 text-left relative">
                        <button 
                          onClick={() => setOpenFilterColumn(openFilterColumn === header ? null : header)}
                          className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700 transition-colors"
                        >
                          <span>{header}</span>
                          <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                          </svg>
                        </button>
                        
                        {/* Filter Dropdown - Right-aligned for last 2 columns */}
                        {openFilterColumn === header && (
                          <div ref={filterRef} className={cn(
                            "absolute top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[200px]",
                            index >= 5 ? "right-0" : "left-0"
                          )}>
                            <div className="p-2">
                              <div className="space-y-1">
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors">
                                  Sort A-Z
                                </button>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors">
                                  Sort Z-A
                                </button>
                                <div className="border-t border-gray-100 my-1"></div>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors">
                                  Filter...
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {details.evidence.map((doc: { number: string; name: string; lead: string; preparer: string; date: string; dueDate: string; status: string }, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 text-gray-700 font-medium">{doc.number}</td>
                      <td className="px-6 py-4 text-gray-700">{doc.name}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.lead}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.preparer}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.date}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.dueDate}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-block px-3 py-1 rounded-full text-xs font-medium border",
                          doc.status === 'Approved' 
                            ? "bg-green-50 text-green-600 border-green-200" 
                            : "bg-yellow-50 text-yellow-600 border-yellow-200"
                        )}>
                          {doc.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Comments + Activities Row - Separate Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Comments Section */}
            <Card className="p-6">
              <h3 className="text-base font-bold text-gray-800 mb-4">Comments</h3>
              <div className="space-y-4 mb-6">
                {details.comments.map((comment: { id: number; author: string; initials: string; date: string; text: string }) => (
                  <div key={comment.id} className="flex gap-3 bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-blue-600">{comment.initials}</span>
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-semibold text-gray-800">{comment.author}</span>
                        <span className="text-xs text-gray-400">{comment.date}</span>
                      </div>
                      <p className="text-sm text-gray-600">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Comment Input */}
              <div className="space-y-3">
                <textarea 
                  placeholder="Add a comment..." 
                  className="w-full p-4 border border-gray-200 rounded-xl text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1e293b] text-white rounded-lg text-sm font-medium hover:bg-[#334155] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  Post Comment
                </button>
              </div>
            </Card>

            {/* Recent Activities Section */}
            <Card className="p-6">
              <h3 className="text-base font-bold text-gray-800 mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {details.activities.map((activity: { id: number; text: string; time: string; color: string }) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <div className="flex-grow">
                      <p className="text-sm text-gray-700 leading-relaxed">{activity.text}</p>
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">{activity.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Leaders Section - Only show on Overview tab */}
      {activeTab === 'Overview' && (
        <Card className="p-6">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Leaders</h3>
          <div className="flex gap-4">
              {details.leaders.map((leader: { name: string; role: string }, index: number) => (
                  <div key={index} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100 min-w-[200px]">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                          {/* Placeholder Avatar logic */}
                          <img 
                             src={`https://i.pravatar.cc/150?u=${leader.name}-${index}`} 
                             alt={leader.name}
                             className="w-full h-full object-cover"
                             onError={(e) => {
                                 (e.target as HTMLImageElement).src = ''; // Clear broken src
                                 (e.target as HTMLImageElement).style.display = 'none'; // Hide img
                                 (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); // Show fallback
                             }}
                          /> 
                          <User className="w-5 h-5 text-gray-400 hidden absolute" /> 
                      </div>
                      <div>
                          <div className="text-sm font-semibold text-gray-800">{leader.name}</div>
                          <div className="text-xs text-gray-500">{leader.role}</div>
                      </div>
                  </div>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
}
