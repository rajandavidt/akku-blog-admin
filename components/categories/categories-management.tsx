"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AddCategoryModal } from "./add-category-modal"

export function CategoriesManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)

  const categories = [
    {
      id: "1",
      name: "Web Development",
      slug: "web-development",
      description: "Articles about web development",
      postCount: 45,
      parent: null,
    },
    {
      id: "2",
      name: "React",
      slug: "react",
      description: "React tutorials and guides",
      postCount: 23,
      parent: "Web Development",
    },
    { id: "3", name: "Design", slug: "design", description: "UI/UX design articles", postCount: 18, parent: null },
    {
      id: "4",
      name: "Programming",
      slug: "programming",
      description: "General programming topics",
      postCount: 32,
      parent: null,
    },
  ]

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--gray-900)" }}>
            Categories
          </h1>
          <p style={{ color: "var(--gray-600)" }}>Organize your posts with categories</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          Add New Category
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
          style={{ color: "var(--gray-400)" }}
        />
        <input
          type="text"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
          style={{
            backgroundColor: "var(--base-white)",
            borderColor: "var(--gray-300)",
            color: "var(--gray-900)",
          }}
        />
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: "var(--gray-200)" }}>
        <table className="w-full">
          <thead style={{ backgroundColor: "var(--gray-50)" }}>
            <tr>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--gray-500)" }}
              >
                Name
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--gray-500)" }}
              >
                Description
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--gray-500)" }}
              >
                Posts
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--gray-500)" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ divideColor: "var(--gray-200)" }}>
            {filteredCategories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <FolderOpen className="w-4 h-4" style={{ color: "var(--brand-500)" }} />
                    <div>
                      <div className="text-sm font-medium" style={{ color: "var(--gray-900)" }}>
                        {category.parent && <span style={{ color: "var(--gray-500)" }}>— </span>}
                        {category.name}
                      </div>
                      <div className="text-sm" style={{ color: "var(--gray-500)" }}>
                        {category.slug}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--gray-700)" }}>
                  {category.description}
                </td>
                <td className="px-6 py-4">
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "var(--brand-100)", color: "var(--brand-800)" }}
                  >
                    {category.postCount}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button className="p-1.5 rounded-lg transition-colors duration-200 hover:bg-gray-100">
                      <Edit className="w-4 h-4" style={{ color: "var(--gray-400)" }} />
                    </button>
                    <button className="p-1.5 rounded-lg transition-colors duration-200 hover:bg-gray-100">
                      <Trash2 className="w-4 h-4" style={{ color: "var(--error-500)" }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Category Modal */}
      <AddCategoryModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={(categoryData) => {
          console.log("Adding category:", categoryData)
          setShowAddModal(false)
        }}
      />
    </div>
  )
}
