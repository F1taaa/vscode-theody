"use client"

import type { OpenTab } from "./vscode-portfolio"

interface StatusBarProps {
  activeTab?: OpenTab
}

export function StatusBar({ activeTab }: StatusBarProps) {
  return (
    <div className="h-6 bg-[#007acc] flex items-center justify-between px-4 text-xs text-white">
      <div className="flex items-center gap-4">
        <span>🌐 theodore-bayalas.dev</span>
        {activeTab && (
          <>
            <span>•</span>
            <span>{activeTab.language}</span>
            <span>•</span>
            <span>{activeTab.name}</span>
          </>
        )}
      </div>
      <div className="flex items-center gap-4">
        <span>UTF-8</span>
        <span>LF</span>
        <span>Spaces: 2</span>
        <span>TypeScript React</span>
      </div>
    </div>
  )
}
