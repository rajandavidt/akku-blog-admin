"use client"

import type React from "react"
import { useState } from "react"
import { Modal } from "../ui/modal"
import { Input, Textarea, Select } from "../ui/form-components"
import { Button } from "../ui/button"

interface AddCategoryModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (category: { name: string; slug: string; description: string; parentId?: string }) => void
  categories?: Array<{ id: string; name: string }>
}

export function AddCategoryModal({ isOpen, onClose, onSubmit, categories = [] }: AddCategoryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    parentId: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleNameChange = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      name,
      slug: generateSlug(name),
    }))
    // Clear name error when user starts typing
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Category name is required"
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      setIsSubmitting(true)
      try {
        await onSubmit({
          name: formData.name,
          slug: formData.slug,
          description: formData.description,
          parentId: formData.parentId || undefined,
        })

        // Reset form
        setFormData({
          name: "",
          slug: "",
          description: "",
          parentId: "",
        })
        setErrors({})
        onClose()
      } catch (error) {
        console.error("Error adding category:", error)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleClose = () => {
    setFormData({
      name: "",
      slug: "",
      description: "",
      parentId: "",
    })
    setErrors({})
    onClose()
  }

  const parentOptions = [
    { value: "", label: "None (Top Level)" },
    ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
  ]

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Category" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Category Name"
          value={formData.name}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="Enter category name (e.g., Web Development)"
          error={errors.name}
          required
        />

        <Input
          label="Slug"
          value={formData.slug}
          onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
          placeholder="category-slug"
          error={errors.slug}
          helperText="URL-friendly version of the name. Only lowercase letters, numbers, and hyphens allowed."
          required
        />

        <Select
          label="Parent Category"
          value={formData.parentId}
          onChange={(value) => setFormData((prev) => ({ ...prev, parentId: value }))}
          options={parentOptions}
          placeholder="Select parent category"
          helperText="Choose a parent category to create a subcategory"
        />

        <Textarea
          label="Description"
          value={formData.description}
          onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
          placeholder="Optional description for this category (e.g., 'Posts about React library and ecosystem')"
          rows={3}
          helperText="This description will help users understand what this category is for."
        />

        <div className="flex gap-3 justify-end pt-4 border-t" style={{ borderColor: "var(--gray-200)" }}>
          <Button type="button" variant="ghost" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            Add Category
          </Button>
        </div>
      </form>
    </Modal>
  )
}
