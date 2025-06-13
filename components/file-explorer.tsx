"use client"

import { useState, useMemo, memo, useEffect } from "react"
import {
  ChevronRight,
  ChevronDown,
  Search,
  X,
  File,
  FolderOpen,
  User,
  Settings,
  Briefcase,
  Mail,
  ShoppingCart,
  CheckSquare,
  Globe,
  FileText,
  Zap,
  TrendingUp,
  Phone,
} from "lucide-react"
import type { FileItem } from "@/types/portfolio"
import { FileExplorerSkeleton } from "@/components/loading-states/file-explorer-skeleton"

interface FileExplorerProps {
  files: FileItem[]
  onFileClick: (file: FileItem) => void
  expandedFolders: Set<string>
  onToggleFolder: (folderId: string) => void
  level?: number
  searchQuery: string
  onSearchChange: (query: string) => void
  isLoading?: boolean
}

// Memoized file item component for better performance
const FileItemComponent = memo(
  ({
    file,
    level,
    expandedFolders,
    onFileClick,
    onToggleFolder,
    searchQuery,
  }: {
    file: FileItem
    level: number
    expandedFolders: Set<string>
    onFileClick: (file: FileItem) => void
    onToggleFolder: (folderId: string) => void
    searchQuery: string
  }) => {
    const getIcon = (iconName: string, fileType?: string, fileName?: string) => {
      const iconMap: { [key: string]: any } = {
        FolderOpen,
        User,
        Settings,
        Briefcase,
        Mail,
        ShoppingCart,
        CheckSquare,
        Globe,
        FileText,
        Zap,
        TrendingUp,
        Phone,
        File,
      }

      const IconComponent = iconMap[iconName] || File

      const getIconColor = () => {
        if (fileType === "folder") {
          if (fileName?.toLowerCase().includes("project")) return "text-[#f39c12]"
          if (fileName?.toLowerCase().includes("about")) return "text-[#3498db]"
          if (fileName?.toLowerCase().includes("skill")) return "text-[#e74c3c]"
          if (fileName?.toLowerCase().includes("experience")) return "text-[#9b59b6]"
          if (fileName?.toLowerCase().includes("contact")) return "text-[#2ecc71]"
          return "text-[#f39c12]"
        }

        if (fileName?.endsWith(".tsx") || fileName?.endsWith(".jsx")) return "text-[#61dafb]"
        if (fileName?.endsWith(".ts") || fileName?.endsWith(".js")) return "text-[#f7df1e]"
        if (fileName?.endsWith(".json")) return "text-[#cbcb41]"
        if (fileName?.endsWith(".css") || fileName?.endsWith(".scss")) return "text-[#1572b6]"
        if (fileName?.endsWith(".html")) return "text-[#e34f26]"

        return "text-[#6a9955]"
      }

      const colorClass = getIconColor()
      return <IconComponent className={`w-4 h-4 ${colorClass}`} />
    }

    const isHighlighted = searchQuery && file.name.toLowerCase().includes(searchQuery.toLowerCase())

    return (
      <div>
        <div
          className={`flex items-center gap-2 px-2 py-1 hover:bg-[#2a2d2e] cursor-pointer text-sm transition-colors ${
            isHighlighted ? "bg-[#3e3e42]" : ""
          }`}
          style={{ paddingLeft: `${8 + level * 16}px` }}
          onClick={() => {
            if (file.type === "folder") {
              onToggleFolder(file.id)
            } else {
              onFileClick(file)
            }
          }}
        >
          {file.type === "folder" && (
            <div className="w-4 h-4 flex items-center justify-center">
              {expandedFolders.has(file.id) ? (
                <ChevronDown className="w-3 h-3 transition-transform" />
              ) : (
                <ChevronRight className="w-3 h-3 transition-transform" />
              )}
            </div>
          )}
          <div className="text-[#6a9955]">{getIcon(file.icon, file.type, file.name)}</div>
          <span className={`${file.type === "folder" ? "text-[#cccccc]" : "text-[#d4d4d4]"} truncate`}>
            {file.name}
          </span>
        </div>

        {file.type === "folder" && file.children && expandedFolders.has(file.id) && (
          <div className="transition-all duration-200 ease-in-out">
            {file.children.map((child) => (
              <FileItemComponent
                key={child.id}
                file={child}
                level={level + 1}
                expandedFolders={expandedFolders}
                onFileClick={onFileClick}
                onToggleFolder={onToggleFolder}
                searchQuery={searchQuery}
              />
            ))}
          </div>
        )}
      </div>
    )
  },
)

FileItemComponent.displayName = "FileItemComponent"

export function FileExplorer({
  files,
  onFileClick,
  expandedFolders,
  onToggleFolder,
  level = 0,
  searchQuery,
  onSearchChange,
  isLoading = false,
}: FileExplorerProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Ensure component is mounted before rendering interactive elements
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Filter files based on search query with memoization
  const filteredFiles = useMemo(() => {
    if (!searchQuery) return files

    const filterFiles = (files: FileItem[]): FileItem[] => {
      return files.reduce((acc: FileItem[], file) => {
        if (file.type === "folder") {
          const filteredChildren = filterFiles(file.children || [])
          if (filteredChildren.length > 0 || file.name.toLowerCase().includes(searchQuery.toLowerCase())) {
            acc.push({
              ...file,
              children: filteredChildren,
            })
          }
        } else if (file.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          acc.push(file)
        }
        return acc
      }, [])
    }

    return filterFiles(files)
  }, [files, searchQuery])

  // Show loading state or skeleton during SSR and initial mount
  if (isLoading || !isMounted) {
    if (level === 0) {
      return <FileExplorerSkeleton />
    }
    return null
  }

  return (
    <div className="h-full flex flex-col">
      {/* Search Bar - only show at top level */}
      {level === 0 && (
        <div className="p-2 border-b border-[#2d2d30] flex-shrink-0">
          <div
            className={`flex items-center gap-2 px-2 py-1 rounded border transition-colors ${
              isSearchFocused ? "border-[#007acc] bg-[#1e1e1e]" : "border-[#3e3e42] bg-[#2d2d30]"
            }`}
          >
            <Search className="w-3 h-3 text-[#6a6a6a] flex-shrink-0" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="flex-1 bg-transparent text-xs text-[#d4d4d4] placeholder-[#6a6a6a] outline-none min-w-0"
              // Prevent hydration mismatch by ensuring consistent initial state
              autoComplete="off"
              spellCheck="false"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="text-[#6a6a6a] hover:text-[#d4d4d4] transition-colors flex-shrink-0"
                type="button"
                aria-label="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* File Tree */}
      <div className="flex-1 overflow-auto">
        {filteredFiles.length === 0 && searchQuery ? (
          <div className="p-4 text-center text-[#6a6a6a] text-sm">
            No files found matching &quot;{searchQuery}&quot;
          </div>
        ) : (
          filteredFiles.map((file) => (
            <FileItemComponent
              key={file.id}
              file={file}
              level={level}
              expandedFolders={expandedFolders}
              onFileClick={onFileClick}
              onToggleFolder={onToggleFolder}
              searchQuery={searchQuery}
            />
          ))
        )}
      </div>
    </div>
  )
}