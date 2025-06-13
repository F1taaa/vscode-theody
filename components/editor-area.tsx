"use client"

import React, { memo, Suspense, useState, useEffect, useCallback, useMemo } from "react"
import { X } from "lucide-react"
import type { OpenTab } from "@/types/portfolio"
import { Breadcrumb } from "./breadcrumb"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ContentSkeleton } from "@/components/loading-states/content-skeleton"
import { ErrorBoundary } from "@/components/error-boundary"

// Lazy load content components for better performance
const ProjectContent = React.lazy(() =>
  import("./content/project-content").then((module) => ({ default: module.ProjectContent }))
)
const AboutContent = React.lazy(() =>
  import("./content/about-content").then((module) => ({ default: module.AboutContent }))
)
const SkillsContent = React.lazy(() =>
  import("./content/skills-content").then((module) => ({ default: module.SkillsContent }))
)
const ExperienceContent = React.lazy(() =>
  import("./content/experience-content").then((module) => ({ default: module.ExperienceContent }))
)
const ContactContent = React.lazy(() =>
  import("./content/contact-content").then((module) => ({ default: module.ContactContent }))
)

// Types for better type safety
interface NavigationCard {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  color: string
  onClick: () => void
}

interface EditorAreaProps {
  openTabs: OpenTab[]
  activeTab: string
  onTabClick: (tabId: string) => void
  onTabClose: (tabId: string) => void
  activeContent?: OpenTab
  isLoading?: boolean
  onNavigationClick?: (sectionId: string) => void
}

// Memoized TabItem component with better error handling
const TabItem = memo(({
  tab,
  isActive,
  onTabClick,
  onTabClose,
}: {
  tab: OpenTab
  isActive: boolean
  onTabClick: (tabId: string) => void
  onTabClose: (tabId: string) => void
}) => {
  const handleTabClick = useCallback(() => {
    try {
      onTabClick(tab.id)
    } catch (error) {
      console.error('Error clicking tab:', error)
    }
  }, [tab.id, onTabClick])

  const handleTabClose = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      onTabClose(tab.id)
    } catch (error) {
      console.error('Error closing tab:', error)
    }
  }, [tab.id, onTabClose])

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 border-r border-[#2d2d30] cursor-pointer text-sm whitespace-nowrap transition-colors ${
        isActive 
          ? "bg-[#1e1e1e] text-[#ffffff]" 
          : "bg-[#2d2d30] text-[#969696] hover:text-[#cccccc]"
      }`}
      onClick={handleTabClick}
      role="tab"
      tabIndex={0}
      aria-selected={isActive}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleTabClick()
        }
      }}
    >
      <span className="truncate max-w-[8rem]" title={tab.name}>
        {tab.name}
      </span>
      {tab.isLoading && <LoadingSpinner size="sm" />}
      <button
        onClick={handleTabClose}
        className="hover:bg-[#3e3e42] rounded p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-[#667eea]"
        aria-label={`Close ${tab.name}`}
        type="button"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  )
})

TabItem.displayName = "TabItem"

// Navigation card component for better organization
const NavigationCard = memo(({ card }: { card: NavigationCard }) => (
  <div
    className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6 hover:border-[#667eea] hover:bg-[#2a2d2e] transition-all cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#667eea]"
    onClick={card.onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        card.onClick()
      }
    }}
    aria-label={`Navigate to ${card.title}`}
  >
    <div className={`${card.color} mb-4 group-hover:scale-110 transition-transform`}>
      {card.icon}
    </div>
    <h3 className="text-white font-semibold mb-2 group-hover:text-[#667eea] transition-colors">
      {card.title}
    </h3>
    <p className="text-[#a0a0a0] text-sm">{card.description}</p>
    <div className="mt-3 text-xs text-[#667eea] opacity-0 group-hover:opacity-100 transition-opacity">
      Click to view {card.title.toLowerCase()} →
    </div>
  </div>
))

NavigationCard.displayName = "NavigationCard"

export function EditorArea({
  openTabs = [],
  activeTab = "",
  onTabClick,
  onTabClose,
  activeContent,
  isLoading = false,
  onNavigationClick,
}: EditorAreaProps) {
  // Track hydration state to prevent hydration mismatches
  const [isHydrated, setIsHydrated] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Safe navigation handler with error handling
  const handleNavigationClick = useCallback((sectionId: string) => {
    try {
      onNavigationClick?.(sectionId)
    } catch (error) {
      console.error('Navigation error:', error)
      setError('Failed to navigate. Please try again.')
    }
  }, [onNavigationClick])

  // Safe window access for resume download
  const handleResumeDownload = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        window.open("/Bayalas-Resume.pdf", "_blank")
      }
    } catch (error) {
      console.error('Resume download error:', error)
      setError('Failed to download resume. Please try again.')
    }
  }, [])

  // Memoized navigation cards for better performance
  const navigationCards = useMemo((): NavigationCard[] => [
    {
      id: 'projects',
      title: 'Projects',
      description: 'Explore my latest work and applications',
      color: 'text-[#f39c12]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      ),
      onClick: () => handleNavigationClick('projects')
    },
    {
      id: 'about',
      title: 'About',
      description: 'Learn more about my background and experience',
      color: 'text-[#3498db]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
      onClick: () => handleNavigationClick('about')
    },
    {
      id: 'skills',
      title: 'Skills',
      description: 'Discover my technical expertise and tools',
      color: 'text-[#e74c3c]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      ),
      onClick: () => handleNavigationClick('skills')
    },
    {
      id: 'experience',
      title: 'Experience',
      description: 'View my professional work history',
      color: 'text-[#9b59b6]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
      ),
      onClick: () => handleNavigationClick('experience')
    },
    {
      id: 'contact',
      title: 'Contact',
      description: 'Get in touch for collaboration opportunities',
      color: 'text-[#2ecc71]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      ),
      onClick: () => handleNavigationClick('contact')
    },
    {
      id: 'resume',
      title: 'Resume',
      description: 'Download my latest resume and CV',
      color: 'text-[#f39c12]',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      ),
      onClick: handleResumeDownload
    }
  ], [handleNavigationClick, handleResumeDownload])

  // Render welcome screen content
  const renderWelcomeContent = useCallback(() => (
    <div className="flex-1 p-8 max-w-6xl mx-auto">
      {/* Error Display */}
      {error && (
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-6">
          <p className="text-red-300">{error}</p>
          <button
            onClick={() => setError(null)}
            className="mt-2 text-sm text-red-200 hover:text-red-100 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-2xl border border-[#3e3e42] p-8 mb-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to my portfolio!
          </h1>
          <p className="text-[#d4d4d4] leading-relaxed max-w-2xl mx-auto mb-6">
            Explore my projects, skills, and experience by navigating through the file explorer on the left or click
            on the cards below to jump to specific sections.
          </p>
          <div className="flex items-center justify-center gap-6 text-[#a0a0a0]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#28ca42] rounded-full" aria-hidden="true"></div>
              <span>Available for work</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#007acc] rounded-full" aria-hidden="true"></div>
              <span>Bacolod City, Neg. Occ.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section aria-labelledby="navigation-heading">
        <h2 id="navigation-heading" className="sr-only">Quick Navigation</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationCards.map((card) => (
            <NavigationCard key={card.id} card={card} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 text-center text-[#6a6a6a] text-sm">
        <p className="mt-2">© 2024 Theodore Bayalas. All rights reserved.</p>
      </footer>
    </div>
  ), [error, navigationCards])

  // Render dynamic content with proper error handling
  const renderDynamicContent = useCallback(() => {
    if (!activeContent?.content) {
      return (
        <div className="flex-1 p-4 text-center">
          <p className="text-[#a0a0a0]">No content available</p>
        </div>
      )
    }

    const { content } = activeContent

    try {
      switch (content.type) {
        case "project":
          return <ProjectContent project={content} />
        case "about":
          return <AboutContent about={content} />
        case "skills":
          return <SkillsContent skills={content} />
        case "experience":
          return <ExperienceContent experience={content} />
        case "contact":
          return <ContactContent contact={content} />
        default:
          return (
            <div className="flex-1 p-4 overflow-auto">
              <pre className="text-[#d4d4d4] text-sm whitespace-pre-wrap">
                {JSON.stringify(content, null, 2)}
              </pre>
            </div>
          )
      }
    } catch (error) {
      console.error('Error rendering content:', error)
      return (
        <div className="flex-1 p-4 text-center">
          <p className="text-red-300">Error loading content. Please try again.</p>
        </div>
      )
    }
  }, [activeContent])

  // Main content rendering function
  const renderContent = useCallback(() => {
    if (isLoading) {
      return <ContentSkeleton />
    }

    if (!activeContent) {
      return renderWelcomeContent()
    }

    // Only render dynamic content after hydration
    if (!isHydrated) {
      return <ContentSkeleton />
    }

    return (
      <ErrorBoundary>
        <Suspense fallback={<ContentSkeleton />}>
          {renderDynamicContent()}
        </Suspense>
      </ErrorBoundary>
    )
  }, [isLoading, activeContent, isHydrated, renderWelcomeContent, renderDynamicContent])

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Tabs */}
      {openTabs.length > 0 && (
        <div 
          className="flex overflow-x-auto bg-[#2d2d30] border-b border-[#2d2d30] flex-shrink-0 scrollbar-thin"
          role="tablist"
          aria-label="Open files"
        >
          {openTabs.map((tab) => (
            <TabItem
              key={tab.id}
              tab={tab}
              isActive={activeTab === tab.id}
              onTabClick={onTabClick}
              onTabClose={onTabClose}
            />
          ))}
        </div>
      )}

      {/* Breadcrumb */}
      {activeContent && (
        <div className="bg-[#2d2d30] border-b border-[#2d2d30] flex-shrink-0">
          <Breadcrumb path={activeContent.path} />
        </div>
      )}

      {/* Content Area - Only this scrolls */}
      <div className="flex-1 bg-[#1e1e1e] overflow-auto">
        {renderContent()}
      </div>
    </div>
  )
}