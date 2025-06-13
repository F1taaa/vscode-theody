"use client"

import { useMemo, useCallback } from "react"
import { FileExplorer } from "./file-explorer"
import { EditorArea } from "./editor-area"
import { StatusBar } from "./status-bar"
import { ThemeProvider } from "./theme-provider"
import { ErrorBoundary } from "./error-boundary"
import { LoadingSpinner } from "./ui/loading-spinner"
import { usePortfolioState } from "@/hooks/usePortfolioState"
import { portfolioData } from "@/data/portfolio-data"
import type { FileItem } from "@/types/portfolio"

export function VSCodePortfolio() {
  const {
    openTabs,
    activeTab,
    expandedFolders,
    searchQuery,
    debouncedSearchQuery,
    isLoading,
    openFile,
    closeTab,
    toggleFolder,
    switchTab,
    setSearchQuery,
  } = usePortfolioState()

  // Function to find and open files by section
  const handleNavigationClick = useCallback(
    (sectionId: string) => {
      let fileToOpen: FileItem | undefined

      switch (sectionId) {
        case "projects":
          // Open the first project file
          fileToOpen = portfolioData.find((f) => f.id === "projects")?.children?.find((f) => f.id === "ecommerce-app")
          break
        case "about":
          fileToOpen = portfolioData.find((f) => f.id === "about")?.children?.find((f) => f.id === "personal-info")
          break
        case "skills":
          fileToOpen = portfolioData.find((f) => f.id === "skills")?.children?.find((f) => f.id === "technical-skills")
          break
        case "experience":
          fileToOpen = portfolioData.find((f) => f.id === "experience")?.children?.find((f) => f.id === "work-history")
          break
        case "contact":
          fileToOpen = portfolioData.find((f) => f.id === "contact")?.children?.find((f) => f.id === "contact-info")
          break
        default:
          return
      }

      if (fileToOpen) {
        // Ensure the parent folder is expanded
        const parentFolder = portfolioData.find((f) => f.id === sectionId)
        if (parentFolder && !expandedFolders.has(parentFolder.id)) {
          toggleFolder(parentFolder.id)
        }

        // Open the file
        openFile(fileToOpen)
      }
    },
    [portfolioData, expandedFolders, toggleFolder, openFile],
  )

  // Filter files based on debounced search query
  const filteredFiles = useMemo(() => {
    if (!debouncedSearchQuery) return portfolioData

    const filterFiles = (files: typeof portfolioData): typeof portfolioData => {
      return files.reduce(
        (acc, file) => {
          if (file.type === "folder") {
            const filteredChildren = filterFiles(file.children || [])
            if (filteredChildren.length > 0 || file.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())) {
              acc.push({
                ...file,
                children: filteredChildren,
              })
            }
          } else if (file.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())) {
            acc.push(file)
          }
          return acc
        },
        [] as typeof portfolioData,
      )
    }

    return filterFiles(portfolioData)
  }, [debouncedSearchQuery])

  const activeTabContent = useMemo(() => openTabs.find((tab) => tab.id === activeTab), [openTabs, activeTab])

  return (
    <ThemeProvider>
      <ErrorBoundary>
        <div className="h-screen bg-[#1e1e1e] text-[#d4d4d4] font-mono flex flex-col overflow-hidden">
          {/* Title Bar */}
          <div className="h-8 bg-[#323233] flex items-center px-4 text-sm border-b border-[#2d2d30] flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#28ca42]"></div>
            </div>
            <div className="flex-1 text-center flex items-center justify-center gap-2">
              Theody's Portfolio
              {isLoading.isLoading && (
                <>
                  <LoadingSpinner size="sm" />
                  {isLoading.message && <span className="text-xs text-[#a0a0a0]">{isLoading.message}</span>}
                </>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 md:w-80 bg-[#252526] border-r border-[#2d2d30] flex flex-col flex-shrink-0">
              <div className="p-2 text-xs uppercase tracking-wide text-[#cccccc] bg-[#2d2d30] flex-shrink-0">
                Explorer
              </div>
              <div className="flex-1 overflow-hidden">
                <FileExplorer
                  files={filteredFiles}
                  onFileClick={openFile}
                  expandedFolders={expandedFolders}
                  onToggleFolder={toggleFolder}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  isLoading={isLoading.isLoading}
                />
              </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <EditorArea
                openTabs={openTabs}
                activeTab={activeTab}
                onTabClick={switchTab}
                onTabClose={closeTab}
                activeContent={activeTabContent}
                isLoading={isLoading.isLoading}
                onNavigationClick={handleNavigationClick}
              />
            </div>
          </div>

          {/* Status Bar */}
          <StatusBar activeTab={activeTabContent} />
        </div>
      </ErrorBoundary>
    </ThemeProvider>
  )
}
