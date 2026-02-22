'use client'

import { useEffect, useState } from 'react'
import { getProjectState, updateProofLinks } from '@/lib/store'

export default function ProofPage() {
  const [state, setState] = useState(getProjectState())
  const [lovableLink, setLovableLink] = useState('')
  const [githubLink, setGithubLink] = useState('')
  const [deployLink, setDeployLink] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const currentState = getProjectState()
    setState(currentState)
    setLovableLink(currentState.lovableLink || '')
    setGithubLink(currentState.githubLink || '')
    setDeployLink(currentState.deployLink || '')
  }, [])

  const steps = [
    { num: 1, name: 'Problem', key: 'rb_step_1_artifact' },
    { num: 2, name: 'Market', key: 'rb_step_2_artifact' },
    { num: 3, name: 'Architecture', key: 'rb_step_3_artifact' },
    { num: 4, name: 'HLD', key: 'rb_step_4_artifact' },
    { num: 5, name: 'LLD', key: 'rb_step_5_artifact' },
    { num: 6, name: 'Build', key: 'rb_step_6_artifact' },
    { num: 7, name: 'Test', key: 'rb_step_7_artifact' },
    { num: 8, name: 'Ship', key: 'rb_step_8_artifact' },
  ]

  const allStepsComplete = steps.every(step => state.artifacts[step.key]?.uploaded)

  const handleSaveLinks = () => {
    updateProofLinks(lovableLink, githubLink, deployLink)
    alert('Links saved!')
  }

  const handleCopySubmission = () => {
    const submission = `AI Resume Builder - Project 3 Submission

Lovable Link: ${lovableLink}
GitHub Repository: ${githubLink}
Live Deployment: ${deployLink}

All 8 steps completed:
${steps.map(s => `✓ Step ${s.num}: ${s.name}`).join('\n')}

Submitted: ${new Date().toLocaleString()}`

    navigator.clipboard.writeText(submission)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff' }}>
      {/* Header */}
      <div style={{
        background: '#111',
        borderBottom: '1px solid #222',
        padding: '24px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>AI Resume Builder</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>Project 3 - Build Track Proof</p>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Step Status */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '20px' }}>Step Completion Status</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {steps.map(step => {
              const isComplete = state.artifacts[step.key]?.uploaded
              return (
                <div
                  key={step.num}
                  style={{
                    background: isComplete ? '#10b981' : '#1a1a1a',
                    border: `1px solid ${isComplete ? '#10b981' : '#333'}`,
                    borderRadius: '8px',
                    padding: '16px',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>
                    {isComplete ? '✓' : step.num}
                  </div>
                  <div style={{ fontSize: '13px', color: isComplete ? '#fff' : '#888' }}>
                    {step.name}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Links Section */}
        <div style={{
          background: '#111',
          border: '1px solid #222',
          borderRadius: '12px',
          padding: '32px',
          marginBottom: '32px'
        }}>
          <h2 style={{ fontSize: '20px', marginBottom: '24px' }}>Project Links</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#aaa' }}>
                Lovable Project Link
              </label>
              <input
                type="url"
                value={lovableLink}
                onChange={(e) => setLovableLink(e.target.value)}
                placeholder="https://lovable.dev/projects/..."
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#aaa' }}>
                GitHub Repository
              </label>
              <input
                type="url"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                placeholder="https://github.com/username/repo"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#aaa' }}>
                Live Deployment
              </label>
              <input
                type="url"
                value={deployLink}
                onChange={(e) => setDeployLink(e.target.value)}
                placeholder="https://your-app.vercel.app"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>

            <button
              onClick={handleSaveLinks}
              style={{
                padding: '12px 24px',
                background: '#3b82f6',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500
              }}
            >
              Save Links
            </button>
          </div>
        </div>

        {/* Final Submission */}
        <div style={{
          background: allStepsComplete ? '#10b981' : '#333',
          border: `1px solid ${allStepsComplete ? '#10b981' : '#444'}`,
          borderRadius: '12px',
          padding: '32px',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>
            {allStepsComplete ? '🎉 Ready to Submit!' : '⏳ Complete All Steps'}
          </h2>
          <p style={{ color: allStepsComplete ? '#fff' : '#aaa', marginBottom: '24px', fontSize: '14px' }}>
            {allStepsComplete
              ? 'All 8 steps completed. Copy your final submission below.'
              : `${steps.filter(s => state.artifacts[s.key]?.uploaded).length} of 8 steps completed`}
          </p>
          <button
            onClick={handleCopySubmission}
            disabled={!allStepsComplete}
            style={{
              padding: '14px 32px',
              background: allStepsComplete ? (copied ? '#059669' : '#fff') : '#555',
              color: allStepsComplete ? '#000' : '#888',
              border: 'none',
              borderRadius: '8px',
              cursor: allStepsComplete ? 'pointer' : 'not-allowed',
              fontSize: '16px',
              fontWeight: 600
            }}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>
        </div>
      </div>
    </div>
  )
}
