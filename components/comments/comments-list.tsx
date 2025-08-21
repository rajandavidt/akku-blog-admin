"use client"

import { useState } from "react"
import { Search, MessageSquare, Check, X, Flag, Trash2 } from "lucide-react"

export function CommentsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const comments = [
    {
      id: "1",
      author: "John Smith",
      email: "john@example.com",
      content:
        "Great article! This really helped me understand the concepts better. Looking forward to more content like this.",
      post: "Getting Started with Next.js 15",
      date: "2024-01-15 10:30",
      status: "approved",
      replies: 2,
    },
    {
      id: "2",
      author: "Sarah Johnson",
      email: "sarah@example.com",
      content:
        "Could you provide more examples in the next tutorial? The current ones are good but I need more practice.",
      post: "Advanced TypeScript Patterns",
      date: "2024-01-14 15:45",
      status: "pending",
      replies: 0,
    },
    {
      id: "3",
      author: "Mike Wilson",
      email: "mike@example.com",
      content: "This is spam content with promotional links...",
      post: "Building Modern UIs",
      date: "2024-01-13 09:20",
      status: "spam",
      replies: 0,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "spam":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Comments</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage and moderate comments</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search comments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
          >
            <option value="all">All Comments</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="spam">Spam</option>
          </select>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {comment.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">{comment.author}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{comment.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(comment.status)}`}>
                  {comment.status}
                </span>
                <div className="flex items-center space-x-1">
                  {comment.status === "pending" && (
                    <>
                      <button className="p-1 text-gray-400 hover:text-green-600 transition-colors" title="Approve">
                        <Check className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 transition-colors" title="Mark as Spam">
                        <Flag className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  {comment.status === "approved" && (
                    <button className="p-1 text-gray-400 hover:text-yellow-600 transition-colors" title="Unapprove">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-1 text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{comment.content}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <span>
                  On: <span className="text-blue-600 dark:text-blue-400">{comment.post}</span>
                </span>
                <span>{comment.date}</span>
                {comment.replies > 0 && (
                  <span className="flex items-center space-x-1">
                    <MessageSquare className="w-3 h-3" />
                    <span>{comment.replies} replies</span>
                  </span>
                )}
              </div>
              <button className="text-blue-600 dark:text-blue-400 hover:underline">Reply</button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700 dark:text-gray-300">Showing 1 to 3 of 3 results</div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">
            Previous
          </button>
          <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg">1</button>
          <button className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
