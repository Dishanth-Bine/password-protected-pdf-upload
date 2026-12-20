"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload } from "lucide-react"

interface PdfUploaderProps {
  onUpload: (pdf: { url: string; name: string; uploadedAt: string }) => void
}

export default function PdfUploader({ onUpload }: PdfUploaderProps) {
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file")
      return
    }

    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const { url } = await response.json()

      onUpload({
        url,
        name: file.name,
        uploadedAt: new Date().toISOString(),
      })

      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    } catch (error) {
      console.error("Upload error:", error)
      alert("Failed to upload PDF")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105"
      >
        <Upload className="w-5 h-5" />
        {isLoading ? "Uploading..." : "Upload PDF"}
      </button>
    </div>
  )
}
