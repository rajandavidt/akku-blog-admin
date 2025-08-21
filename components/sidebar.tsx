"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Tag,
  ImageIcon,
  MessageSquare,
  Users,
  ChevronDown,
  Menu,
} from "lucide-react"

type ActivePage =
  | "dashboard"
  | "posts"
  | "add-post"
  | "categories"
  | "tags"
  | "media"
  | "comments"
  | "authors"
  | "add-author"

interface SidebarProps {
  activePage: ActivePage
  onPageChange: (page: ActivePage) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ activePage, onPageChange, collapsed, onToggleCollapse }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(["Posts", "Media"])

  const toggleExpanded = (label: string) => {
    if (collapsed) return
    setExpandedItems((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
  }

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      page: "dashboard" as ActivePage,
    },
    {
      icon: FileText,
      label: "Posts",
      subItems: [
        { label: "All Posts", page: "posts" as ActivePage },
        { label: "Add New", page: "add-post" as ActivePage },
      ],
    },
    {
      icon: FolderOpen,
      label: "Categories",
      page: "categories" as ActivePage,
    },
    {
      icon: Tag,
      label: "Tags",
      page: "tags" as ActivePage,
    },
    {
      icon: ImageIcon,
      label: "Media",
      subItems: [
        { label: "Library", page: "media" as ActivePage },
        { label: "Add New", page: "media" as ActivePage },
      ],
    },
    {
      icon: MessageSquare,
      label: "Comments",
      page: "comments" as ActivePage,
    },
    {
      icon: Users,
      label: "Authors",
      subItems: [
        { label: "All Authors", page: "authors" as ActivePage },
        { label: "Add New", page: "add-author" as ActivePage },
      ],
    },
  ]

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">Blog Admin</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-105"
        >
          <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item, index) => (
          <div key={index}>
            <button
              onClick={() => {
                if (item.subItems) {
                  toggleExpanded(item.label)
                } else if (item.page) {
                  onPageChange(item.page)
                }
              }}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-all duration-200 group ${
                activePage === item.page
                  ? "bg-brand-50 text-brand-700 border-l-4 border-brand-600 dark:bg-brand-900/20 dark:text-brand-400 shadow-sm"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-brand-600 dark:hover:text-brand-400"
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon
                  className={`h-5 w-5 transition-colors ${
                    activePage === item.page
                      ? "text-brand-600 dark:text-brand-400"
                      : "group-hover:text-brand-600 dark:group-hover:text-brand-400"
                  }`}
                />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              </div>
              {!collapsed && item.subItems && (
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    expandedItems.includes(item.label) ? "rotate-0" : "-rotate-90"
                  } ${activePage === item.page ? "text-brand-600" : "group-hover:text-brand-600"}`}
                />
              )}
            </button>

            {/* Sub-items */}
            {!collapsed && item.subItems && expandedItems.includes(item.label) && (
              <div className="ml-6 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {item.subItems.map((subItem, subIndex) => (
                  <button
                    key={subIndex}
                    onClick={() => onPageChange(subItem.page)}
                    className={`w-full flex items-center px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-200 group ${
                      activePage === subItem.page
                        ? "bg-brand-50 text-brand-700 border-l-2 border-brand-500 dark:bg-brand-900/20 dark:text-brand-400"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-brand-600 dark:hover:text-brand-400"
                    }`}
                  >
                    <div
                      className={`w-1 h-1 rounded-full mr-3 transition-colors ${
                        activePage === subItem.page ? "bg-brand-600" : "bg-gray-400 group-hover:bg-brand-500"
                      }`}
                    />
                    {subItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">Blog Admin v1.0</div>
        </div>
      )}
    </aside>
  )
}
