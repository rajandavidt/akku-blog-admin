"use client"

import { Search, Sun, Moon, Menu, Bell, User, Settings } from "lucide-react"
import { useState } from "react"

interface HeaderProps {
  onToggleSidebar: () => void
  darkMode: boolean
  onToggleDarkMode: () => void
}

export function Header({ onToggleSidebar, darkMode, onToggleDarkMode }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 shadow-sm"
      style={{
        backgroundColor: darkMode ? "rgba(31, 41, 55, 0.95)" : "rgba(255, 255, 255, 0.95)",
        borderColor: darkMode ? "var(--gray-700)" : "var(--gray-200)",
      }}
    >
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 lg:hidden"
            style={{ color: darkMode ? "var(--gray-300)" : "var(--gray-600)" }}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-semibold" style={{ color: darkMode ? "var(--base-white)" : "var(--gray-900)" }}>
              Blog Admin
            </h1>
            <div className="hidden sm:flex items-center space-x-1 text-sm">
              <span style={{ color: darkMode ? "var(--gray-400)" : "var(--gray-500)" }}>/</span>
              <span className="font-medium" style={{ color: "var(--brand-600)" }}>
                Dashboard
              </span>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Enhanced search with focus states */}
          <div className="relative hidden md:block">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                searchFocused ? "text-brand-500" : "text-gray-400"
              }`}
              style={{ color: searchFocused ? "var(--brand-500)" : "var(--gray-400)" }}
            />
            <input
              type="text"
              placeholder="Search posts, categories..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className={`w-64 pl-10 pr-4 py-2 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary ${
                searchFocused ? "shadow-sm" : "hover:border-gray-400 dark:hover:border-gray-500"
              }`}
              style={{
                backgroundColor: darkMode ? "var(--gray-700)" : "var(--base-white)",
                color: darkMode ? "var(--base-white)" : "var(--gray-900)",
                borderColor: searchFocused ? "var(--brand-500)" : darkMode ? "var(--gray-600)" : "var(--gray-300)",
                "--tw-ring-color": "var(--brand-500)",
                "--tw-ring-opacity": "0.1",
              }}
            />
          </div>

          {/* Action buttons with improved styling */}
          <div className="flex items-center space-x-2">
            <button
              className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
              style={{
                backgroundColor: "transparent",
              }}
            >
              <Bell
                className="h-5 w-5 transition-colors duration-200"
                style={{
                  color: darkMode ? "var(--gray-400)" : "var(--gray-500)",
                }}
              />
              <span
                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                style={{
                  backgroundColor: "var(--error-500)",
                  borderColor: darkMode ? "var(--gray-800)" : "var(--base-white)",
                }}
              ></span>
            </button>

            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
            >
              {darkMode ? (
                <Sun className="h-5 w-5" style={{ color: "var(--gray-400)" }} />
              ) : (
                <Moon className="h-5 w-5" style={{ color: "var(--gray-500)" }} />
              )}
            </button>

            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
              <Settings
                className="h-5 w-5 transition-colors duration-200"
                style={{
                  color: darkMode ? "var(--gray-400)" : "var(--gray-500)",
                }}
              />
            </button>

            {/* User profile section */}
            <div
              className="flex items-center space-x-3 ml-2 pl-3 border-l"
              style={{ borderColor: darkMode ? "var(--gray-700)" : "var(--gray-200)" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, var(--brand-500), var(--brand-600))` }}
              >
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden lg:block">
                <div
                  className="text-sm font-medium"
                  style={{ color: darkMode ? "var(--base-white)" : "var(--gray-900)" }}
                >
                  Admin User
                </div>
                <div className="text-xs" style={{ color: darkMode ? "var(--gray-400)" : "var(--gray-500)" }}>
                  admin@blog.com
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
