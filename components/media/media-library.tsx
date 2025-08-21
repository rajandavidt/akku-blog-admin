"use client"

import { useState } from "react"
import { Search, Upload, Grid, List, Trash2, Edit, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MediaLibrary() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchTerm, setSearchTerm] = useState("")

  const mediaItems = [
    {
      id: "1",
      name: "hero-image.jpg",
      type: "image",
      size: "2.4 MB",
      date: "2024-01-15",
      url: "/abstract-hero.png",
    },
    {
      id: "2",
      name: "blog-post-1.png",
      type: "image",
      size: "1.8 MB",
      date: "2024-01-14",
      url: "/blog-post-image.png",
    },
    {
      id: "3",
      name: "tutorial-video.mp4",
      type: "video",
      size: "45.2 MB",
      date: "2024-01-13",
      url: "/video-thumbnail.png",
    },
    {
      id: "4",
      name: "document.pdf",
      type: "document",
      size: "892 KB",
      date: "2024-01-12",
      url: "/document-icon.png",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Media Library</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your media files</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Files</span>
        </Button>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search media..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white"
              />
            </div>
            <select className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white">
              <option>All Media</option>
              <option>Images</option>
              <option>Videos</option>
              <option>Documents</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant={viewMode === "grid" ? "default" : "ghost"} size="icon" onClick={() => setViewMode("grid")}>
              <Grid className="w-4 h-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "ghost"} size="icon" onClick={() => setViewMode("list")}>
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Media Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden group hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square bg-gray-100 dark:bg-gray-700 relative">
                <img src={item.url || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <Button className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </Button>
                    <Button className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <Download className="w-4 h-4 text-gray-600" />
                    </Button>
                    <Button className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.size}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  File
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {mediaItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.url || "/placeholder.svg"}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded"
                      />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 capitalize">{item.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{item.size}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{item.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button className="p-1 text-gray-400 hover:text-green-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
