import type { ReactNode } from 'react'
import { PanelLeft } from 'lucide-react'
import awhLogo from '@/assets/logo/awh-primary-cropped.svg'
import ilmuTerapanLogo from '@/assets/logo/ilmuterapan.png'
import telkomLogo from '@/assets/logo/telkomuniversity.png'
import { AppSidebar } from '@/components/app-sidebar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'

function RotatingSidebarTrigger() {
  const { state, toggleSidebar } = useSidebar()
  const isCollapsed = state === 'collapsed'

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className="-ml-1 size-9 rounded-lg bg-[#558467]/10 border border-[#558467]/20 text-[#17433F] hover:bg-[#558467]/20 cursor-pointer"
      aria-label="Toggle Sidebar"
    >
      <PanelLeft
        className={`size-5 transition-transform duration-300 ease-in-out ${
          isCollapsed ? 'rotate-0' : 'rotate-180'
        }`}
      />
    </Button>
  )
}

interface DashboardLayoutProps {
  title: string
  children: ReactNode
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  return (
    <TooltipProvider>
      <SidebarProvider
        style={
          {
            '--sidebar-width': '18rem',
            '--sidebar-width-icon': '4rem',
          } as React.CSSProperties
        }
      >
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-[#F7F8F6] text-[#17433F] font-sans">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 sm:px-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 min-w-0">
              <RotatingSidebarTrigger />
              <Separator orientation="vertical" className="mr-1.5 h-4" />
              <span className="truncate text-sm font-semibold text-[#17433F]">
                {title}
              </span>
            </div>

            {/* Partner Logos: AWH, Telkom University, Fakultas Ilmu Terapan */}
            <div className="hidden md:flex items-center gap-3.5 shrink-0">
              <img
                src={awhLogo}
                alt="AWH"
                className="h-6 w-auto object-contain"
              />
              <div className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <img
                src={telkomLogo}
                alt="Telkom University"
                className="h-7 w-auto object-contain"
              />
              <div className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <img
                src={ilmuTerapanLogo}
                alt="Fakultas Ilmu Terapan"
                className="h-7 w-auto object-contain"
              />
            </div>
          </header>

          <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}

