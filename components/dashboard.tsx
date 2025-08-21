"use client"

import { FileText, FolderOpen, Tag, Users, MessageSquare, TrendingUp } from "lucide-react"

export function Dashboard() {
  const stats = [
    { label: "Total Posts", value: "156", icon: FileText, color: "bg-blue-500" },
    { label: "Categories", value: "12", icon: FolderOpen, color: "bg-green-500" },
    { label: "Tags", value: "48", icon: Tag, color: "bg-purple-500" },
    { label: "Authors", value: "8", icon: Users, color: "bg-orange-500" },
    { label: "Comments", value: "324", icon: MessageSquare, color: "bg-pink-500" },
    { label: "Views Today", value: "2.4k", icon: TrendingUp, color: "bg-indigo-500" },
  ]

  const recentPosts = [
    { title: "Getting Started with Next.js 15", author: "John Doe", date: "2024-01-15", status: "Published" },
    { title: "Advanced TypeScript Patterns", author: "Jane Smith", date: "2024-01-14", status: "Draft" },
    { title: "Building Modern UIs with Tailwind", author: "Mike Johnson", date: "2024-01-13", status: "Published" },
    { title: "React Server Components Guide", author: "Sarah Wilson", date: "2024-01-12", status: "Review" },
  ]

  const recentComments = [
    {
      author: "Alice Brown",
      post: "Getting Started with Next.js 15",
      comment: "Great tutorial! Very helpful...",
      date: "2 hours ago",
    },
    {
      author: "Bob Davis",
      post: "Advanced TypeScript Patterns",
      comment: "Could you add more examples?",
      date: "4 hours ago",
    },
    { author: "Carol White", post: "Building Modern UIs", comment: "This saved me so much time!", date: "6 hours ago" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your blog.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Posts</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">{post.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      by {post.author} • {post.date}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      post.status === "Published"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                        : post.status === "Draft"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Comments */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Comments</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentComments.map((comment, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{comment.author}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{comment.date}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">on "{comment.post}"</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{comment.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
