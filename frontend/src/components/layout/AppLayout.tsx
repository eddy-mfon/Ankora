import React from "react";
import { Link, useLocation } from "react-router-dom"
import { LayoutDashboard, Leaf, BrainCircuit, Store, Layers, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Crops", path: "/crops", icon: Leaf },
  { label: "AI Assistant", path: "/ai", icon: BrainCircuit },
  { label: "Marketplace", path: "/marketplace", icon: Store },
  { label: "Inventory", path: "/inventory", icon: Layers },
]

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-harvest-bg flex font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="hidden md:flex w-[280px] bg-harvest-sidebar h-screen flex-col shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20 overflow-hidden relative">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3 text-harvest-dark font-medium text-2xl tracking-tight">
             <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
               <path d="M12 20V10M18 20V4M6 20v-4" />
               <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round" strokeDasharray="2 4" />
             </svg>
             <span className="font-semibold">Ankora</span>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-2 px-6 py-6 overflow-y-auto hide-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.startsWith(item.path) || (item.path === '/dashboard' && location.pathname === '/')
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-4 px-2 py-2 rounded-full transition-all duration-300",
                  isActive
                    ? "bg-[#EBE9E0] text-harvest-dark"
                    : "text-[#8C9087] hover:text-harvest-dark hover:bg-black/5"
                )}
              >
                <div className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center transition-colors shrink-0",
                  isActive ? "bg-harvest-sage text-white shadow-sm" : ""
                )}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={cn("font-medium text-[15px]", isActive ? "font-semibold" : "")}>{item.label}</span>
              </Link>
            )
          })}
        </nav>

         <div className="p-6 mt-auto">
           <Link
             to="/settings"
             className={cn(
               "flex items-center gap-4 px-2 py-2 rounded-full transition-all duration-300 w-full",
               location.pathname === '/settings'
                 ? "bg-[#EBE9E0] text-harvest-dark"
                 : "text-[#8C9087] hover:text-harvest-dark hover:bg-black/5"
             )}
           >
             <div className={cn(
               "w-11 h-11 rounded-full flex items-center justify-center transition-colors shrink-0",
               location.pathname === '/settings' ? "bg-harvest-sage text-white shadow-sm" : ""
             )}>
               <Settings className="w-5 h-5" />
             </div>
             <span className={cn("font-medium text-[15px]", location.pathname === '/settings' ? "font-semibold" : "")}>
               Settings
             </span>
           </Link>
         </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden h-screen bg-harvest-bg relative">
        {children}
      </main>
      
      {/* Mobile nav fallback */}
      <nav className="md:hidden absolute bottom-0 left-0 right-0 z-50 bg-harvest-sidebar border-t border-[#EAE8DF] px-6 py-4 flex justify-between items-center pb-safe">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = location.pathname.startsWith(item.path)
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                isActive ? "text-harvest-sage" : "text-[#8C9087]"
              )}
            >
              <div className="p-2">
                <item.icon className="w-6 h-6" />
              </div>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
