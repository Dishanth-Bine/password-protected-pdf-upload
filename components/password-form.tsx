"use client"

import type React from "react"

import { useState } from "react"
import { Lock } from "lucide-react"

interface PasswordFormProps {
  onSubmit: (success: boolean) => void
}

export default function PasswordForm({ onSubmit }: PasswordFormProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [shakeError, setShakeError] = useState(false)

  const CORRECT_PASSWORD = process.env.NEXT_PUBLIC_SITE_PASSWORD || ""

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === CORRECT_PASSWORD) {
      onSubmit(true)
    } else {
      setShakeError(true)
      setError(true)
      setTimeout(() => setShakeError(false), 500)
      setTimeout(() => setPassword(""), 2000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .shake-animation {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>

      <div className={`relative ${shakeError ? "shake-animation" : ""}`}>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false)
            }}
            placeholder="Enter password"
            className="w-full pl-12 pr-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 font-bold text-center text-lg animate-pulse">
            fuck you got it
          </div>
        )}

        <button
          type="submit"
          className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105"
        >
          Submit
        </button>
      </div>
    </form>
  )
}
