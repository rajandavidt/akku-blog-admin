"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { ChevronDown, X, Calendar, Upload, Check } from "lucide-react"

// Input Component
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({ label, error, helperText, className = "", ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <input
        className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors ${
          error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : ""
        } ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      {helperText && !error && <p className="text-sm text-gray-500">{helperText}</p>}
    </div>
  )
}

// Textarea Component
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Textarea({ label, error, helperText, className = "", ...props }: TextareaProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <textarea
        className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-vertical ${
          error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : ""
        } ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      {helperText && !error && <p className="text-sm text-gray-500">{helperText}</p>}
    </div>
  )
}

// Select Component
interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  label?: string
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  error?: string
  disabled?: boolean
}

export function Select({ label, options, value, onChange, placeholder, error, disabled }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const selectedOption = options.find((option) => option.value === value)

  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div className="relative" ref={selectRef}>
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 text-left flex items-center justify-between bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-gray-400 ${
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          } ${isOpen ? "ring-2 ring-primary" : ""} ${error ? "border-red-300" : ""}`}
        >
          <span className="truncate text-gray-900 dark:text-white">
            {selectedOption ? selectedOption.label : <span className="text-gray-500">{placeholder}</span>}
          </span>
          <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl max-h-60 overflow-auto animate-in fade-in-0 zoom-in-95 duration-200">
            {options.map((option, index) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange?.(option.value)
                  setIsOpen(false)
                }}
                className={`w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 flex items-center justify-between text-gray-900 dark:text-white ${
                  index === 0 ? "rounded-t-lg" : ""
                } ${index === options.length - 1 ? "rounded-b-lg" : ""} ${
                  value === option.value ? "bg-brand-50 dark:bg-brand-900/20" : ""
                }`}
              >
                <span className="truncate">{option.label}</span>
                {value === option.value && <Check className="w-4 h-4 ml-2 flex-shrink-0 text-primary" />}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-sm mt-1 text-red-500">{error}</p>}
    </div>
  )
}

// MultiSelect Component
interface MultiSelectProps {
  label?: string
  options: SelectOption[]
  value?: string[]
  onChange?: (value: string[]) => void
  placeholder?: string
  error?: string
  disabled?: boolean
}

export function MultiSelect({ label, options, value = [], onChange, placeholder, error, disabled }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleToggleOption = (optionValue: string) => {
    const newValue = value.includes(optionValue) ? value.filter((v) => v !== optionValue) : [...value, optionValue]
    onChange?.(newValue)
  }

  const removeOption = (optionValue: string) => {
    onChange?.(value.filter((v) => v !== optionValue))
  }

  const selectedOptions = options.filter((option) => value.includes(option.value))

  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div className="relative" ref={selectRef}>
        <div
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={`w-full min-h-[40px] px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors cursor-pointer bg-white dark:bg-gray-700 ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          } ${error ? "border-red-300" : ""}`}
        >
          {selectedOptions.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {selectedOptions.map((option) => (
                <span
                  key={option.value}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium"
                >
                  {option.label}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeOption(option.value)
                    }}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
          <ChevronDown
            className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleToggleOption(option.value)}
                className="w-full px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 flex items-center justify-between text-gray-900 dark:text-white"
              >
                <div
                  className={`w-4 h-4 border rounded flex items-center justify-center ${
                    value.includes(option.value) ? "border-primary bg-primary" : "border-gray-300"
                  }`}
                >
                  {value.includes(option.value) && <Check className="w-3 h-3 text-white" />}
                </div>
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

// Checkbox Component
interface CheckboxProps {
  label?: string
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  error?: string
}

export function Checkbox({ label, checked, onChange, disabled, error }: CheckboxProps) {
  return (
    <div className="space-y-1">
      <label className={`flex items-center gap-2 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}>
        <div className="relative">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange?.(e.target.checked)}
            disabled={disabled}
            className="sr-only"
          />
          <div
            className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${
              checked ? "border-primary bg-primary" : "border-gray-300 bg-white dark:bg-gray-700"
            }`}
          >
            {checked && <Check className="w-3 h-3 text-white" />}
          </div>
        </div>
        {label && <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>}
      </label>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

// DatePicker Component
interface DatePickerProps {
  label?: string
  value?: string
  onChange?: (value: string) => void
  error?: string
  disabled?: boolean
}

export function DatePicker({ label, value, onChange, error, disabled }: DatePickerProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div className="relative">
        <input
          type="date"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          } ${error ? "border-red-300" : ""}`}
        />
        <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

// FileUpload Component
interface FileUploadProps {
  label?: string
  accept?: string
  multiple?: boolean
  onChange?: (files: FileList | null) => void
  error?: string
  disabled?: boolean
}

export function FileUpload({ label, accept, multiple, onChange, error, disabled }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div
        onClick={handleClick}
        className={`w-full px-3 py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg transition-colors cursor-pointer text-center bg-gray-25 dark:bg-gray-800 ${
          disabled ? "opacity-50 cursor-not-allowed" : "hover:border-primary"
        } ${error ? "border-red-300" : ""}`}
      >
        <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload or drag and drop</p>
        <p className="text-xs mt-1 text-gray-500">{accept || "All file types supported"}</p>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(e) => onChange?.(e.target.files)}
        disabled={disabled}
        className="hidden"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

export { Textarea as TextArea }
