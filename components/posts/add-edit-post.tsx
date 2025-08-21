"use client"

import { useState } from "react"
import { ArrowLeft, Save, Eye, Plus } from "lucide-react"
import { Input, Select, MultiSelect, Checkbox } from "../ui/form-components"
import { Button } from "../ui/button"
import { RichTextEditor } from "../ui/rich-text-editor"
import { SEOSection } from "../ui/seo-section"
import { AddCategoryModal } from "../categories/add-category-modal"
import { AddTagModal } from "../tags/add-tag-modal"
import { MediaUploadModal } from "../media/media-upload-modal"

interface AddEditPostProps {
  postId?: string | null
  onBack: () => void
}

interface SEOData {
  metaTitle: string
  metaDescription: string
  focusKeyword: string
  slug: string
}

export function AddEditPost({ postId, onBack }: AddEditPostProps) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [featuredImage, setFeaturedImage] = useState<string | null>(null)
  const [status, setStatus] = useState("draft")
  const [publishDate, setPublishDate] = useState("")
  const [allowComments, setAllowComments] = useState(true)
  const [seoData, setSeoData] = useState<SEOData>({
    metaTitle: "",
    metaDescription: "",
    focusKeyword: "",
    slug: "",
  })

  // Modal states
  const [showAddCategory, setShowAddCategory] = useState(false)
  const [showAddTag, setShowAddTag] = useState(false)
  const [showMediaUpload, setShowMediaUpload] = useState(false)

  // Mock data - in real app, this would come from API
  const categories = [
    { value: "web-dev", label: "Web Development" },
    { value: "design", label: "Design" },
    { value: "programming", label: "Programming" },
    { value: "tutorial", label: "Tutorial" },
    { value: "news", label: "News" },
  ]

  const tags = [
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "typescript", label: "TypeScript" },
    { value: "javascript", label: "JavaScript" },
    { value: "css", label: "CSS" },
    { value: "html", label: "HTML" },
  ]

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "published", label: "Published" },
    { value: "scheduled", label: "Scheduled" },
    { value: "private", label: "Private" },
  ]

  const isEditing = !!postId

  // Generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle)
    if (!seoData.slug || seoData.slug === generateSlug(title)) {
      setSeoData((prev) => ({
        ...prev,
        slug: generateSlug(newTitle),
        metaTitle: newTitle.length > 60 ? newTitle.substring(0, 57) + "..." : newTitle,
      }))
    }
  }

  const handleSave = () => {
    // Handle save logic here
    console.log("Saving post...", {
      title,
      content,
      excerpt,
      selectedCategories,
      selectedTags,
      featuredImage,
      status,
      publishDate,
      allowComments,
      seoData,
    })
  }

  const handleAddCategory = (category: { name: string; slug: string; description: string }) => {
    console.log("Adding category:", category)
    // In real app, this would make an API call
  }

  const handleAddTag = (tag: { name: string; slug: string; description: string }) => {
    console.log("Adding tag:", tag)
    // In real app, this would make an API call
  }

  const handleMediaUpload = (files: any[]) => {
    console.log("Uploaded files:", files)
    // In real app, this would handle the uploaded files
    if (files.length > 0 && !featuredImage) {
      setFeaturedImage(files[0].url)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--gray-900)" }}>
              {isEditing ? "Edit Post" : "Add New Post"}
            </h1>
            <p style={{ color: "var(--gray-600)" }}>{isEditing ? "Update your blog post" : "Create a new blog post"}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </Button>
          <Button variant="primary" onClick={handleSave} className="flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>{isEditing ? "Update" : "Publish"}</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <Input
              placeholder="Enter post title..."
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="text-2xl font-bold border-none p-0 focus:ring-0"
            />
          </div>

          {/* Content Editor */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--gray-900)" }}>
              Content
            </h3>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write your post content..."
              height={400}
            />
          </div>

          {/* Excerpt */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <Input
              label="Excerpt"
              placeholder="Write a short excerpt for your post..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              helperText="Brief summary that appears in post listings"
            />
          </div>

          {/* SEO Section */}
          <SEOSection data={seoData} onChange={setSeoData} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Settings */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--gray-900)" }}>
              Publish Settings
            </h3>
            <div className="space-y-4">
              <Select label="Status" options={statusOptions} value={status} onChange={setStatus} />

              {status === "scheduled" && (
                <Input
                  label="Publish Date"
                  type="datetime-local"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                />
              )}

              <Checkbox label="Allow comments" checked={allowComments} onChange={setAllowComments} />
            </div>
          </div>

          {/* Categories */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: "var(--gray-900)" }}>
                Categories
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddCategory(true)}
                className="flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </Button>
            </div>
            <MultiSelect
              options={categories}
              value={selectedCategories}
              onChange={setSelectedCategories}
              placeholder="Select categories..."
            />
          </div>

          {/* Tags */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: "var(--gray-900)" }}>
                Tags
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddTag(true)}
                className="flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </Button>
            </div>
            <MultiSelect options={tags} value={selectedTags} onChange={setSelectedTags} placeholder="Select tags..." />
          </div>

          {/* Featured Image */}
          <div
            className="rounded-lg border p-6"
            style={{
              backgroundColor: "var(--base-white)",
              borderColor: "var(--gray-200)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: "var(--gray-900)" }}>
                Featured Image
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMediaUpload(true)}
                className="flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Upload</span>
              </Button>
            </div>
            {featuredImage ? (
              <div className="relative">
                <img
                  src={featuredImage || "/placeholder.svg"}
                  alt="Featured"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setFeaturedImage(null)}
                  className="absolute top-2 right-2"
                >
                  Remove
                </Button>
              </div>
            ) : (
              <div
                className="w-full h-32 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer hover:border-purple-400 transition-colors"
                style={{ borderColor: "var(--gray-300)" }}
                onClick={() => setShowMediaUpload(true)}
              >
                <div className="text-center">
                  <Plus className="w-8 h-8 mx-auto mb-2" style={{ color: "var(--gray-400)" }} />
                  <p className="text-sm" style={{ color: "var(--gray-600)" }}>
                    Click to upload featured image
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddCategoryModal
        isOpen={showAddCategory}
        onClose={() => setShowAddCategory(false)}
        onSave={handleAddCategory}
        categories={categories.map((c) => ({ id: c.value, name: c.label }))}
      />

      <AddTagModal isOpen={showAddTag} onClose={() => setShowAddTag(false)} onSave={handleAddTag} />

      <MediaUploadModal
        isOpen={showMediaUpload}
        onClose={() => setShowMediaUpload(false)}
        onUpload={handleMediaUpload}
      />
    </div>
  )
}
