'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function LLDPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 5)
    setArtifactUploaded(!!state.artifacts.rb_step_5_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(5, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_5_artifact?.uploaded) {
      router.push('/rb/06-build')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 4 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Create a Low-Level Design page with:
- Component tree: App → Dashboard → ResumeEditor → [Toolbar, Canvas, Sidebar]
- State management: Zustand for resume data, React Query for API
- API contracts with request/response examples
- Database schema: users table, resumes table, templates table
- Algorithm: ATS scoring (keyword density, formatting check, section analysis)
Display as code snippets and diagrams`

  return (
    <PremiumLayout
      step={5}
      contextTitle="Step 5: Low-Level Design"
      contextDescription="Define detailed implementation specs"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={5}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Low-Level Design</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Component Structure</h3>
          <pre style={{ color: '#aaa', fontSize: '13px', overflow: 'auto' }}>
{`App
├── Dashboard
│   ├── ResumeList
│   └── CreateNew
├── ResumeEditor
│   ├── Toolbar
│   ├── Canvas
│   └── ATSScorePanel
└── Export`}
          </pre>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>ATS Scoring Algorithm</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Keyword density analysis (30%)</li>
            <li>Format compatibility check (25%)</li>
            <li>Section completeness (25%)</li>
            <li>Action verb usage (20%)</li>
          </ul>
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
          Next: Build →
        </button>
      </div>
    </PremiumLayout>
  )
}
