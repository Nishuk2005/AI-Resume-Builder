'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function HLDPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 4)
    setArtifactUploaded(!!state.artifacts.rb_step_4_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(4, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_4_artifact?.uploaded) {
      router.push('/rb/05-lld')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 3 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Create a High-Level Design page with:
- User flow diagram: Sign up → Input info → AI generates → Review → Download
- Core modules: Auth, Resume Editor, AI Engine, ATS Scorer, PDF Generator
- API endpoints list: /api/auth, /api/resume, /api/analyze, /api/export
- Data models: User, Resume, Template, Score
Display as flowchart with cards`

  return (
    <PremiumLayout
      step={4}
      contextTitle="Step 4: High-Level Design"
      contextDescription="Define core modules and user flows"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={4}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>High-Level Design</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Core Modules</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Authentication & User Management</li>
            <li>Resume Editor (WYSIWYG)</li>
            <li>AI Content Optimizer</li>
            <li>ATS Scoring Engine</li>
            <li>PDF Export Generator</li>
          </ul>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>User Flow</h3>
          <p style={{ color: '#aaa', lineHeight: '1.6' }}>
            Sign Up → Input Info → AI Generates Content → Real-time ATS Score → Review & Edit → Export PDF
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
          Next: Low-Level Design →
        </button>
      </div>
    </PremiumLayout>
  )
}
