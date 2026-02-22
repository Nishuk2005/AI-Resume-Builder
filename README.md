# KodNest Premium Build System - Project 3: AI Resume Builder

A structured 8-step build track system for creating an AI Resume Builder application.

## Project Structure

```
/rb/01-problem      - Problem Definition
/rb/02-market       - Market Research
/rb/03-architecture - System Architecture
/rb/04-hld          - High-Level Design
/rb/05-lld          - Low-Level Design
/rb/06-build        - Build MVP
/rb/07-test         - Testing
/rb/08-ship         - Ship to Production
/rb/proof           - Final Submission Page
```

## Features

- **Premium Layout System**: Top bar, context header, 70/30 split workspace, proof footer
- **Step Gating**: Cannot skip steps - must upload artifact to unlock next step
- **Build Panel**: Copy prompts to Lovable, upload proof screenshots
- **Progress Tracking**: LocalStorage-based state management
- **Proof Page**: 8-step status grid, project links, final submission copy

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## How It Works

1. Start at Step 1 (/rb/01-problem)
2. Read the step content and copy the prompt from the build panel
3. Paste into Lovable and build the feature
4. Upload a screenshot as proof
5. Next step unlocks automatically
6. Complete all 8 steps
7. Fill in project links on /rb/proof
8. Copy final submission

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Client-side state management (LocalStorage)

## Routes

All routes follow the pattern `/rb/XX-name` where XX is the step number (01-08).

The proof page is at `/rb/proof` and shows completion status for all steps.
