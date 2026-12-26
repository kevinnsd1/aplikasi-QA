import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  BookOpen,
  Bug,
  ChevronRight,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Users,
} from 'lucide-react'
import veroLogo from '@/assets/logo/verologo-cropped.png'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from '@/components/ui/sidebar'
import { useAuth } from '@/context/AuthContext'

const bugSubItems = [
  { title: 'Daftar Bug', path: '/bugs/list' },
  { title: 'Daftar Aplikasi', path: '/bugs/apps' },
  { title: 'Kategori Aplikasi', path: '/bugs/categories' },
]

export function AppSidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const isBugRoute = location.pathname.startsWith('/bugs')
  const [bugMenuOpen, setBugMenuOpen] = useState<boolean>(isBugRoute)
  const [logoutOpen, setLogoutOpen] = useState(false)

  useEffect(() => {
    setBugMenuOpen(isBugRoute)
  }, [isBugRoute])

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border px-3 py-0 group-data-[collapsible=icon]:px-0">
        <SidebarMenu className="group-data-[collapsible=icon]:items-center">
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="h-12 hover:bg-transparent cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center"
            >
              <div className="flex aspect-square size-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
                <img
                  src={veroLogo}
                  alt="Vero Logo"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-base font-bold text-[#17433F]">
                  Vero
                </span>
                <span className="truncate text-xs font-medium text-[#558467]">
                  QA Monitoring
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 py-3 group-data-[collapsible=icon]:px-0">
          <SidebarGroupLabel className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu Utama
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5 group-data-[collapsible=icon]:items-center">
              {/* Dashboard Monitoring */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={location.pathname === '/dashboard'}
                  tooltip="Dashboard Monitoring"
                  onClick={() => navigate('/dashboard')}
                  className={`h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center ${
                    location.pathname === '/dashboard'
                      ? '!bg-[#4B1426] !text-[#EFEABB] font-semibold [&>svg]:!text-[#EFEABB] hover:!bg-[#4B1426]'
                      : 'text-[#17433F] [&>svg]:text-[#558467] hover:bg-[#4B1426]/10'
                  }`}
                >
                  <LayoutDashboard />
                  <span className="group-data-[collapsible=icon]:hidden">
                    Dashboard Monitoring
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Dropdown: Manajemen Bug */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isBugRoute}
                  tooltip="Manajemen Bug"
                  onClick={() => setBugMenuOpen((prev) => !prev)}
                  className={`h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center ${
                    isBugRoute
                      ? '!bg-[#4B1426] !text-[#EFEABB] font-semibold [&>svg]:!text-[#EFEABB] hover:!bg-[#4B1426]'
                      : 'text-[#17433F] [&>svg]:text-[#558467] hover:bg-[#4B1426]/10'
                  }`}
                >
                  <Bug />
                  <span className="flex-1 text-left group-data-[collapsible=icon]:hidden">
                    Manajemen Bug
                  </span>
                  <ChevronRight
                    className={`ml-auto !size-4 transition-transform duration-200 group-data-[collapsible=icon]:hidden ${
                      isBugRoute ? '!text-[#EFEABB]' : 'text-slate-400'
                    } ${bugMenuOpen ? 'rotate-90' : 'rotate-0'}`}
                  />
                </SidebarMenuButton>

                <div
                  className={`grid transition-all duration-300 ease-in-out group-data-[collapsible=icon]:hidden ${
                    bugMenuOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <SidebarMenuSub className="mt-1 space-y-1">
                      {bugSubItems.map((sub) => {
                        const isSubActive = location.pathname === sub.path
                        return (
                          <SidebarMenuSubItem key={sub.path}>
                            <SidebarMenuSubButton
                              isActive={isSubActive}
                              onClick={() => navigate(sub.path)}
                              className={`h-9 text-sm cursor-pointer ${
                                isSubActive
                                  ? '!bg-[#4B1426]/15 !text-[#4B1426] font-semibold hover:!bg-[#4B1426]/20'
                                  : 'text-slate-600 hover:bg-[#4B1426]/10 hover:text-[#4B1426]'
                              }`}
                            >
                              <span>{sub.title}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </div>
                </div>
              </SidebarMenuItem>

              {/* Dokumentasi Testing */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={location.pathname === '/testing'}
                  tooltip="Dokumentasi Testing"
                  onClick={() => navigate('/testing')}
                  className={`h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center ${
                    location.pathname === '/testing'
                      ? '!bg-[#4B1426] !text-[#EFEABB] font-semibold [&>svg]:!text-[#EFEABB] hover:!bg-[#4B1426]'
                      : 'text-[#17433F] [&>svg]:text-[#558467] hover:bg-[#4B1426]/10'
                  }`}
                >
                  <ClipboardCheck />
                  <span className="group-data-[collapsible=icon]:hidden">
                    Dokumentasi Testing
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Manual Book */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={location.pathname === '/manual-book'}
                  tooltip="Manual Book"
                  onClick={() => navigate('/manual-book')}
                  className={`h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center ${
                    location.pathname === '/manual-book'
                      ? '!bg-[#4B1426] !text-[#EFEABB] font-semibold [&>svg]:!text-[#EFEABB] hover:!bg-[#4B1426]'
                      : 'text-[#17433F] [&>svg]:text-[#558467] hover:bg-[#4B1426]/10'
                  }`}
                >
                  <BookOpen />
                  <span className="group-data-[collapsible=icon]:hidden">
                    Manual Book
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Manajemen User */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={location.pathname === '/users'}
                  tooltip="Manajemen User"
                  onClick={() => navigate('/users')}
                  className={`h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center ${
                    location.pathname === '/users'
                      ? '!bg-[#4B1426] !text-[#EFEABB] font-semibold [&>svg]:!text-[#EFEABB] hover:!bg-[#4B1426]'
                      : 'text-[#17433F] [&>svg]:text-[#558467] hover:bg-[#4B1426]/10'
                  }`}
                >
                  <Users />
                  <span className="group-data-[collapsible=icon]:hidden">
                    Manajemen User
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-3 py-3 group-data-[collapsible=icon]:px-0">
        {user && (
          <div className="mb-2 px-3 py-2 rounded-lg bg-[#F7F8F6] group-data-[collapsible=icon]:hidden">
            <p className="truncate text-xs font-semibold text-[#17433F]">
              {user.name}
            </p>
            <p className="truncate text-[11px] text-slate-500">{user.email}</p>
          </div>
        )}
        <SidebarMenu className="group-data-[collapsible=icon]:items-center">
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setLogoutOpen(true)}
              tooltip="Keluar"
              className="h-11 px-3 text-[15px] font-medium gap-3 overflow-hidden whitespace-nowrap [&>svg]:size-5 [&>svg]:shrink-0 text-[#4B1426] hover:bg-[#4B1426]/10 hover:text-[#4B1426] cursor-pointer group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center"
            >
              <LogOut />
              <span className="group-data-[collapsible=icon]:hidden">
                Keluar
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />

      <ConfirmDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="Konfirmasi Keluar"
        description="Anda yakin ingin keluar dari akun Vero QA Monitoring?"
        confirmLabel="Ya, Keluar"
        cancelLabel="Batal"
        icon={<LogOut className="size-5" />}
        onConfirm={() => {
          void logout().then(() => {
            toast.success('Berhasil keluar', {
              description: 'Sesi Anda telah diakhiri.',
            })
            navigate('/login', { replace: true })
          })
        }}
      />
    </Sidebar>
  )
}
