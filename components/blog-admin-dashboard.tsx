"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { Dashboard } from "./dashboard"
import { PostsList } from "./posts/posts-list"
import { AddEditPost } from "./posts/add-edit-post"
import { CategoriesList } from "./categories/categories-list"
import { TagsManagement } from "./tags/tags-management"
import { MediaLibrary } from "./media/media-library"
import { CommentsList } from "./comments/comments-list"
import { AuthorsList } from "./authors/authors-list"
import { AddEditAuthor } from "./authors/add-edit-author"

type ActivePage =
  | "dashboard"
  | "posts"
  | "add-post"
  | "edit-post"
  | "categories"
  | "tags"
  | "media"
  | "comments"
  | "authors"
  | "add-author"

export function BlogAdminDashboard() {
  const [activePage, setActivePage] = useState<ActivePage>("dashboard")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [editingPostId, setEditingPostId] = useState<string | null>(null)
  const [editingAuthorId, setEditingAuthorId] = useState<string | null>(null)

  const handleEditPost = (postId: string) => {
    setEditingPostId(postId)
    setActivePage("edit-post")
  }

  const handleEditAuthor = (authorId: string) => {
    setEditingAuthorId(authorId)
    setActivePage("add-author")
  }

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />
      case "posts":
        return <PostsList onEditPost={handleEditPost} />
      case "add-post":
      case "edit-post":
        return <AddEditPost postId={editingPostId} onBack={() => setActivePage("posts")} />
      case "categories":
        return <CategoriesList />
      case "tags":
        return <TagsManagement />
      case "media":
        return <MediaLibrary />
      case "comments":
        return <CommentsList />
      case "authors":
        return <AuthorsList onEditAuthor={handleEditAuthor} />
      case "add-author":
        return <AddEditAuthor authorId={editingAuthorId} onBack={() => setActivePage("authors")} />
      default:
        return <Dashboard />
    }
  }

  return (
    <div
      className={`min-h-screen ${darkMode ? "dark" : ""}`}
      style={
        {
          "--primary": darkMode ? "var(--brand-400)" : "var(--brand-600)",
          "--primary-foreground": "var(--base-white)",
          "--background": darkMode ? "var(--gray-900)" : "var(--base-white)",
          "--foreground": darkMode ? "var(--base-white)" : "var(--gray-900)",
        } as React.CSSProperties
      }
    >
      <div className="flex bg-gray-50 dark:bg-gray-900 min-h-screen">
        <Sidebar
          activePage={activePage}
          onPageChange={setActivePage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          darkMode={darkMode}
        />

        <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? "ml-16" : "ml-64"}`}>
          <Header
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />

          <main className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto">{renderContent()}</div>
          </main>
        </div>
      </div>
    </div>
  )
}
