import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  subtitle?: string
  className?: string
  children?: ReactNode
}

const PageHeader: FC<PageHeaderProps> = ({ title, subtitle, className, children }) => {
  return (
    <header className={cn("flex items-center justify-between mb-6 print-hidden", className)}>
      <div>
        <h1 className="text-3xl font-bold font-headline title-shine">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </header>
  )
}

export default PageHeader
