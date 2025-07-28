
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  GraduationCap, 
  Users, 
  LayoutDashboard, 
  ClipboardList, 
  Pencil, 
  Building,
  User,
  FileText,
  BarChart3,
  Calendar,
  Briefcase,
  LogOut,
  ClipboardCheck,
  ChevronDown,
  FileSpreadsheet,
  FileUp
} from 'lucide-react'

import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  useSidebar,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '../ui/button'
import { useAuth } from '@/context/AuthContext'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'

const navGroups = [
  {
    title: 'Général',
    items: [
      { href: '/dashboard', label: 'Tableau de Bord', icon: LayoutDashboard },
      { href: '/schools', label: 'Établissements', icon: Building },
    ]
  },
  {
    title: 'Gestion de classe',
    items: [
      { href: '/classes', label: 'Classes', icon: Users },
      { href: '/students', label: 'Élèves', icon: User },
      { href: '/roll-call', label: 'Présences', icon: ClipboardList },
      { href: '/timetable', label: 'Emploi du temps', icon: Calendar },
    ]
  },
  {
    title: 'Pédagogie',
    items: [
      { href: '/progression-sheets', label: 'Projets Pédagogiques', icon: ClipboardCheck },
      { href: '/notes', label: 'Notes & Évaluations', icon: Pencil },
      { href: '/import-content', label: 'Import de Contenu', icon: FileUp },
    ]
  },
  {
    title: 'Analyse & Rapports',
    items: [
      { href: '/bulletins', label: 'Bulletins', icon: FileText },
      { href: '/sequential-results', label: 'Résultats Séquentiels', icon: FileSpreadsheet },
      { href: '/reports', label: 'Rapports & Stats', icon: BarChart3 },
      { href: '/professional-reports', label: 'Rapports Pro.', icon: Briefcase },
    ]
  }
];

export function SidebarNav() {
  const pathname = usePathname()
  const { state, isMobile, setOpenMobile } = useSidebar()
  const { user, logout } = useAuth();
  
  const isLinkActive = (href: string) => {
    return href === '/dashboard' ? pathname === href : pathname.startsWith(href)
  }

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
          <div className="p-2.5 rounded-lg bg-primary">
            <GraduationCap className="text-primary-foreground h-6 w-6" />
          </div>
          <div className={state === 'collapsed' ? 'hidden' : ''}>
            <span className="font-bold text-lg font-headline text-primary">MaClasse 2Pro</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <nav className="flex flex-col gap-2">
           {navGroups.map((group) => (
             <Collapsible key={group.title} defaultOpen={group.items.some(item => isLinkActive(item.href))}>
                <CollapsibleTrigger 
                  className={cn(
                    "flex items-center justify-between w-full p-2 rounded-md text-sm font-semibold text-sidebar-foreground/70 hover:bg-sidebar-accent",
                    state === 'collapsed' && 'justify-center'
                  )}
                  disabled={state === 'collapsed'}
                >
                  <span className={cn(state === 'collapsed' && 'hidden')}>{group.title}</span>
                  <ChevronDown className={cn("h-4 w-4 transition-transform [&[data-state=open]]:-rotate-180", state === 'collapsed' && 'hidden')} />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-1 mt-1">
                   {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleLinkClick}
                      className={cn(
                        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        isLinkActive(item.href)
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        state === 'collapsed' && 'justify-center'
                      )}
                      title={state === 'collapsed' ? item.label : undefined}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className={state === 'collapsed' ? 'hidden' : ''}>{item.label}</span>
                    </Link>
                  ))}
                </CollapsibleContent>
             </Collapsible>
           ))}
        </nav>
      </SidebarContent>
       <SidebarFooter>
        <SidebarSeparator />
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                        <AvatarImage src={user?.photoURL || `https://placehold.co/40x40?text=${user?.displayName?.charAt(0)}`} alt="User avatar" data-ai-hint="person" />
                        <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className={`flex flex-col items-start ${state === 'collapsed' ? 'hidden' : ''}`}>
                            <span className="font-semibold text-sm font-headline">{user?.displayName}</span>
                            <span className="text-xs text-muted-foreground">{user?.email}</span>
                        </div>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-56 mb-2">
                <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                <DropdownMenuSeparator/>
                <DropdownMenuItem asChild>
                    <Link href="/profile" onClick={handleLinkClick}>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profil</span>
                    </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem onClick={() => {
                    logout();
                    handleLinkClick();
                 }}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Déconnexion</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </>
  )
}
