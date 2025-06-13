"use client"

import { ChevronRight, Home } from "lucide-react"

interface BreadcrumbProps {
  path: string
}

export function Breadcrumb({ path }: BreadcrumbProps) {
  const pathSegments = path.split("/").filter(Boolean)

  return (
    <div className="flex items-center gap-1 px-4 py-2 text-xs text-[#cccccc]">
      <Home className="w-3 h-3" />
      <span>portfolio</span>
      {pathSegments.map((segment, index) => (
        <div key={index} className="flex items-center gap-1">
          <ChevronRight className="w-3 h-3 text-[#6a6a6a]" />
          <span className={index === pathSegments.length - 1 ? "text-[#ffffff]" : "text-[#cccccc]"}>{segment}</span>
        </div>
      ))}
    </div>
  )
}
