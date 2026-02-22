'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function BuildPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 6)
    setArtifactUploaded(!!state.artifacts.rb_step_6_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(6, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_6_artifact?.uploaded) {
      router.push('/rb/07-test')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 5 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Build the MVP with these features:
1. Landing page with hero and CTA
2. Sign up / Login flow
3. Resume builder with form inputs:
   - Personal info (name, email, phone)
   - Work experience (company, role, dates, description)
   - Education
   - Skills
4. Live ATS score display (0-100)
5. Template preview
6. Export to PDF button
Use shadcn/ui components, make it modern and clean`

  return (
    <PremiumLayout
      step={6}
      contextTitle="Step 6: Build MVP"
      contextDescription="Implement the core features"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={6}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Build Phase</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>MVP Features</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>✓ Landing page with problem statement</li>
            <li>✓ User authentication</li>
            <li>✓ Resume builder form</li>
            <li>✓ Real-time ATS scoring</li>
            <li>✓ PDF export</li>
          </ul>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Tech Stack</h3>
          <p style={{ color: '#aaa', lineHeight: '1.6' }}>
            Next.js 14, React, TypeScript, TailwindCSS, shadcn/ui, Supabase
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
          Next: Test →
        </button>
      </div>
    </PremiumLayout>
  )
}
