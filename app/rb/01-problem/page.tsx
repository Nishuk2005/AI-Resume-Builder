'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function ProblemPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setArtifactUploaded(!!state.artifacts.rb_step_1_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(1, file.name)
    setArtifactUploaded(true)
  }

  const handleNext = () => {
    const state = getProjectState()
    if (state.artifacts.rb_step_1_artifact?.uploaded) {
      router.push('/rb/02-market')
    }
  }

  const promptText = `Create an AI Resume Builder landing page with:
- Hero section explaining the problem: "Traditional resumes fail ATS systems"
- Statistics showing 75% of resumes never reach human eyes
- Pain points: formatting issues, keyword optimization, ATS compatibility
- CTA button "Build ATS-Proof Resume"`

  return (
    <PremiumLayout
      step={1}
      contextTitle="Step 1: Problem Definition"
      contextDescription="Define the core problem your AI Resume Builder solves"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={1}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Problem Statement</h2>
        <p style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '24px' }}>
          Traditional resume creation is broken. Job seekers spend hours formatting resumes, 
          only to have them rejected by Applicant Tracking Systems (ATS) before any human sees them.
        </p>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Key Problems:</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>75% of resumes never reach human recruiters</li>
            <li>ATS systems reject resumes due to formatting</li>
            <li>Manual keyword optimization is time-consuming</li>
            <li>No real-time feedback on ATS compatibility</li>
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
          Next: Market Research →
        </button>
      </div>
    </PremiumLayout>
  )
}
