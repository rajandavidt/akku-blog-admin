"use client"
import { Input, Textarea } from "./form-components"

interface SEOData {
  metaTitle: string
  metaDescription: string
  focusKeyword: string
  slug: string
}

interface SEOSectionProps {
  data: SEOData
  onChange: (data: SEOData) => void
}

export function SEOSection({ data, onChange }: SEOSectionProps) {
  const handleChange = (field: keyof SEOData, value: string) => {
    onChange({
      ...data,
      [field]: value,
    })
  }

  const metaTitleLength = data.metaTitle.length
  const metaDescriptionLength = data.metaDescription.length

  return (
    <div
      className="p-6 border rounded-lg space-y-4"
      style={{
        borderColor: "var(--gray-200)",
        backgroundColor: "var(--gray-25)",
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--brand-600)" }} />
        <h3 className="text-lg font-semibold" style={{ color: "var(--gray-900)" }}>
          SEO Settings
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="URL Slug"
          value={data.slug}
          onChange={(e) => handleChange("slug", e.target.value)}
          placeholder="post-url-slug"
          helperText="The URL-friendly version of the post title"
        />

        <Input
          label="Focus Keyword"
          value={data.focusKeyword}
          onChange={(e) => handleChange("focusKeyword", e.target.value)}
          placeholder="main keyword"
          helperText="Primary keyword for SEO optimization"
        />
      </div>

      <Input
        label={`Meta Title (${metaTitleLength}/60)`}
        value={data.metaTitle}
        onChange={(e) => handleChange("metaTitle", e.target.value)}
        placeholder="SEO-optimized title for search engines"
        error={metaTitleLength > 60 ? "Meta title should be under 60 characters" : undefined}
        helperText="Appears as the clickable headline in search results"
      />

      <Textarea
        label={`Meta Description (${metaDescriptionLength}/160)`}
        value={data.metaDescription}
        onChange={(e) => handleChange("metaDescription", e.target.value)}
        placeholder="Brief description that appears in search results"
        rows={3}
        error={metaDescriptionLength > 160 ? "Meta description should be under 160 characters" : undefined}
        helperText="Compelling summary that encourages clicks from search results"
      />

      {/* SEO Preview */}
      <div className="mt-6">
        <h4 className="text-sm font-medium mb-2" style={{ color: "var(--gray-700)" }}>
          Search Engine Preview
        </h4>
        <div
          className="p-4 border rounded-lg"
          style={{
            borderColor: "var(--gray-200)",
            backgroundColor: "var(--base-white)",
          }}
        >
          <div
            className="text-lg font-medium text-blue-600 hover:underline cursor-pointer"
            style={{ color: "var(--brand-600)" }}
          >
            {data.metaTitle || "Your Post Title Here"}
          </div>
          <div className="text-sm mt-1" style={{ color: "var(--success-600)" }}>
            yoursite.com/{data.slug || "post-slug"}
          </div>
          <div className="text-sm mt-2" style={{ color: "var(--gray-600)" }}>
            {data.metaDescription ||
              "Your meta description will appear here. Make it compelling to encourage clicks from search results."}
          </div>
        </div>
      </div>
    </div>
  )
}
