"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2 } from "lucide-react"

interface AuthorsListProps {
  onEditAuthor: (authorId: string) => void
}

export function AuthorsList({ onEditAuthor }: AuthorsListProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const authors = [
    {
      id: "1",
      name: "John Doe",
      username: "johndoe",
      email: "john@example.com",
      role: "Editor",
      postCount: 23,
      avatar: "/diverse-profile-avatars.png",
      bio: "Senior developer and technical writer",
    },
    {
      id: "2",
      name: "Jane Smith",
      username: "janesmith",
      email: "jane@example.com",
      role: "Author",
      postCount: 15,
      avatar: "/diverse-profile-avatars.png",
      bio: "UI/UX designer and frontend developer",
    },
    {
      id: "3",
      name: "Mike Johnson",
      username: "mikej",
      email: "mike@example.com",
      role: "Contributor",
      postCount: 8,
      avatar: "/diverse-profile-avatars.png",
      bio: "Backend developer and DevOps engineer",
    },
  ]

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "editor":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400"
      case "author":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "contributor":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Authors</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage blog authors and contributors</p>
        </div>
        <button
          onClick={() => onEditAuthor("new")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Author</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search authors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Authors Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Author
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Posts
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {authors.map((author) => (
              <tr key={author.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={author.avatar || "/placeholder.svg"}
                      alt={author.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{author.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{author.email}</div>
                      {author.bio && <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{author.bio}</div>}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">@{author.username}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${getRoleColor(author.role)}`}>{author.role}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{author.postCount}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEditAuthor(author.id)}
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
