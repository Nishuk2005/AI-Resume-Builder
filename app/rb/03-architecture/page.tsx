'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function ArchitecturePage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 3)
    setArtifactUploaded(!!state.artifacts.rb_step_3_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(3, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_3_artifact?.uploaded) {
      router.push('/rb/04-hld')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 2 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Create an architecture diagram page showing:
- Frontend: React + Next.js
- Backend: Node.js API
- AI Layer: OpenAI GPT-4 for content optimization
- Database: PostgreSQL for user data
- Storage: S3 for resume PDFs
- Services: ATS scoring engine, keyword analyzer
Display as interactive component blocks`

  return (
    <PremiumLayout
      step={3}
      contextTitle="Step 3: System Architecture"
      contextDescription="Design the high-level system architecture"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={3}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>System Architecture</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#3b82f6' }}>Frontend Layer</h3>
          <p style={{ color: '#aaa' }}>React + Next.js, TailwindCSS</p>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#8b5cf6' }}>AI Layer</h3>
          <p style={{ color: '#aaa' }}>OpenAI GPT-4 for content optimization and ATS scoring</p>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#10b981' }}>Data Layer</h3>
          <p style={{ color: '#aaa' }}>PostgreSQL + S3 storage</p>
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
          Next: High-Level Design →
        </button>
      </div>
    </PremiumLayout>
  )
}
