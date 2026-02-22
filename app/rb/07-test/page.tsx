'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function TestPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 7)
    setArtifactUploaded(!!state.artifacts.rb_step_7_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(7, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_7_artifact?.uploaded) {
      router.push('/rb/08-ship')
    }
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 6 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Add testing features:
1. Create a test resume with sample data
2. Test ATS scoring with different inputs
3. Verify PDF export works
4. Test responsive design on mobile
5. Add error handling for empty fields
6. Test authentication flow
Take screenshots of each test passing`

  return (
    <PremiumLayout
      step={7}
      contextTitle="Step 7: Testing"
      contextDescription="Test all features and edge cases"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={7}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Testing Phase</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Test Checklist</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>□ User can sign up and log in</li>
            <li>□ Resume form accepts all inputs</li>
            <li>□ ATS score updates in real-time</li>
            <li>□ PDF export generates correctly</li>
            <li>□ Mobile responsive design works</li>
            <li>□ Error messages display properly</li>
          </ul>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Edge Cases</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Empty form submission</li>
            <li>Very long text inputs</li>
            <li>Special characters in names</li>
            <li>Multiple work experiences</li>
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
          Next: Ship →
        </button>
      </div>
    </PremiumLayout>
  )
}
