"use client"

import { useEffect, useState } from "react"

export default function AnimatedEntrance() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="mb-12 text-center">
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            text-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
          }
        }

        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .entrance-text {
          animation: slideInDown 0.8s ease-out, glow 3s ease-in-out infinite;
          font-size: clamp(2.5rem, 8vw, 5rem);
          font-weight: 900;
          background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 50%, #3b82f6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -2px;
        }

        .entrance-subtext {
          animation: slideInDown 1s ease-out 0.2s both, pulse-scale 2s ease-in-out 0.8s infinite;
          font-size: clamp(1rem, 3vw, 1.5rem);
          color: #94a3b8;
          margin-top: 1rem;
        }
      `}</style>
      <div className={mounted ? "entrance-text" : "opacity-0"}>dishanthisgod</div>
      <div className={mounted ? "entrance-subtext" : "opacity-0"}>Enter your password to continue</div>
    </div>
  )
}
