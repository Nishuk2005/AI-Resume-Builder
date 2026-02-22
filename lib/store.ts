'use client'

export type StepArtifact = {
  uploaded: boolean
  fileName?: string
  timestamp?: string
}

export type ProjectState = {
  currentStep: number
  artifacts: Record<string, StepArtifact>
  lovableLink?: string
  githubLink?: string
  deployLink?: string
}

const STORAGE_KEY = 'rb_project_state'

export function getProjectState(): ProjectState {
  if (typeof window === 'undefined') {
    return { currentStep: 1, artifacts: {} }
  }
  
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  
  return { currentStep: 1, artifacts: {} }
}

export function saveProjectState(state: ProjectState) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }
}

export function uploadArtifact(step: number, fileName: string) {
  const state = getProjectState()
  state.artifacts[`rb_step_${step}_artifact`] = {
    uploaded: true,
    fileName,
    timestamp: new Date().toISOString()
  }
  
  if (step === state.currentStep && step < 8) {
    state.currentStep = step + 1
  }
  
  saveProjectState(state)
}

export function updateProofLinks(lovable?: string, github?: string, deploy?: string) {
  const state = getProjectState()
  if (lovable) state.lovableLink = lovable
  if (github) state.githubLink = github
  if (deploy) state.deployLink = deploy
  saveProjectState(state)
}
