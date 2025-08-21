"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link,
  Quote,
  Code,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo,
} from "lucide-react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  height?: number
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing...",
  height = 300,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [isFocused, setIsFocused] = useState(false)

  const executeCommand = useCallback(
    (command: string, value?: string) => {
      document.execCommand(command, false, value)
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML)
      }
    },
    [onChange],
  )

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }, [onChange])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      // Handle keyboard shortcuts
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case "b":
            e.preventDefault()
            executeCommand("bold")
            break
          case "i":
            e.preventDefault()
            executeCommand("italic")
            break
          case "u":
            e.preventDefault()
            executeCommand("underline")
            break
          case "z":
            e.preventDefault()
            if (e.shiftKey) {
              executeCommand("redo")
            } else {
              executeCommand("undo")
            }
            break
        }
      }
    },
    [executeCommand],
  )

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value
    }
  }, [value])

  const ToolbarButton = ({
    onClick,
    children,
    title,
    isActive = false,
  }: {
    onClick: () => void
    children: React.ReactNode
    title: string
    isActive?: boolean
  }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-2 rounded hover:bg-gray-100 transition-colors ${
        isActive ? "bg-purple-100 text-purple-600" : "text-gray-600"
      }`}
    >
      {children}
    </button>
  )

  return (
    <div className="space-y-1">
      {/* Toolbar */}
      <div className="border border-gray-300 rounded-t-lg bg-white p-2 flex flex-wrap gap-1">
        <ToolbarButton onClick={() => executeCommand("bold")} title="Bold (Ctrl+B)">
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("italic")} title="Italic (Ctrl+I)">
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("underline")} title="Underline (Ctrl+U)">
          <Underline size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton onClick={() => executeCommand("insertUnorderedList")} title="Bullet List">
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("insertOrderedList")} title="Numbered List">
          <ListOrdered size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton onClick={() => executeCommand("justifyLeft")} title="Align Left">
          <AlignLeft size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("justifyCenter")} title="Align Center">
          <AlignCenter size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("justifyRight")} title="Align Right">
          <AlignRight size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton
          onClick={() => {
            const url = prompt("Enter URL:")
            if (url) executeCommand("createLink", url)
          }}
          title="Insert Link"
        >
          <Link size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("formatBlock", "blockquote")} title="Quote">
          <Quote size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("formatBlock", "pre")} title="Code Block">
          <Code size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton onClick={() => executeCommand("undo")} title="Undo (Ctrl+Z)">
          <Undo size={16} />
        </ToolbarButton>
        <ToolbarButton onClick={() => executeCommand("redo")} title="Redo (Ctrl+Shift+Z)">
          <Redo size={16} />
        </ToolbarButton>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        className={`border border-gray-300 rounded-b-lg p-4 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
          isFocused ? "ring-2 ring-purple-500 border-transparent" : ""
        }`}
        style={{ minHeight: height }}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />

      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        [contenteditable] {
          font-family: inherit;
          font-size: 14px;
          line-height: 1.6;
        }
        [contenteditable] h1 { font-size: 2em; font-weight: bold; margin: 0.67em 0; }
        [contenteditable] h2 { font-size: 1.5em; font-weight: bold; margin: 0.75em 0; }
        [contenteditable] h3 { font-size: 1.17em; font-weight: bold; margin: 0.83em 0; }
        [contenteditable] p { margin: 1em 0; }
        [contenteditable] ul, [contenteditable] ol { margin: 1em 0; padding-left: 2em; }
        [contenteditable] blockquote { 
          margin: 1em 0; 
          padding-left: 1em; 
          border-left: 4px solid #e5e7eb; 
          color: #6b7280;
        }
        [contenteditable] pre { 
          background: #f3f4f6; 
          padding: 1em; 
          border-radius: 4px; 
          overflow-x: auto;
          font-family: monospace;
        }
        [contenteditable] a { color: #7c3aed; text-decoration: underline; }
      `}</style>
    </div>
  )
}
