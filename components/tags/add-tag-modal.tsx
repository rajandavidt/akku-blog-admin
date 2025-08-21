"use client"

import type React from "react"
import { useState } from "react"
import { Modal } from "@/components/ui/modal"
import { Input, Textarea } from "@/components/ui/form-components"
import { Button } from "@/components/ui/button"

interface AddTagModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (tag: { name: string; slug: string; description: string }) => void
}

export function AddTagModal({ isOpen, onClose, onSubmit }: AddTagModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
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
      newErrors.name = "Tag name is required"
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required"
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = "Slug can only contain lowercase letters, numbers, and hyphens"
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
          name: formData.name.trim(),
          slug: formData.slug.trim(),
          description: formData.description.trim(),
        })

        // Reset form
        setFormData({
          name: "",
          slug: "",
          description: "",
        })
        setErrors({})
        onClose()
      } catch (error) {
        console.error("Error adding tag:", error)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: "",
        slug: "",
        description: "",
      })
      setErrors({})
      onClose()
    }
  }

  const handleSlugChange = (slug: string) => {
    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "")
    setFormData((prev) => ({ ...prev, slug: cleanSlug }))
    // Clear slug error when user starts typing
    if (errors.slug) {
      setErrors((prev) => ({ ...prev, slug: "" }))
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Tag" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <Input
            label="Tag Name"
            value={formData.name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="Enter tag name (e.g., React, JavaScript)"
            error={errors.name}
            disabled={isSubmitting}
            required
          />

          <Input
            label="Slug"
            value={formData.slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            placeholder="tag-slug"
            error={errors.slug}
            helperText="URL-friendly version of the name. Only lowercase letters, numbers, and hyphens allowed."
            disabled={isSubmitting}
            required
          />

          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Optional description for this tag (e.g., 'Posts about React library and ecosystem')"
            rows={3}
            disabled={isSubmitting}
            helperText="This description will help users understand what this tag is for."
          />
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t" style={{ borderColor: "var(--gray-200)" }}>
          <Button type="button" variant="ghost" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Tag"}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
