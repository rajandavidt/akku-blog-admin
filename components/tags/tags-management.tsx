"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/form-components"
import { Button } from "@/components/ui/button"
import { AddTagModal } from "./add-tag-modal"

interface Tag {
  id: string
  name: string
  slug: string
  description: string
  postCount: number
}

const mockTags: Tag[] = [
  {
    id: "1",
    name: "React",
    slug: "react",
    description: "React library and framework",
    postCount: 28,
  },
  {
    id: "2",
    name: "TypeScript",
    slug: "typescript",
    description: "TypeScript programming language",
    postCount: 15,
  },
  {
    id: "3",
    name: "Next.js",
    slug: "nextjs",
    description: "Next.js framework",
    postCount: 22,
  },
  {
    id: "4",
    name: "Tailwind CSS",
    slug: "tailwind-css",
    description: "Utility-first CSS framework",
    postCount: 12,
  },
  {
    id: "5",
    name: "Tutorial",
    slug: "tutorial",
    description: "Step-by-step tutorials",
    postCount: 35,
  },
]

export function TagsManagement() {
  const [tags, setTags] = useState<Tag[]>(mockTags)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const filteredTags = tags.filter(
    (tag) =>
      tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tag.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddTag = async (tagData: { name: string; slug: string; description: string }) => {
    const newTag: Tag = {
      id: Date.now().toString(),
      ...tagData,
      postCount: 0,
    }
    setTags((prev) => [...prev, newTag])
  }

  const handleDeleteTag = (tagId: string) => {
    if (confirm("Are you sure you want to delete this tag?")) {
      setTags((prev) => prev.filter((tag) => tag.id !== tagId))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "var(--gray-900)" }}>
          Tags
        </h1>
        <p className="text-sm" style={{ color: "var(--gray-600)" }}>
          Tag your posts for better organization
        </p>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
            style={{ color: "var(--gray-400)" }}
          />
          <Input
            placeholder="Search tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Tag
        </Button>
      </div>

      {/* Tags Table */}
      <div
        className="rounded-lg border overflow-hidden"
        style={{
          backgroundColor: "var(--base-white)",
          borderColor: "var(--gray-200)",
        }}
      >
        <div
          className="grid grid-cols-4 gap-4 p-4 border-b font-medium text-sm"
          style={{
            backgroundColor: "var(--gray-50)",
            borderColor: "var(--gray-200)",
            color: "var(--gray-700)",
          }}
        >
          <div>NAME</div>
          <div>DESCRIPTION</div>
          <div>POSTS</div>
          <div>ACTIONS</div>
        </div>

        <div className="divide-y" style={{ borderColor: "var(--gray-200)" }}>
          {filteredTags.map((tag) => (
            <div key={tag.id} className="grid grid-cols-4 gap-4 p-4 hover:bg-gray-25 transition-colors">
              <div>
                <div className="font-medium" style={{ color: "var(--gray-900)" }}>
                  {tag.name}
                </div>
                <div className="text-sm" style={{ color: "var(--gray-500)" }}>
                  {tag.slug}
                </div>
              </div>

              <div className="text-sm" style={{ color: "var(--gray-600)" }}>
                {tag.description}
              </div>

              <div className="text-sm font-medium" style={{ color: "var(--gray-900)" }}>
                {tag.postCount}
              </div>

              <div className="flex items-center gap-2">
                <button className="p-1 rounded hover:bg-gray-100 transition-colors" title="Edit tag">
                  <Edit className="w-4 h-4" style={{ color: "var(--gray-500)" }} />
                </button>
                <button
                  onClick={() => handleDeleteTag(tag.id)}
                  className="p-1 rounded hover:bg-red-50 transition-colors"
                  title="Delete tag"
                >
                  <Trash2 className="w-4 h-4" style={{ color: "var(--error-500)" }} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTags.length === 0 && (
          <div className="p-8 text-center" style={{ color: "var(--gray-500)" }}>
            {searchTerm ? "No tags found matching your search." : "No tags created yet."}
          </div>
        )}
      </div>

      {/* Add Tag Modal */}
      <AddTagModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSubmit={handleAddTag} />
    </div>
  )
}
