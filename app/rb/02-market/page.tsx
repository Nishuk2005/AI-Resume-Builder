'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function MarketPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 2)
    setArtifactUploaded(!!state.artifacts.rb_step_2_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(2, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_2_artifact?.uploaded) {
      router.push('/rb/03-architecture')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 1 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Add a market research section with:
- Target audience: Job seekers, career changers, recent graduates
- Market size: $5B resume services market
- Competitors: Resume.io, Zety, Novoresume
- Our differentiator: AI-powered ATS optimization in real-time
- Pricing tiers display`

  return (
    <PremiumLayout
      step={2}
      contextTitle="Step 2: Market Research"
      contextDescription="Analyze the market and define your competitive advantage"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={2}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Market Analysis</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Target Market</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Job seekers (15M+ annually in US)</li>
            <li>Career changers and professionals</li>
            <li>Recent graduates entering job market</li>
          </ul>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Competitive Advantage</h3>
          <p style={{ color: '#aaa', lineHeight: '1.6' }}>
            Real-time AI-powered ATS scoring and optimization, not just templates
          </p>
        </div>

        <button
          onClick={handleNext}
          disabled={!artifactUploaded}
          style={{
            padding: '12px 24px',
            background: artifactUploaded ? '#3b82f6' : '#333',
            color: artifactUploaded ? '#fff' : '#666',
            border: 'none',
            borderRadius: '6px',
            cursor: artifactUploaded ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          Next: Architecture →
        </button>
      </div>
    </PremiumLayout>
  )
}
