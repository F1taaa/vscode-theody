"use client"

import { useState, useCallback, useMemo } from "react"
import type { FileItem, OpenTab } from "@/types/portfolio"
import { useLocalStorage } from "./useLocalStorage"
import { useDebounce } from "./useDebounce"

export function usePortfolioState() {
  const [openTabs, setOpenTabs] = useLocalStorage<OpenTab[]>("portfolio-open-tabs", [])
  const [activeTab, setActiveTab] = useLocalStorage<string>("portfolio-active-tab", "")
  const [expandedFolders, setExpandedFolders] = useLocalStorage<string[]>("portfolio-expanded-folders", ["projects"])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState({ isLoading: false, message: "" })

  // Debounce search query for better performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  // Convert expandedFolders array to Set for better performance
  const expandedFoldersSet = useMemo(() => new Set(expandedFolders), [expandedFolders])

  const openFile = useCallback(
    async (file: FileItem) => {
      if (file.type === "folder") return

      // Check if tab is already open
      const existingTab = openTabs.find((tab) => tab.id === file.id)
      if (existingTab) {
        setActiveTab(file.id)
        return
      }

      // Show loading state
      setIsLoading({ isLoading: true, message: `Opening ${file.name}...` })

      try {
        // Simulate loading delay for better UX
        await new Promise((resolve) => setTimeout(resolve, 300))

        const newTab: OpenTab = {
          id: file.id,
          name: file.name,
          content: file.content,
          language: file.language || "text",
          path: file.path || file.name,
          isLoading: false,
        }

        setOpenTabs((prev) => [...prev, newTab])
        setActiveTab(file.id)
      } finally {
        setIsLoading({ isLoading: false })
      }
    },
    [openTabs, setOpenTabs, setActiveTab],
  )

  const closeTab = useCallback(
    (tabId: string) => {
      const tabIndex = openTabs.findIndex((tab) => tab.id === tabId)
      const newTabs = openTabs.filter((tab) => tab.id !== tabId)
      setOpenTabs(newTabs)

      // If we're closing the active tab, switch to another tab
      if (activeTab === tabId) {
        if (newTabs.length > 0) {
          // If there was a tab before the closed one, select it
          // Otherwise select the tab that's now at the same index
          const newActiveIndex = tabIndex > 0 ? tabIndex - 1 : 0
          setActiveTab(newTabs[newActiveIndex]?.id || "")
        } else {
          setActiveTab("")
        }
      }
    },
    [activeTab, openTabs, setOpenTabs, setActiveTab],
  )

  const toggleFolder = useCallback(
    (folderId: string) => {
      const newSet = new Set(expandedFoldersSet)
      if (newSet.has(folderId)) {
        newSet.delete(folderId)
      } else {
        newSet.add(folderId)
      }
      setExpandedFolders(Array.from(newSet))
    },
    [expandedFoldersSet, setExpandedFolders],
  )

  const switchTab = useCallback(
    async (tabId: string) => {
      if (activeTab === tabId) return

      setIsLoading({ isLoading: true, message: "Loading..." })

      try {
        // Simulate tab switching delay
        await new Promise((resolve) => setTimeout(resolve, 150))
        setActiveTab(tabId)
      } finally {
        setIsLoading({ isLoading: false })
      }
    },
    [activeTab, setActiveTab],
  )

  return {
    openTabs,
    activeTab,
    expandedFolders: expandedFoldersSet,
    searchQuery,
    debouncedSearchQuery,
    isLoading,
    openFile,
    closeTab,
    toggleFolder,
    switchTab,
    setSearchQuery,
  }
}
