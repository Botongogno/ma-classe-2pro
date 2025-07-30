
'use client';

import React, { useState } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { Button } from '@/components/ui/button'
import { Bell, PanelLeft } from 'lucide-react'
import { AppProvider } from '@/context/AppContext'
import { AuthProvider } from '@/context/AuthContext'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useIsMobile } from '@/hooks/use-mobile';

function MobileHeader({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) {
    return (
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:hidden print-hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-sidebar text-sidebar-foreground border-sidebar-border">
            <SidebarNav isMobile={true} onLinkClick={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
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
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AuthProvider>
        <AppProvider>
            <div className="flex min-h-screen w-full bg-background">
                <SidebarNav />
                <div className="flex flex-1 flex-col">
                    <MobileHeader open={mobileMenuOpen} setOpen={setMobileMenuOpen} />
                    <main className="flex-1 p-4 sm:p-6 lg:p-8 print:p-0">
                        {children}
                    </main>
                </div>
            </div>
        </AppProvider>
    </AuthProvider>
  )
}
