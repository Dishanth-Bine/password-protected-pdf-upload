"use client"

import { useState, useEffect } from "react"
import { Upload, LogOut } from "lucide-react"
import AnimatedEntrance from "@/components/animated-entrance"
import PasswordForm from "@/components/password-form"
import PdfUploader from "@/components/pdf-uploader"
import PdfList from "@/components/pdf-list"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [pdfs, setPdfs] = useState<Array<{ url: string; name: string; uploadedAt: string }>>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("pdfs-authenticated")
    if (stored) {
      setIsAuthenticated(true)
      const storedPdfs = localStorage.getItem("pdfs-list")
      if (storedPdfs) {
        setPdfs(JSON.parse(storedPdfs))
      }
    }
    setIsLoading(false)
  }, [])

  const handlePasswordSubmit = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true)
      localStorage.setItem("pdfs-authenticated", "true")
    }
  }

  const handlePdfUpload = (newPdf: { url: string; name: string; uploadedAt: string }) => {
    const updatedPdfs = [...pdfs, newPdf]
    setPdfs(updatedPdfs)
    localStorage.setItem("pdfs-list", JSON.stringify(updatedPdfs))
  }

  const handleDeletePdf = (url: string) => {
    const updatedPdfs = pdfs.filter((pdf) => pdf.url !== url)
    setPdfs(updatedPdfs)
    localStorage.setItem("pdfs-list", JSON.stringify(updatedPdfs))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPdfs([])
    localStorage.removeItem("pdfs-authenticated")
    localStorage.removeItem("pdfs-list")
  }

  if (isLoading) {
    return <div className="w-full h-screen bg-background" />
  }

  if (!isAuthenticated) {
    return (
      <main className="w-full min-h-screen bg-gradient-to-br from-background via-background to-slate-950 flex flex-col items-center justify-center p-4">
        <AnimatedEntrance />
        <PasswordForm onSubmit={handlePasswordSubmit} />
      </main>
    )
  }

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-background via-background to-slate-950 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Upload Button and Logout */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Your PDFs</h1>
            <p className="text-muted-foreground mt-2">Manage and organize your documents</p>
          </div>
          <div className="flex items-center gap-4">
            <PdfUploader onUpload={handlePdfUpload} />
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* PDF Grid */}
        {pdfs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Upload className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-xl text-muted-foreground">No PDFs yet. Upload one to get started!</p>
          </div>
        ) : (
          <PdfList pdfs={pdfs} onDelete={handleDeletePdf} />
        )}
      </div>
    </main>
  )
}
