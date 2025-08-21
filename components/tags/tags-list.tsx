"use client"

import { useState } from "react"
import { Search, Edit, Trash2, Plus } from "lucide-react"
import { Modal, ConfirmModal } from "../ui/modal"
import { Input, TextArea } from "../ui/form-components"
import { Button } from "../ui/button"

export function TagsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [newTag, setNewTag] = useState({ name: "", slug: "", description: "" })

  const tags = [
    { id: "1", name: "React", slug: "react", description: "React library and framework", postCount: 28 },
    { id: "2", name: "TypeScript", slug: "typescript", description: "TypeScript programming language", postCount: 15 },
    { id: "3", name: "Next.js", slug: "nextjs", description: "Next.js framework", postCount: 22 },
    { id: "4", name: "Tailwind CSS", slug: "tailwind-css", description: "Utility-first CSS framework", postCount: 12 },
    { id: "5", name: "Tutorial", slug: "tutorial", description: "Step-by-step tutorials", postCount: 35 },
  ]

  const handleAddTag = () => {
    // Add tag logic here
    setNewTag({ name: "", slug: "", description: "" })
    setIsAddModalOpen(false)
  }

  const handleDeleteTag = () => {
    // Delete tag logic here
    setIsDeleteModalOpen(false)
    setSelectedTag(null)
  }

  const openDeleteModal = (tagId: string) => {
    setSelectedTag(tagId)
    setIsDeleteModalOpen(true)
  }

  const filteredTags = tags.filter(
    (tag) =>
      tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tag.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--color-text-primary)" }}>
            Tags
          </h1>
          <p style={{ color: "var(--color-text-secondary)" }}>Tag your posts for better organization</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Tag
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
            style={{ color: "var(--gray-400)" }}
          />
          <input
            type="text"
            placeholder="Search tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2.5 w-full rounded-lg border transition-colors focus:outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--color-border-default)",
              color: "var(--color-text-primary)",
              focusRingColor: "var(--color-brand-primary)",
            }}
          />
        </div>
      </div>

      {/* Tags Table */}
      <div
        className="rounded-lg border overflow-hidden"
        style={{
          backgroundColor: "var(--base-white)",
          borderColor: "var(--color-border-default)",
        }}
      >
        <table className="w-full">
          <thead style={{ backgroundColor: "var(--gray-50)" }}>
            <tr>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Name
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Description
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Posts
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ divideColor: "var(--color-border-default)" }}>
            {filteredTags.map((tag) => (
              <tr
                key={tag.id}
                className="hover:bg-opacity-50 transition-colors"
                style={{
                  ":hover": { backgroundColor: "var(--gray-25)" },
                }}
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                      {tag.name}
                    </div>
                    <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>
                      {tag.slug}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  {tag.description}
                </td>
                <td className="px-6 py-4">
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: "var(--brand-50)",
                      color: "var(--color-text-brand-700)",
                    }}
                  >
                    {tag.postCount}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button
                      className="p-2 rounded-lg transition-colors hover:bg-opacity-10"
                      style={{
                        color: "var(--gray-400)",
                        ":hover": {
                          backgroundColor: "var(--color-brand-primary)",
                          color: "var(--color-brand-primary)",
                        },
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openDeleteModal(tag.id)}
                      className="p-2 rounded-lg transition-colors hover:bg-opacity-10"
                      style={{
                        color: "var(--gray-400)",
                        ":hover": {
                          backgroundColor: "var(--color-error)",
                          color: "var(--color-error)",
                        },
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTags.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: "var(--color-text-secondary)" }}>
              {searchTerm ? "No tags found matching your search." : "No tags created yet."}
            </p>
          </div>
        )}
      </div>

      {/* Add Tag Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Tag" size="md">
        <div className="space-y-4">
          <Input
            label="Name"
            value={newTag.name}
            onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
            placeholder="Enter tag name"
            required
          />

          <Input
            label="Slug"
            value={newTag.slug}
            onChange={(e) => setNewTag({ ...newTag, slug: e.target.value })}
            placeholder="tag-slug"
            helperText="URL-friendly version of the name"
          />

          <TextArea
            label="Description"
            value={newTag.description}
            onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
            placeholder="Brief description of the tag"
            rows={3}
          />

          <div className="flex gap-3 justify-end pt-4">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddTag}>Add Tag</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteTag}
        title="Delete Tag"
        message="Are you sure you want to delete this tag? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  )
}
