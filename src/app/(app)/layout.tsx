
'use client';

import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { Button } from '@/components/ui/button'
import { Bell } from 'lucide-react'
import { AppProvider } from '@/context/AppContext'
import { AuthProvider } from '@/context/AuthContext'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
        <AppProvider>
        <SidebarProvider defaultOpen={true}>
            <Sidebar variant="sidebar" side="left">
            <SidebarNav />
            </Sidebar>
            <SidebarInset>
            <header className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b">
                <SidebarTrigger />
                <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notifications</span>
                </Button>
                </div>
            </header>
            <main className="p-4 sm:p-6 lg:p-8">
                {children}
            </main>
            </SidebarInset>
        </SidebarProvider>
        </AppProvider>
    </AuthProvider>
  )
}
