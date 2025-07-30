
'use client';

import React, { useState } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { Button } from '@/components/ui/button'
import { Bell, PanelLeft } from 'lucide-react'
import { AppProvider } from '@/context/AppContext'
import { AuthProvider } from '@/context/AuthContext'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'

function MobileHeader({ onMenuClick }: { onMenuClick: () => void }) {
    return (
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:hidden print-hidden">
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onMenuClick}>
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Ouvrir le menu</span>
          </Button>
        </SheetTrigger>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
        </div>
      </header>
    );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AuthProvider>
        <AppProvider>
            <div className="flex min-h-screen w-full bg-background">
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SidebarNav isMobile={false} />
                    <div className="flex flex-1 flex-col">
                        <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />
                        <main className="flex-1 p-4 sm:p-6 lg:p-8 print:p-0">
                            {children}
                        </main>
                    </div>
                    <SheetContent side="left" className="p-0 w-72 bg-sidebar text-sidebar-foreground border-sidebar-border">
                         <SheetTitle className="sr-only">Menu Principal</SheetTitle>
                         <SidebarNav isMobile={true} onLinkClick={() => setMobileMenuOpen(false)} />
                    </SheetContent>
                </Sheet>
            </div>
        </AppProvider>
    </AuthProvider>
  )
}
