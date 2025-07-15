import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  className?: string
  children?: ReactNode
}

const PageHeader: FC<PageHeaderProps> = ({ title, className, children }) => {
  return (
    <header className={cn("flex items-center justify-between mb-8", className)}>
      <h1 className="text-3xl font-bold font-headline text-primary">{title}</h1>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </header>
  )
}

export default PageHeader
