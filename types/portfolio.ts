export interface FileItem {
  id: string
  name: string
  type: "file" | "folder"
  icon: string
  children?: FileItem[]
  content?: any
  language?: string
  path?: string
}

export interface OpenTab {
  id: string
  name: string
  content: any
  language: string
  path: string
  isDirty?: boolean
  isLoading?: boolean
}

export interface LoadingState {
  isLoading: boolean
  message?: string
}

export interface AppState {
  openTabs: OpenTab[]
  activeTab: string
  expandedFolders: Set<string>
  searchQuery: string
  isLoading: LoadingState
}
