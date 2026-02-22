'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PremiumLayout from '@/components/PremiumLayout'
import BuildPanel from '@/components/BuildPanel'
import { getProjectState, uploadArtifact } from '@/lib/store'

export default function ShipPage() {
  const router = useRouter()
  const [artifactUploaded, setArtifactUploaded] = useState(false)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    const state = getProjectState()
    setCanAccess(state.currentStep >= 8)
    setArtifactUploaded(!!state.artifacts.rb_step_8_artifact?.uploaded)
  }, [])

  const handleArtifactUpload = (file: File) => {
    uploadArtifact(8, file.name)
    setArtifactUploaded(true)
  }

  const handleViewProof = () => {
    router.push('/rb/proof')
  }

  if (!canAccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Step Locked</h2>
        <p style={{ color: '#888' }}>Complete Step 7 to unlock this step</p>
      </div>
    )
  }

  const promptText = `Deploy your AI Resume Builder:
1. Push code to GitHub repository
2. Deploy to Vercel/Netlify
3. Set up custom domain (optional)
4. Configure environment variables
5. Test production build
6. Share live link
Take screenshot of live deployed site`

  return (
    <PremiumLayout
      step={8}
      contextTitle="Step 8: Ship to Production"
      contextDescription="Deploy and launch your application"
      buildPanelContent={
        <BuildPanel
          promptText={promptText}
          step={8}
          onArtifactUpload={handleArtifactUpload}
          artifactUploaded={artifactUploaded}
        />
      }
    >
      <div style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Deployment</h2>
        
        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Deployment Steps</h3>
          <ul style={{ color: '#aaa', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>✓ Code pushed to GitHub</li>
            <li>✓ Connected to Vercel/Netlify</li>
            <li>✓ Environment variables configured</li>
            <li>✓ Production build successful</li>
            <li>✓ Live site accessible</li>
          </ul>
        </div>

        <div style={{ background: '#111', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Post-Launch</h3>
          <p style={{ color: '#aaa', lineHeight: '1.6' }}>
            Monitor performance, gather user feedback, and iterate on features
          </p>
        </div>

        <button
          onClick={handleViewProof}
          disabled={!artifactUploaded}
          style={{
            padding: '12px 24px',
            background: artifactUploaded ? '#10b981' : '#333',
            color: artifactUploaded ? '#fff' : '#666',
            border: 'none',
            borderRadius: '6px',
            cursor: artifactUploaded ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          View Proof Page →
        </button>
      </div>
    </PremiumLayout>
  )
}
