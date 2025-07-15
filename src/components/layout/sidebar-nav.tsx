'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookMarked, Users, LayoutDashboard, Presentation, Calendar, Edit, Building2 } from 'lucide-react'

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/schools', label: 'Établissements', icon: Building2 },
  { href: '/classes', label: 'Classes', icon: Users },
  { href: '/roll-call', label: 'Appel consolidé', icon: Presentation },
  { href: '/notes', label: 'Saisie des notes', icon: Edit },
  { href: '/timetable', label: 'Emploi du temps', icon: Calendar },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
          <div className="p-2.5 rounded-lg bg-primary">
            <BookMarked className="text-primary-foreground h-6 w-6" />
          </div>
          <span className="font-bold text-xl font-headline text-primary">MaClasse 2Pro</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                size="lg"
                isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
                tooltip={{children: item.label, side: 'right', align: 'center'}}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <div className="flex items-center justify-between gap-3 p-2">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://placehold.co/40x40" alt="User avatar" data-ai-hint="person" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sm font-headline">Jean Dupont</span>
              <span className="text-xs text-muted-foreground">professeur@academie.fr</span>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </>
  )
}
