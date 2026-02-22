'use client'

import { ReactNode } from 'react'

type PremiumLayoutProps = {
  children: ReactNode
  step: number
  contextTitle: string
  contextDescription: string
  buildPanelContent: ReactNode
}

export default function PremiumLayout({
  children,
  step,
  contextTitle,
  contextDescription,
  buildPanelContent
}: PremiumLayoutProps) {
  const getStatusBadge = () => {
    if (step === 8) return { text: 'Final Step', color: '#10b981' }
    if (step > 4) return { text: 'Building', color: '#3b82f6' }
    return { text: 'Planning', color: '#8b5cf6' }
  }

  const status = getStatusBadge()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Top Bar */}
      <div style={{
        background: '#111',
        borderBottom: '1px solid #222',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '18px', fontWeight: 600 }}>AI Resume Builder</div>
        <div style={{ fontSize: '14px', color: '#888' }}>Project 3 — Step {step} of 8</div>
        <div style={{
          background: status.color,
          color: '#fff',
          padding: '6px 16px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 500
        }}>
          {status.text}
        </div>
      </div>

      {/* Context Header */}
      <div style={{
        background: '#0f0f0f',
        borderBottom: '1px solid #222',
        padding: '20px 24px'
      }}>
        <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>{contextTitle}</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>{contextDescription}</p>
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Main Workspace (70%) */}
        <div style={{
          flex: '0 0 70%',
          padding: '24px',
          overflowY: 'auto'
        }}>
          {children}
        </div>

        {/* Build Panel (30%) */}
        <div style={{
          flex: '0 0 30%',
          background: '#0a0a0a',
          borderLeft: '1px solid #222',
          padding: '24px',
          overflowY: 'auto'
        }}>
          {buildPanelContent}
        </div>
      </div>

      {/* Proof Footer */}
      <div style={{
        background: '#111',
        borderTop: '1px solid #222',
        padding: '12px 24px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#666'
      }}>
        Complete all 8 steps to unlock final submission
      </div>
    </div>
  )
}
