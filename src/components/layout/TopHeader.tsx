import { useState } from 'react';
import { Search, Bell, User, Settings, LogOut, FileText, CheckCircle, AlertCircle, ChevronDown, Menu, X, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClickOutside } from '@/hooks/useClickOutside';

export function TopHeader({ onMenuClick }: { onMenuClick?: () => void }) {
  const [openNotifications, setOpenNotifications] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const notificationRef = useClickOutside<HTMLDivElement>(() => setOpenNotifications(false));
  const profileRef = useClickOutside<HTMLDivElement>(() => setOpenProfile(false));

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-50">
      {isSearchOpen ? (
        <div className="flex-1 flex items-center gap-3 animate-in slide-in-from-top-2 duration-200">
          <button 
            onClick={() => setIsSearchOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              autoFocus
              type="text"
              className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              placeholder="Search..."
            />
            <button 
               onClick={() => setIsSearchOpen(false)}
               className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle & Logo */}
            <button
              onClick={onMenuClick}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>

            <div className="md:hidden flex items-center gap-2">
                <div className="w-8 h-8 bg-red-600 rounded-md flex items-center justify-center font-bold text-white text-xs">Q</div>
                <span className="text-lg font-bold tracking-tight text-gray-900 leading-none">My Dashboard</span>
            </div>

            {/* Search - Hidden on small mobile, show on tablet+ */}
            <div className="relative w-64 lg:w-96 hidden sm:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Search"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="sm:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
            >
               <Search className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
                <button 
                    onClick={() => setOpenNotifications(!openNotifications)}
                    className={cn("p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative", openNotifications && "bg-gray-100 text-blue-600")}
                >
                    <div className="w-2 h-2 bg-green-500 rounded-full absolute top-2 right-2 border border-white"></div>
                    <Bell className="w-5 h-5" />
                </button>

                {openNotifications && (
                    <div className="absolute right-0 top-full mt-3 w-80 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                            <span className="font-semibold text-sm text-gray-700">Notifications</span>
                            <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-medium">3 New</span>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 flex gap-3 transition-colors">
                                <div className="bg-blue-50 p-2 rounded-full h-fit mt-1"><FileText className="w-4 h-4 text-blue-500" /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800">New Audit Request</p>
                                    <p className="text-xs text-gray-500 mt-1">Audit #2024-001 has been assigned to you.</p>
                                    <span className="text-[10px] text-gray-400 mt-2 block">10 min ago</span>
                                </div>
                            </div>
                            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 flex gap-3 transition-colors">
                                <div className="bg-green-50 p-2 rounded-full h-fit mt-1"><CheckCircle className="w-4 h-4 text-green-500" /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800">Compliance Achieved</p>
                                    <p className="text-xs text-gray-500 mt-1">Q3 Compliance Target reached successfully.</p>
                                    <span className="text-[10px] text-gray-400 mt-2 block">2 hours ago</span>
                                </div>
                            </div>
                            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex gap-3 transition-colors">
                                <div className="bg-amber-50 p-2 rounded-full h-fit mt-1"><AlertCircle className="w-4 h-4 text-amber-500" /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800">Pending Approval</p>
                                    <p className="text-xs text-gray-500 mt-1">5 documents waiting for your review.</p>
                                    <span className="text-[10px] text-gray-400 mt-2 block">Yesterday</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Profile */}
            <div className="relative pl-4 border-l border-gray-200" ref={profileRef}>
                <button 
                    onClick={() => setOpenProfile(!openProfile)}
                    className="flex items-center gap-3 hover:bg-gray-50 p-1.5 rounded-lg transition-colors group"
                >
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center overflow-hidden border border-gray-200 group-hover:border-gray-300 transition-colors">
                        <User className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="text-left hidden md:block">
                        <div className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Mohamed</div>
                        <div className="text-[10px] text-gray-400">Admin</div>
                    </div>
                    <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform ml-1", openProfile && "rotate-180")} />
                </button>

                 {openProfile && (
                    <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-4 py-3 border-b border-gray-100 mb-1">
                            <p className="text-sm font-semibold text-gray-800">Mohamed</p>
                            <p className="text-xs text-gray-500">mohamed@example.com</p>
                        </div>
                        <a href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                            <User className="w-4 h-4" /> My Profile
                        </a>
                        <a href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                            <Settings className="w-4 h-4" /> Settings
                        </a>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <a href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                            <LogOut className="w-4 h-4" /> Sign Out
                        </a>
                    </div>
                )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
