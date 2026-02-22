'use client'

import { useState } from 'react'

type BuildPanelProps = {
  promptText: string
  step: number
  onArtifactUpload: (file: File) => void
  artifactUploaded: boolean
}

export default function BuildPanel({ promptText, step, onArtifactUpload, artifactUploaded }: BuildPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onArtifactUpload(file)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>
          Copy This Into Lovable
        </h3>
        <textarea
          readOnly
          value={promptText}
          style={{
            width: '100%',
            height: '200px',
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '12px',
            color: '#ddd',
            fontSize: '13px',
            fontFamily: 'monospace',
            resize: 'vertical'
          }}
        />
        <button
          onClick={handleCopy}
          style={{
            marginTop: '8px',
            width: '100%',
            padding: '10px',
            background: copied ? '#10b981' : '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>

      <div>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>
          Build in Lovable
        </h3>
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            width: '100%',
            padding: '10px',
            background: '#8b5cf6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            textAlign: 'center',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          Open Lovable →
        </a>
      </div>

      <div>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>
          Upload Proof
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{
            padding: '10px',
            background: artifactUploaded ? '#10b981' : '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '6px',
            textAlign: 'center',
            cursor: 'pointer',
            fontSize: '14px'
          }}>
            <input
              type="file"
              onChange={handleFileUpload}
              accept="image/*,.pdf"
              style={{ display: 'none' }}
            />
            {artifactUploaded ? '✓ It Worked' : 'Add Screenshot'}
          </label>
          {artifactUploaded && (
            <div style={{ fontSize: '12px', color: '#10b981', textAlign: 'center' }}>
              Artifact uploaded for Step {step}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
