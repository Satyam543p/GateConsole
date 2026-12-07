"use client"

import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  // Match the logic in SiteNav: hide navigation padding for active tests
  const isTestRoute = /^\/tests\/[^/]+$/.test(pathname)

  return (
    <div 
      className={cn(
        "min-w-0 flex-1 flex flex-col relative bg-transparent z-10 min-h-screen",
        isTestRoute ? "w-full" : "w-full md:w-[calc(100%-4rem)] md:ml-16 pt-[60px] md:pt-0 pb-[88px] md:pb-12"
      )}
    >
      {children}
    </div>
  )
}
