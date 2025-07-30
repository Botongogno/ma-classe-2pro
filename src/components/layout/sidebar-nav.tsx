
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react';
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
  FileUp,
  Wifi,
  WifiOff
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '../ui/button'
import { useAuth } from '@/context/AuthContext'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import { useAppContext } from '@/context/AppContext';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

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

interface SidebarNavProps {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

const OnlineStatusIndicator = () => {
  const isOnline = useOnlineStatus();
  const Icon = isOnline ? Wifi : WifiOff;
  const text = isOnline ? "En ligne" : "Hors ligne";
  const color = isOnline ? "text-green-500" : "text-muted-foreground";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
           <div className={cn("flex items-center gap-2 text-xs", color)}>
            <Icon className="h-4 w-4" />
            <span>{text}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{isOnline ? "Vos données sont synchronisées." : "Les données sont sauvegardées localement."}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function SidebarNav({ isMobile = false, onLinkClick }: SidebarNavProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth();
  const { activeSchoolId, getSchoolById } = useAppContext();

  const activeSchool = getSchoolById(activeSchoolId);
  
  const isLinkActive = (href: string) => {
    return href === '/dashboard' ? pathname === href : pathname.startsWith(href)
  }
  
  return (
    <aside className={cn(
      "flex h-screen flex-col border-r bg-sidebar text-sidebar-foreground",
      isMobile ? "w-full" : "w-72 hidden lg:flex print-hidden"
    )}>
      <div className="flex h-14 items-center border-b p-4 border-sidebar-border">
         <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-primary">
            <GraduationCap className="text-primary-foreground h-6 w-6" />
          </div>
          <div>
            <span className="font-bold text-lg font-headline text-sidebar-foreground">MaClasse 2Pro</span>
          </div>
        </div>
      </div>

       <div className="p-4 space-y-2 border-b border-sidebar-border">
          <span className="text-xs font-semibold text-sidebar-foreground/70">Établissement Actif</span>
          <div className="p-2 rounded-md bg-black/20 text-center">
            {activeSchool ? (
              <span className="font-bold text-sidebar-foreground">{activeSchool.name}</span>
            ) : (
              <span className="text-sm italic text-sidebar-foreground/50">Aucun</span>
            )}
          </div>
      </div>


      <div className="flex-1 overflow-y-auto p-4">
        <nav className="flex flex-col gap-2">
           {navGroups.map((group) => (
             <Collapsible key={group.title} defaultOpen={group.items.some(item => isLinkActive(item.href))}>
                <CollapsibleTrigger 
                  className="flex items-center justify-between w-full p-2 rounded-md text-sm font-semibold text-sidebar-foreground/70 hover:bg-sidebar-accent"
                >
                  <span>{group.title}</span>
                  <ChevronDown className="h-4 w-4 transition-transform [&[data-state=open]]:-rotate-180"/>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-1 mt-1">
                   {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onLinkClick}
                      className={cn(
                        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        isLinkActive(item.href)
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      )}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </CollapsibleContent>
             </Collapsible>
           ))}
        </nav>
      </div>
       <div className="mt-auto border-t p-2 border-sidebar-border">
        <div className="flex justify-between items-center p-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="w-full justify-start p-2 h-auto text-left hover:bg-sidebar-accent">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                            <AvatarImage src={user?.photoURL || `https://placehold.co/40x40?text=${user?.displayName?.charAt(0)}`} alt="User avatar" data-ai-hint="person" />
                            <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col items-start overflow-hidden">
                                <span className="font-semibold text-sm font-headline truncate">{user?.displayName}</span>
                                <span className="text-xs text-muted-foreground truncate">{user?.email}</span>
                            </div>
                        </div>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="start" className="w-56 mb-2">
                    <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                    <DropdownMenuSeparator/>
                    <DropdownMenuItem asChild>
                        <Link href="/profile" onClick={onLinkClick}>
                            <User className="mr-2 h-4 w-4" />
                            <span>Profil</span>
                        </Link>
                    </DropdownMenuItem>
                     <DropdownMenuItem onClick={() => { logout(); if(onLinkClick) onLinkClick(); }}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Déconnexion</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <OnlineStatusIndicator />
        </div>
      </div>
    </aside>
  )
}
