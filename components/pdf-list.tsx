"use client"

import { FileText, Download, Trash2 } from "lucide-react"

interface Pdf {
  url: string
  name: string
  uploadedAt: string
}

interface PdfListProps {
  pdfs: Pdf[]
  onDelete: (url: string) => void
}

export default function PdfList({ pdfs, onDelete }: PdfListProps) {
  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = downloadUrl
      link.download = name
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (error) {
      console.error("Download failed:", error)
      alert("Failed to download file")
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pdfs.map((pdf) => (
        <div
          key={pdf.url}
          className="group relative bg-slate-900 border border-slate-700 hover:border-blue-500 rounded-lg p-6 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/20"
        >
          <div className="flex items-start gap-4">
            <FileText className="w-12 h-12 text-blue-400 flex-shrink-0 mt-1" />
            <div className="flex-1 min-w-0">
              <h3 className="text-foreground font-semibold truncate">{pdf.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{formatDate(pdf.uploadedAt)}</p>
            </div>
          </div>

          <div className="flex gap-2 mt-6 pt-4 border-t border-slate-700">
            <button
              onClick={() => handleDownload(pdf.url, pdf.name)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
            <button
              onClick={() => onDelete(pdf.url)}
              className="flex items-center justify-center px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 text-sm font-medium rounded transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
